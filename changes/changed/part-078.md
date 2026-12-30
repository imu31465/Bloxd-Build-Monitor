# Changed — Bundle Modifications Report (Part 078 / 092)

- **Updated at**: `2026-12-31T00:15 JST`
- **Part**: `78 / 92` (**412** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 077](part-077.md) · [Part 079 →](part-079.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (vzkonn.8dead62b → f61kqq.249dffbe · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (1457 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226)

#### 1162. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11485-L11486` → after: `L11506-L11508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R11506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L11506-L11508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11506-L11508) · [Before (L11485-L11486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11485-L11486)

```diff
-         let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => -1;
-         this.tracker = hh, this.stalled = bh, this.lastBlockingLinkRead = Bh, this.lastDrawnMs = -1, this.firstDrawnMs = -1, this.stallPending = !1, this.gap = new xT.c
+         let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => -1,
+           am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {};
+         this.tracker = mm, this.stalled = xm, this.lastBlockingLinkRead = Qm, this.firstDrawn = am, this.lastDrawnMs = -1, this.firstDrawnMs = -1, this.stallPending = !1, this.gap = new Qe.c
```

#### 1163. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11513` → after: `L11543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R11543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L11543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11543) · [Before (L11513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11513)

```diff
-         this.lastDrawnMs = hh, bh && this.firstDrawnMs < 0 && (this.firstDrawnMs = hh);
+         this.lastDrawnMs = mm, xm && this.firstDrawnMs < 0 && (this.firstDrawnMs = mm, this.firstDrawn(mm));
```

#### 1164. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11515` → after: `L11545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R11545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L11545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11545) · [Before (L11515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11515)

```diff
-           kh = this.firstDrawnMs >= 0 && hh - this.firstDrawnMs <= 3e4,
+           Om = this.firstDrawnMs >= 0 && mm - this.firstDrawnMs <= Zy.b,
```

#### 1165. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11518-L11519` → after: `L11552-L11557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R11552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L11552-L11557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11552-L11557) · [Before (L11518-L11519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11518-L11519)

```diff
-         this.gap.restart(hh), this.stallPending || (null !== vh ? (this.stallPending = !0, setTimeout((() => {
-           this.stallPending = !1, this.stalled(xh, Bh.blockingSinceMark(), Oh, vh)
+         this.gap.restart(mm), this.stallPending || (null !== ym ? (this.stallPending = !0, Qm.endSpan(mm), setTimeout((() => {
+           this.stallPending = !1;
+           const mm = Qm.blockersSinceMark(),
+             xm = null === mm ? Ym : (0, Zy.l)(am, mm, gm),
+             Xm = `${(0,Zy.s)(am)} ${Km} ${xm}${null===cm?"":` ${cm}`}`;
+           this.stalled(am, Qm.blockingSinceMark(), `${nm} ${Xm}`, ym, mm)
```

#### 1166. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11526-L11530` → after: `L11564-L11568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R11564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L11564-L11568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11564-L11568) · [Before (L11526-L11530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11526-L11530)

```diff
-     var kT = Bh(54817),
-       OT = Bh(886),
-       vT = Bh(1952),
-       ZT = Bh(44810),
-       RT = Bh(44557);
+     var Xe = Qm(54662),
+       Oe = Qm(896),
+       ne = Qm(1977),
+       ge = Qm(44754),
+       Ye = Qm(44528);
```

#### 1167. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11537` → after: `L11575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R11575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L11575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11575) · [Before (L11537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11537)

```diff
-         this.ms += hh, this.frames++, hh > OT.gb && this.long++, hh >= OT.kb && this.stalls++
+         this.ms += mm, this.frames++, mm > Oe.gb && this.long++, mm >= Oe.ib && this.stalls++
```

#### 1168. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11543` → after: `L11581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R11581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L11581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11581) · [Before (L11543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11543)

```diff
-         this.isLongEnough && bh((0, OT.Mc)(hh, {
+         this.isLongEnough && xm((0, Oe.Bc)(mm, {
```

#### 1169. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11618` → after: `L11656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R11656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L11656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11656) · [Before (L11618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11618)

```diff
-         bh && this.firstStartMs < 0 && (this.firstStartMs = hh), bh && this.lastStartMs >= 0 && this.count(this.lastStartMs, hh), this.hits.drawn(), this.kills.drawn(), this.lastStartMs = bh ? hh : -1
+         xm && this.firstStartMs < 0 && (this.firstStartMs = mm), xm && this.lastStartMs >= 0 && this.count(this.lastStartMs, mm), this.hits.drawn(), this.kills.drawn(), this.lastStartMs = xm ? mm : -1
```

#### 1170. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11668` → after: `L11706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R11706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L11706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11706) · [Before (L11668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11668)

```diff
-             xh ??= (0, vT.c)(), Bh[bh](hh.frameNowMs())
+             am ??= (0, ne.b)(), Qm[xm](mm.frameNowMs())
```

#### 1171. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11670` → after: `L11708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R11708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L11708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11708) · [Before (L11670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11670)

```diff
-           Oh = (0, sh.o)((() => {
+           nm = (0, Im.m)((() => {
```

#### 1172. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11673-L11675` → after: `L11711-L11713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R11711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L11711-L11713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11711-L11713) · [Before (L11673-L11675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11673-L11675)

```diff
-           vh = (0, XZ.f)(RO.Mc.PlayerKilled, (hh => {
-             const bh = (0, fZ.f)(hh);
-             (0, fZ.b)(bh) && (0, ZT.c)(bh.killerEId) && kh("killed")
+           gm = (0, tY.k)(vn.Wc.PlayerKilled, (mm => {
+             const xm = (0, PY.j)(mm);
+             (0, PY.b)(xm) && (0, ge.e)(xm.killerEId) && Om("killed")
```

#### 1173. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11677-L11678` → after: `L11715-L11716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R11715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L11715-L11716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11715-L11716) · [Before (L11677-L11678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11677-L11678)

```diff
-           Zh = (0, XZ.f)(RO.Mc.CustomKillfeed, (hh => {
-             const bh = (0, fZ.f)(hh);
+           Ym = (0, tY.k)(vn.Wc.CustomKillfeed, (mm => {
+             const xm = (0, PY.j)(mm);
```

#### 1174. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11684` → after: `L11722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R11722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L11722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11722) · [Before (L11684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11684)

```diff
-               void 0 !== Bh.eId && null !== Bh.eId && (0, ZT.c)(hh.eId) && kh("killed")
+               void 0 !== Qm.eId && null !== Qm.eId && (0, ge.e)(mm.eId) && Om("killed")
```

#### 1175. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11687` → after: `L11725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R11725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L11725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11725) · [Before (L11687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11687)

```diff
-           Rh = RT.e.events.localPlayerAliveSet.watch((bh => {
+           cm = Ye.d.events.localPlayerAliveSet.watch((xm => {
```

#### 1176. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11692` → after: `L11730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R11730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L11730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11730) · [Before (L11692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11692)

```diff
-               null !== Vh && (0, Pv.cb)({
+               null !== Xm && (0, Lg.W)({
```

#### 1177. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11705` → after: `L11743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R11743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L11743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11743) · [Before (L11705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11705)

```diff
-             Bh.drawn(kh, hh.inGame() && !(0, sh.e)()), Bh.hasFight && null !== xh && null === Vh && bh.begun < 8 && (Vh = xh, bh.begun++, (0, Pv.cb)({
+             Qm.drawn(Om, mm.inGame() && !(0, Im.e)()), Qm.hasFight && null !== am && null === Xm && xm.begun < 8 && (Xm = am, xm.begun++, (0, Lg.W)({
```

#### 1178. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11732` → after: `L11770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R11770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L11770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11770) · [Before (L11732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11732)

```diff
-           for (; this.steps.length > 0 && (hh.timeRemaining() >= 4 || !Bh && bh) && (this.runStep(), Bh = !0, (0, VV.e)()););
+           for (; this.steps.length > 0 && (mm.timeRemaining() >= 4 || !Qm && xm) && (this.runStep(), Qm = !0, (0, OX.c)()););
```

#### 1179. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11762` → after: `L11800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R11800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L11800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11800) · [Before (L11762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11762)

```diff
-             Bh = (0, VV.h)((bh => {
+             Qm = (0, OX.d)((xm => {
```

#### 1180. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11775-L11779` → after: `L11813-L11822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R11813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L11813-L11822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11813-L11822) · [Before (L11775-L11779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11775-L11779)

```diff
-     var mT = Bh(47),
-       wT = Bh(2226),
-       lT = Bh(42804),
-       CT = Bh(1342),
-       iT = Bh(44587);
+     var ue = Qm(43),
+       Pe = Qm(2282),
+       te = Qm(13611),
+       Je = Qm(42728);
+ 
+     function Ae(mm, xm, Qm, am) {
+       return Qm > mm.worstMs && (mm.worstMs = Qm, mm.worstVerdict = am), xm - mm.firstFrameMs > 500
+     }
+     var Ze = Qm(1361),
+       ke = Qm(44548);
```

#### 1181. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11782` → after: `L11825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R11825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L11825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11825) · [Before (L11782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11782)

```diff
-       let bh = (0, iT.s)(),
+       let xm = (0, ke.B)(),
```

#### 1182. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11784-L11785` → after: `L11827-L11828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R11827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L11827-L11828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11827-L11828) · [Before (L11784-L11785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11784-L11785)

```diff
-       const xh = (0, iT.C)(((xh, Vh) => {
-         bh = xh, bh ? hh.opened("open_lock") : ((0, iT.f)() && document.hasFocus() && hh.pressed(Vh), null !== Bh && (hh.opened(Bh), Bh = null))
+       const am = (0, ke.L)(((am, Xm) => {
+         xm = am, xm ? mm.opened("open_lock") : ((0, ke.l)() && document.hasFocus() && mm.pressed(Xm), null !== Qm && (mm.opened(Qm), Qm = null))
```

#### 1183. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11787-L11788` → after: `L11830-L11831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R11830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L11830-L11831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11830-L11831) · [Before (L11787-L11788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11787-L11788)

```diff
-       let Vh = Gx.d.get("menuStack");
-       const kh = Zh.i.subscribe("appManagerUpdated|menuStack", (xh => {
+       let Xm = Wa.e.get("menuStack");
+       const Om = Ym.k.subscribe("appManagerUpdated|menuStack", (am => {
```

#### 1184. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11790-L11791` → after: `L11833-L11834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R11833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L11833-L11834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11833-L11834) · [Before (L11790-L11791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11790-L11791)

```diff
-           const Bh = (0, CT.I)(bh);
-           return null === Bh || hh.includes(Bh) ? null : "dialog" === Bh.kind ? "open_dialog" : "page" === Bh.kind && Bh.page === pB.o.SHOP ? "open_shop" : "open_menu"
+           const Qm = (0, Ze.M)(xm);
+           return null === Qm || mm.includes(Qm) ? null : "dialog" === Qm.kind ? "open_dialog" : "page" === Qm.kind && Qm.page === rQ.r.SHOP ? "open_shop" : "open_menu"
```

#### 1185. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11793` → after: `L11836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R11836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L11836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11836) · [Before (L11793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11793)

```diff
-         Vh = xh, null !== kh && (!bh || (0, iT.s)() ? hh.opened(kh) : Bh = kh)
+         Xm = am, null !== Om && (!xm || (0, ke.B)() ? mm.opened(Om) : Qm = Om)
```

#### 1186. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11796` → after: `L11839-L11891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R11839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L11839-L11891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11839-L11891) · [Before (L11796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11796)

```diff
-         xh(), Zh.i.unsubscribe(kh)
+         am(), Ym.k.unsubscribe(Om)
+       }
+     }
+     class Se {
+       constructor(mm) {
+         this.deps = mm, this.controls = [], this.lastOpenMs = -1 / 0
+       }
+       opened(mm) {
+         this.lastOpenMs = mm
+       }
+       add(mm, xm, Qm, am) {
+         (function(mm) {
+           return Oe.Xb.includes(mm)
+         })(mm) && this.controls.push(this.picked(`${mm}:${xm}`, Qm, 1, am))
+       }
+       drawn(mm, xm, Qm) {
+ ... (37 more added lines; see GitHub link above)
```

#### 1187. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11799-L11800` → after: `L11894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R11894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L11894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11894) · [Before (L11799-L11800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11799-L11800)

```diff
-     var QT = Bh(13577),
-       LT = Bh(1197);
+     var Te = Qm(1203);
```

#### 1188. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11804` → after: `L11898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R11898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L11898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11898) · [Before (L11804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11804)

```diff
-       JT = new Set(["forward", "backward", "left", "right", "sprint", "jump", "crouch"].flatMap((hh => mT.l[hh]))),
+       Ge = new Set(["forward", "backward", "left", "right", "sprint", "jump", "crouch"].flatMap((mm => ue.k[mm]))),
```

#### 1189. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11809-L11810` → after: `L11903-L11904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R11903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L11903-L11904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11903-L11904) · [Before (L11809-L11810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11809-L11810)

```diff
-         this.deps = hh, this.page = bh, this.press = null, this.open = null, this.ending = null, this.emoteWheelAndZoom = null, this.lastDrawnMs = -1 / 0, this.drewLast = !1, this.unlisten = null, this.onPointer = hh => {
-           if ((0, wT.o)(hh)) return;
+         this.deps = mm, this.page = xm, this.press = null, this.open = null, this.ending = null, this.emoteWheelAndZoom = null, this.controls = void 0, this.lastDrawnMs = -1 / 0, this.drewLast = !1, this.unlisten = null, this.onPointer = mm => {
+           if ((0, Pe.u)(mm)) return;
```

#### 1190. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11827` → after: `L11921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R11921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L11921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11921) · [Before (L11827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11827)

```diff
-         }
+         }, this.controls = new Se(mm)
```

#### 1191. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11867` → after: `L11961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R11961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L11961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11961) · [Before (L11867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11867)

```diff
-           kh = (0, lT.j)((() => {
+           Om = (0, Je.i)((() => {
```

#### 1192. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11881` → after: `L11975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R11975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L11975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11975) · [Before (L11881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11881)

```diff
-             vh = (0, LT.d)("pointermove", (hh => {
+             gm = (0, Te.e)("pointermove", (mm => {
```

#### 1193. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11894` → after: `L11988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R11988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L11988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11988) · [Before (L11894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11894)

```diff
-           const Rh = Zh.i.subscribe("cameraZoomSet", (Bh => {
+           const cm = Ym.k.subscribe("cameraZoomSet", (Qm => {
```

#### 1194. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11899` → after: `L11993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R11993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L11993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11993) · [Before (L11899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11899)

```diff
-           return (0, QT.C)((bh => {
+           return (0, te.I)((xm => {
```

#### 1195. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11914` → after: `L12008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12008) · [Before (L11914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11914)

```diff
-               }), Zh.i.unsubscribe(Rh), (0, QT.C)(null)
+               }), Ym.k.unsubscribe(cm), (0, te.I)(null)
```

#### 1196. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11932` → after: `L12026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12026) · [Before (L11932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11932)

```diff
-         null === (hh = this.unlisten) || void 0 === hh || hh.call(this), this.unlisten = null, this.hidden()
+         null === (mm = this.unlisten) || void 0 === mm || mm.call(this), this.unlisten = null, this.hidden(), this.controls.stop()
```

#### 1197. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11936` → after: `L12030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12030) · [Before (L11936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11936)

```diff
-         this.lastDrawnMs = hh, this.drewLast = !0;
+         this.lastDrawnMs = mm, this.drewLast = !0, this.controls.drawn(mm, Qm, xm);
```

#### 1198. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11941` → after: `L12035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12035) · [Before (L11941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11941)

```diff
-         if (null !== Vh && (this.ending = null, Bh <= nT && this.deps.inGame() && (this.addFrame(Vh, Bh, bh), this.reportWorst(Vh))), null !== xh) {
+         if (null !== Xm && (this.ending = null, Qm <= ve && this.deps.inGame() && (Ae(Xm, mm, Qm, xm), this.reportWorst(Xm))), null !== am) {
```

#### 1199. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11945` → after: `L12039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12039) · [Before (L11945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11945)

```diff
-           this.addFrame(xh, Bh, bh), hh - xh.firstFrameMs > 500 && (this.reportWorst(xh), this.open = null)
+           Ae(am, mm, Qm, xm) && (this.reportWorst(am), this.open = null, this.controls.add(am.moment, am.turn, am.inDrawnFrame, mm))
```

#### 1200. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11955` → after: `L12046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12046) · [Before (L11955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11955)

```diff
-           value: `${hh.value}:${hh.worstVerdict}`
+           value: `${mm.moment}:${mm.turn}:${mm.worstVerdict}`
```

#### 1201. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11972` → after: `L12063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12063) · [Before (L11972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11972)

```diff
-           value: bh.value
+           value: `${xm.moment}:${xm.turn}`
```

#### 1202. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11980` → after: `L12071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12071) · [Before (L11980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11980)

```diff
-         if (!this.deps.inGame()) return;
+         if (this.controls.opened(xm), !this.deps.inGame()) return;
```

#### 1203. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11989` → after: `L12080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12080) · [Before (L11989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11989)

```diff
-         if (!this.deps.inGame()) return;
+         if (this.controls.opened(Qm), !this.deps.inGame()) return;
```

#### 1204. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11992` → after: `L12083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12083) · [Before (L11992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11992)

```diff
-         } = this, Oh = Math.max(null !== (xh = null === (Vh = this.press) || void 0 === Vh ? void 0 : Vh.atMs) && void 0 !== xh ? xh : -1 / 0, bh);
+         } = this, nm = Math.max(null !== (am = null === (Xm = this.press) || void 0 === Xm ? void 0 : Xm.atMs) && void 0 !== am ? am : -1 / 0, xm);
```

#### 1205. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11998` → after: `L12089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12089) · [Before (L11998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L11998)

```diff
-         if (!this.deps.inGame()) return;
+         if (this.controls.opened(xm), !this.deps.inGame()) return;
```

#### 1206. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12008` → after: `L12099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12099) · [Before (L12008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12008)

```diff
-         const Bh = null !== (bh = this.page.get(hh)) && void 0 !== bh ? bh : {
+         const Qm = null !== (xm = this.page.get(mm)) && void 0 !== xm ? xm : {
```

#### 1207. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12027` → after: `L12118-L12119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12118-L12119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12118-L12119) · [Before (L12027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12027)

```diff
-           value: `${hh}:${Vh}`,
+           turn: Xm,
+           inDrawnFrame: Om,
```

#### 1208. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12036-L12039` → after: `L12128-L12131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12128-L12131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12128-L12131) · [Before (L12036-L12039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12036-L12039)

```diff
-     var NT = Bh(2129),
-       gT = Bh(979),
-       FT = Bh(8387),
-       sT = Bh(44824);
+     var Ue = Qm(2162),
+       Ne = Qm(989),
+       we = Qm(8522),
+       Ie = Qm(44760);
```

#### 1209. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12054` → after: `L12146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12146) · [Before (L12054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12054)

```diff
-           Vh = xh ? sT.e : this.deps.hideCauses.causeAt(this.hiddenAtMs);
+           Xm = am ? Ie.f : this.deps.hideCauses.causeAt(this.hiddenAtMs);
```

#### 1210. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12091` → after: `L12183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12183) · [Before (L12091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12091)

```diff
-         null !== Bh && ("skipped" === bh ? Bh.frameSkipped = !0 : (0, FT.d)(bh) && Bh.coreRenderUs < 0 && (Bh.coreRenderUs = hh.headerWord(RO.Z.RenderUs)))
+         null !== Qm && ("skipped" === xm ? Qm.frameSkipped = !0 : (0, we.e)(xm) && Qm.coreRenderUs < 0 && (Qm.coreRenderUs = mm.headerWord(vn.gb.RenderUs)))
```

#### 1211. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12148-L12165` → after: `L12240-L12257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12240-L12257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12240-L12257) · [Before (L12148-L12165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12148-L12165)

```diff
-     var DT = Bh(39660),
-       jT = Bh(44604);
-     var eT = Bh(6499),
-       GT = Bh(4579),
-       yT = Bh(805),
-       PT = Bh(879),
-       rT = Bh(925),
-       UT = Bh(933),
-       AT = Bh(7331),
-       MT = Bh(7308),
-       ET = Bh(757),
-       uT = Bh(6311),
-       hH = Bh(7773),
-       bH = Bh(42699),
-       BH = Bh(6256),
-       xH = Bh(42500),
- ... (2 more removed lines; see GitHub link above)
+     var le = Qm(39642),
+       Me = Qm(44563);
+     var ie = Qm(6675),
+       We = Qm(4765),
+       je = Qm(811),
+       qe = Qm(892),
+       ze = Qm(936),
+       Le = Qm(941),
+       Ce = Qm(7520),
+       Re = Qm(7492),
+       He = Qm(765),
+       mF = Qm(6529),
+       xF = Qm(7954),
+       QF = Qm(42585),
+       aF = Qm(6444),
+       XF = Qm(42395),
+ ... (2 more added lines; see GitHub link above)
```

#### 1212. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12196` → after: `L12288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12288) · [Before (L12196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12196)

```diff
-         this.update = hh, this.data = {}, this.fields = (ZH ??= (0, GT.e)(), ZH), this.next = 0, this.deviceLabels = void 0, this.deviceLabels = (0, AT.c)({
+         this.update = mm, this.data = {}, this.fields = (vF ??= (0, We.f)(), vF), this.next = 0, this.deviceLabels = void 0, this.deviceLabels = (0, Ce.b)({
```

#### 1213. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12199` → after: `L12291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12291) · [Before (L12199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12199)

```diff
-           autoMsaaOff: (0, kH.d)()
+           autoMsaaOff: (0, nF.e)()
```

#### 1214. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12231-L12233` → after: `L12323-L12325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12323-L12325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12323-L12325) · [Before (L12231-L12233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12231-L12233)

```diff
-       if ((0, yT.Sb)(hh)) wh = (0, GW.b)(hh);
-       else if ((0, GW.j)(hh)) wh = th[hh];
-       else if ((0, AT.d)(hh)) wh = Bh[hh];
+       if ((0, je.Kb)(mm)) Jm = (0, My.d)(mm);
+       else if ((0, My.k)(mm)) Jm = Vm[mm];
+       else if ((0, Ce.c)(mm)) Jm = Qm[mm];
```

#### 1215. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12238` → after: `L12330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12330) · [Before (L12238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12238)

```diff
-         case "dR":
+         case "CY":
```

#### 1216. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12241-L12242` → after: `L12333-L12334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12333-L12334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12333-L12334) · [Before (L12241-L12242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12241-L12242)

```diff
-         case "gR":
-           wh = (0, bW.A)((0, jT.f)().n);
+         case "Qv":
+           Jm = (0, HK.w)((0, Me.c)().n);
```

#### 1217. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12244` → after: `L12336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12336) · [Before (L12244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12244)

```diff
-         case "FR":
+         case "av":
```

#### 1218. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12247` → after: `L12339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12339) · [Before (L12247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12247)

```diff
-         case "sR":
+         case "Xv":
```

#### 1219. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12250` → after: `L12342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12342) · [Before (L12250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12250)

```diff
-         case "qR":
+         case "Ov":
```

#### 1220. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12253` → after: `L12345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12345) · [Before (L12253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12253)

```diff
-         case "zR":
+         case "nv":
```

#### 1221. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12256` → after: `L12348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12348) · [Before (L12256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12256)

```diff
-         case "cR":
+         case "gv":
```

#### 1222. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12259` → after: `L12351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12351) · [Before (L12259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12259)

```diff
-         case "DR":
+         case "Yv":
```

#### 1223. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12262` → after: `L12354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12354) · [Before (L12262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12262)

```diff
-         case "jR":
+         case "vv":
```

#### 1224. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12265` → after: `L12357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12357) · [Before (L12265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12265)

```diff
-         case "eR":
+         case "cv":
```

#### 1225. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12268` → after: `L12360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12360) · [Before (L12268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12268)

```diff
-         case "GR":
+         case "Kv":
```

#### 1226. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12271` → after: `L12363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12363) · [Before (L12271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12271)

```diff
-         case "yR":
+         case "yv":
```

#### 1227. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12274` → after: `L12366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12366) · [Before (L12274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12274)

```diff
-         case "PR":
+         case "ev":
```

#### 1228. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12277` → after: `L12369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12369) · [Before (L12277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12277)

```diff
-         case "bn":
+         case "Jv":
```

#### 1229. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12280` → after: `L12372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12372) · [Before (L12280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12280)

```diff
-         case "Bn":
+         case "Av":
```

#### 1230. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12283` → after: `L12375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12375) · [Before (L12283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12283)

```diff
-         case "rR":
+         case "Fv":
```

#### 1231. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12286` → after: `L12378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12378) · [Before (L12286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12286)

```diff
-         case "UR":
+         case "bv":
```

#### 1232. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12289` → after: `L12381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12381) · [Before (L12289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12289)

```diff
-         case "AR":
+         case "Vv":
```

#### 1233. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12292` → after: `L12384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12384) · [Before (L12292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12292)

```diff
-         case "MR":
+         case "Dv":
```

#### 1234. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12295` → after: `L12387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12387) · [Before (L12295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12295)

```diff
-         case "ER":
+         case "uv":
```

#### 1235. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12298` → after: `L12390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12390) · [Before (L12298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12298)

```diff
-         case "uR":
+         case "Pv":
```

#### 1236. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12301` → after: `L12393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12393) · [Before (L12301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12301)

```diff
-         case "hn":
+         case "tv":
```

#### 1237. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12304` → after: `L12396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12396) · [Before (L12304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12304)

```diff
-         case "xn":
+         case "Zv":
```

#### 1238. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12307` → after: `L12399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12399) · [Before (L12307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12307)

```diff
-         case "Vn":
+         case "kv":
```

#### 1239. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12310` → after: `L12402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12402) · [Before (L12310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12310)

```diff
-         case "kn":
+         case "ov":
```

#### 1240. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12313` → after: `L12405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12405) · [Before (L12313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12313)

```diff
-         case "vn":
+         case "Sv":
```

#### 1241. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12316` → after: `L12408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12408) · [Before (L12316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12316)

```diff
-         case "Zn":
+         case "Tv":
```

#### 1242. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12319-L12320` → after: `L12411-L12412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12411-L12412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12411-L12412) · [Before (L12319-L12320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12319-L12320)

```diff
-         case "Yn":
-           wh = (0, fW.h)(Th);
+         case "Bv":
+           Jm = (0, Fy.g)(Fm);
```

#### 1243. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12322` → after: `L12414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12414) · [Before (L12322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12322)

```diff
-         case "NR":
+         case "xv":
```

#### 1244. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12325-L12337` → after: `L12417-L12429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12417-L12429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12417-L12429) · [Before (L12325-L12337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12325-L12337)

```diff
-         case "Rn":
-         case "nn":
-         case "Wn":
-         case "Tn":
-         case "Hn":
-         case "tn":
-         case "Xn":
-         case "Kn":
-         case "mn":
-         case "wn":
-         case "Cn":
-         case "Jn":
-         case "Sn":
+         case "rv":
+         case "dv":
+         case "sv":
+         case "Gv":
+         case "fv":
+         case "hv":
+         case "Uv":
+         case "Nv":
+         case "wv":
+         case "Iv":
+         case "Ev":
+         case "Wv":
+         case "jv":
```

#### 1245. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12340` → after: `L12432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12432) · [Before (L12340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12340)

```diff
-         case "Qn":
+         case "pv":
```

#### 1246. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12343` → after: `L12435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12435) · [Before (L12343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12343)

```diff
-         case "Ln":
+         case "lv":
```

#### 1247. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12346` → after: `L12438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12438) · [Before (L12346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12346)

```diff
-         case "pn":
+         case "Mv":
```

#### 1248. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12349` → after: `L12441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12441) · [Before (L12349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12349)

```diff
-         case "dn":
+         case "iv":
```

#### 1249. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12352` → after: `L12444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12444) · [Before (L12352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12352)

```diff
-         case "Nn":
+         case "qv":
```

#### 1250. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12355` → after: `L12447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12447) · [Before (L12355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12355)

```diff
-         case "bo":
+         case "bc":
```

#### 1251. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12358` → after: `L12450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12450) · [Before (L12358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12358)

```diff
-         case "Bo":
+         case "Vc":
```

#### 1252. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12361-L12362` → after: `L12453-L12454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12453-L12454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12453-L12454) · [Before (L12361-L12362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12361-L12362)

```diff
-         case "xo":
-           wh = xH.e[Zh.backend];
+         case "Dc":
+           Jm = XF.c[Ym.backend];
```

#### 1253. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12364-L12365` → after: `L12456-L12457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12456-L12457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12456-L12457) · [Before (L12364-L12365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12364-L12365)

```diff
-         case "Vo":
-           wh = (0, ET.b)();
+         case "uc":
+           Jm = (0, He.c)();
```

#### 1254. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12367` → after: `L12459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12459) · [Before (L12367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12367)

```diff
-         case "ko":
+         case "Pc":
```

#### 1255. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12370` → after: `L12462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12462) · [Before (L12370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12370)

```diff
-         case "Oo":
+         case "tc":
```

#### 1256. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12373-L12374` → after: `L12465-L12466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12465-L12466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12465-L12466) · [Before (L12373-L12374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12373-L12374)

```diff
-         case "vo":
-           wh = null !== (xh = Gx.d.get("gameEntrySource")) && void 0 !== xh ? xh : PT.h;
+         case "Jc":
+           Jm = null !== (am = Wa.e.get("gameEntrySource")) && void 0 !== am ? am : qe.g;
```

#### 1257. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12376-L12377` → after: `L12468-L12469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12468-L12469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12468-L12469) · [Before (L12376-L12377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12376-L12377)

```diff
-         case "Zo":
-           wh = null !== (Vh = Rh.frameLimiter) && void 0 !== Vh ? Vh : PT.h;
+         case "Ac":
+           Jm = null !== (Xm = cm.frameLimiter) && void 0 !== Xm ? Xm : qe.g;
```

#### 1258. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12379-L12380` → after: `L12471-L12472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12471-L12472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12471-L12472) · [Before (L12379-L12380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12379-L12380)

```diff
-         case "Ro":
-           wh = (0, rT.g)();
+         case "Zc":
+           Jm = (0, ze.k)();
```

#### 1259. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12382-L12383` → after: `L12474-L12475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12474-L12475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12474-L12475) · [Before (L12382-L12383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12382-L12383)

```diff
-         case "oo":
-           wh = null !== (kh = (0, UT.i)()) && void 0 !== kh ? kh : PT.h;
+         case "kc":
+           Jm = null !== (Om = (0, Le.f)()) && void 0 !== Om ? Om : qe.g;
```

#### 1260. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12385-L12386` → after: `L12477-L12478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12477-L12478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12477-L12478) · [Before (L12385-L12386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12385-L12386)

```diff
-         case "Wo":
-           wh = (0, rT.b)(mh.width, mh.height);
+         case "oc":
+           Jm = (0, ze.e)(tm.width, tm.height);
```

#### 1261. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12388-L12389` → after: `L12480-L12481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12480-L12481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12480-L12481) · [Before (L12388-L12389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12388-L12389)

```diff
-         case "Ho":
-           wh = (0, GT.g)(-(new Date).getTimezoneOffset());
+         case "Sc":
+           Jm = (0, We.j)(-(new Date).getTimezoneOffset());
```

#### 1262. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12391-L12392` → after: `L12483-L12484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12483-L12484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12483-L12484) · [Before (L12391-L12392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12391-L12392)

```diff
-         case "Qo":
-           wh = null !== (Oh = Zh.fallbackReason) && void 0 !== Oh ? Oh : PT.h;
+         case "Uc":
+           Jm = null !== (nm = Ym.fallbackReason) && void 0 !== nm ? nm : qe.g;
```

#### 1263. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12394` → after: `L12486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12486) · [Before (L12394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12394)

```diff
-         case "Jo":
+         case "Ic":
```

#### 1264. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12397` → after: `L12489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12489) · [Before (L12397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12397)

```diff
-         case "ao":
+         case "Ec":
```

#### 1265. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12400-L12401` → after: `L12492-L12493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12492-L12493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12492-L12493) · [Before (L12400-L12401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12400-L12401)

```diff
-         case "Xo":
-           wh = (0, uT.d)();
+         case "rc":
+           Jm = (0, mF.e)();
```

#### 1266. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12403-L12404` → after: `L12495-L12496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12495-L12496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12495-L12496) · [Before (L12403-L12404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12403-L12404)

```diff
-         case "Ko":
-           wh = (0, hH.g)().replayState;
+         case "dc":
+           Jm = (0, xF.f)().replayState;
```

#### 1267. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12406-L12407` → after: `L12498-L12499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12498-L12499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12498-L12499) · [Before (L12406-L12407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12406-L12407)

```diff
-         case "mo":
-           wh = (0, hH.g)().replaySelection;
+         case "sc":
+           Jm = (0, xF.f)().replaySelection;
```

#### 1268. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12409` → after: `L12501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12501) · [Before (L12409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12409)

```diff
-         case "wo":
+         case "Gc":
```

#### 1269. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12412` → after: `L12504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12504) · [Before (L12412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12412)

```diff
-         case "Co":
+         case "fc":
```

#### 1270. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12415` → after: `L12507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12507) · [Before (L12415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12415)

```diff
-         case "Yo": {
+         case "hc": {
```

#### 1271. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12420` → after: `L12512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12512) · [Before (L12420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12420)

```diff
-         case "Fo":
+         case "Bc":
```

#### 1272. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12423-L12424` → after: `L12515-L12516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12515-L12516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12515-L12516) · [Before (L12423-L12424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12423-L12424)

```diff
-         case "qo":
-           wh = (0, VH.j)(Zh.shaderPackReach());
+         case "lc":
+           Jm = (0, OF.m)(Ym.shaderPackReach());
```

#### 1273. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12426-L12427` → after: `L12518-L12519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12518-L12519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12518-L12519) · [Before (L12426-L12427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12426-L12427)

```diff
-         case "zo":
-           wh = (0, BH.c)();
+         case "Mc":
+           Jm = (0, aF.b)();
```

#### 1274. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12429-L12430` → after: `L12521-L12522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12521-L12522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12521-L12522) · [Before (L12429-L12430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12429-L12430)

```diff
-         case "co":
-           wh = gT.H;
+         case "Wc":
+           Jm = Ne.B;
```

#### 1275. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12432-L12433` → after: `L12524-L12525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12524-L12525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12524-L12525) · [Before (L12432-L12433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12432-L12433)

```diff
-         case "Uo":
-           wh = (0, GW.m)();
+         case "Hc":
+           Jm = (0, My.o)();
```

#### 1276. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12435-L12436` → after: `L12527-L12528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12527-L12528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12527-L12528) · [Before (L12435-L12436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12435-L12436)

```diff
-         case "Ao":
-           wh = MT.e;
+         case "mK":
+           Jm = Re.c;
```

#### 1277. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12438` → after: `L12530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12530) · [Before (L12438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12438)

```diff
-         case "Mo":
+         case "xK":
```

#### 1278. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12441` → after: `L12533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12533) · [Before (L12441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12441)

```diff
-         case "Eo":
+         case "QK":
```

#### 1279. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12444` → after: `L12536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12536) · [Before (L12444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12444)

```diff
-         case "fo": {
+         case "Tc": {
```

#### 1280. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12446` → after: `L12538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12538) · [Before (L12446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12446)

```diff
-           wh = null === hh ? PT.h : String(hh);
+           Jm = null === mm ? qe.g : String(mm);
```

#### 1281. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12449-L12451` → after: `L12541-L12543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12541-L12543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12541-L12543) · [Before (L12449-L12451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12449-L12451)

```diff
-         case "po":
-         case "Io":
-           wh = PT.h;
+         case "Nc":
+         case "wc":
+           Jm = qe.g;
```

#### 1282. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12454` → after: `L12546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12546) · [Before (L12454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12454)

```diff
-           throw new Error(`Unhandled field name: ${hh}`)
+           throw new Error(`Unhandled field name: ${mm}`)
```

#### 1283. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12456` → after: `L12548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12548) · [Before (L12456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12456)

```diff
-       if (void 0 === wh) throw new Error(`Metric ${hh} has no value`);
+       if (void 0 === Jm) throw new Error(`Metric ${mm} has no value`);
```

#### 1284. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12466-L12468` → after: `L12558-L12562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12558-L12562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12558-L12562) · [Before (L12466-L12468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12466-L12468)

```diff
-         this.shell = hh, this.tracker = new jW, this.gpu = new UW, this.pacing = new uW, this.worldgen = void 0, this.flushTimer = void 0, this.sending = new KT, this.firstFlushPoll = null, this.inGameAtLastFlush = !1, this.ranSinceFlush = !1, this.hasFlushedSinceConnect = !1, th … [truncated]
-           this.shell.mainStalled(hh, bh, Bh, xh)
-         }), (hh => this.shell.gM(hh))), this.showFrames = void 0, this.opens = void 0, this.fights = void 0, this.pollFirstFlush = () => {
+         this.shell = mm, this.tracker = new py, this.gpu = new qy, this.pacing = new Ry, this.worldgen = void 0, this.flushTimer = void 0, this.sending = new De, this.firstFlushPoll = null, this.inGameAtLastFlush = !1, this.ranSinceFlush = !1, this.hasFlushedSinceConnect = !1, th … [truncated]
+           this.shell.mainStalled(mm, xm, Qm, am, Xm)
+         }), (mm => this.shell.xW(mm)), (mm => {
+           this.shell.firstDrawn(mm)
+         })), this.showFrames = void 0, this.opens = void 0, this.fights = void 0, this.pollFirstFlush = () => {
```

#### 1285. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12485` → after: `L12579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12579) · [Before (L12485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12485)

```diff
-           const xh = new sT.d,
+           const am = new Ie.c,
```

#### 1286. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12489` → after: `L12583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12583) · [Before (L12489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12489)

```diff
-               menuOpen: NT.t,
+               menuOpen: Ue.s,
```

#### 1287. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12491` → after: `L12585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12585) · [Before (L12491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12491)

```diff
-               renderLosses: () => Bh + gT.I.inPage(),
+               renderLosses: () => Qm + Ne.E.inPage(),
```

#### 1288. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12515` → after: `L12611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12611) · [Before (L12515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12515)

```diff
-             report: Pv.cb
+             report: Lg.W
```

#### 1289. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12520` → after: `L12616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12616) · [Before (L12520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12520)

```diff
-         }(hh, this.tracker.limiterTelemetry), this.fights = XT(hh), this.worldgen = new BT(hh.readWorldgenCounts), (0, DT.d)(hh.backend, hh.canvas, hh.adapterVendor), this.tracker.start((() => !hh.inGame()), this.gpu, "wasm"), document.addEventListener("visibilitychange", this.on … [truncated]
+         }(mm, this.tracker.limiterTelemetry), this.fights = Ve(mm), this.worldgen = new xe(mm.readWorldgenCounts), (0, le.j)(mm.backend, mm.canvas, mm.adapterVendor), this.tracker.start((() => !mm.inGame()), this.gpu, "wasm"), document.addEventListener("visibilitychange", this.on … [truncated]
```

#### 1290. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12526-L12527` → after: `L12622-L12623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12622-L12623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12622-L12623) · [Before (L12526-L12527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12526-L12527)

```diff
-           } = (0, jT.f)();
-           return `${hh.backend}, quality steps aim at up to ${eT.c.target.maxFps} fps, pixel n ${bh}, msaa ${Bh}`
+           } = (0, Me.c)();
+           return `${mm.backend}, quality steps aim at up to ${ie.b.target.maxFps} fps, pixel n ${xm}, msaa ${Qm}`
```

#### 1291. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12530` → after: `L12626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12626) · [Before (L12530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12530)

```diff
-         }, (0, wV.m)("frame") && Bh.e(44).then((() => Bh(66047))).then((hh => {
+         }, (0, JX.o)("frame") && Qm.e(44).then((() => Qm(65813))).then((mm => {
```

#### 1292. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12549` → after: `L12645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12645) · [Before (L12549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12549)

```diff
-         this.ping.onFrame(hh.headerWord(RO.Z.PingSent), bh), this.sendsStartMs = bh, this.sendsEndMs = Bh
+         this.ping.onFrame(mm.headerWord(vn.gb.PingSent), xm), this.sendsStartMs = xm, this.sendsEndMs = Qm
```

#### 1293. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12553` → after: `L12649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12649) · [Before (L12553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12553)

```diff
-         this.ping.onFrame(hh.headerWord(RO.Z.PingSent), Bh);
+         this.ping.onFrame(mm.headerWord(vn.gb.PingSent), Qm);
```

#### 1294. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12556` → after: `L12652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12652) · [Before (L12556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12556)

```diff
-         const Zh = hh.headerWord(RO.Z.TickUs) / 1e3 + (0, wO.C)();
+         const Ym = mm.headerWord(vn.gb.TickUs) / 1e3 + (0, tn.C)();
```

#### 1295. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12558` → after: `L12654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12654) · [Before (L12558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12558)

```diff
-         (vh.ZC(Zh), this.showFrames.frameRan(hh, xh), null !== this.game) && (null === (Rh = this.frameDebug) || void 0 === Rh || Rh.inGame());
+         (gm.qP(Ym), this.showFrames.frameRan(mm, am), null !== this.game) && (null === (cm = this.frameDebug) || void 0 === cm || cm.inGame());
```

#### 1296. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12568` → after: `L12664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12664) · [Before (L12568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12568)

```diff
-           return
+           return void this.frameTook(mm, Qm - xm, Ym)
```

#### 1297. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12570-L12571` → after: `L12666-L12673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12666-L12673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12666-L12673) · [Before (L12570-L12571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12570-L12571)

```diff
-         this.followGame(), null === (Vh = this.frameDebug) || void 0 === Vh || Vh.wasmFrame(hh, bh, Bh, xh, vh.isSampling(), Zh), this.mainStall.drawn(bh), vh.onFrameStart(bh), null === (kh = this.opens) || void 0 === kh || kh.drawn(bh, vh.limiterTelemetry.missedFrames.verdict),  … [truncated]
-         this.gpu.onFrame(hh.headerWord(RO.Z.GpuSampled), hh.headerWord(RO.Z.GpuTimed), hh.headerWord(RO.Z.GpuFrameUs), vh.isSampling()) && vh.onGpuSampleStarted(), vh.onFrameCpu(oh + this.pacedCpuMs), this.pacedCpuMs = 0, this.countFpsFrame(bh)
+         this.followGame(), null === (Xm = this.frameDebug) || void 0 === Xm || Xm.wasmFrame(mm, xm, Qm, am, gm.isSampling(), Ym), this.mainStall.drawn(xm), this.frameTook(mm, Qm - xm, Ym), gm.onFrameStart(xm), null === (Om = this.opens) || void 0 === Om || Om.drawn(xm, gm.limiter … [truncated]
+         this.gpu.onFrame(mm.headerWord(vn.gb.GpuSampled), mm.headerWord(vn.gb.GpuTimed), mm.headerWord(vn.gb.GpuFrameUs), gm.isSampling()) && gm.onGpuSampleStarted(), gm.onFrameCpu(ym + this.pacedCpuMs), this.pacedCpuMs = 0, this.countFpsFrame(xm)
+       }
+       frameTook(mm, xm, Qm) {
+         this.mainStall.frameTook(xm, mm.headerWord(vn.gb.NetDrainUs) / 1e3, Qm, mm.headerWord(vn.gb.RenderPrepUs) / 1e3, mm.headerWord(vn.gb.RenderDrawUs) / 1e3)
+       }
+       peeked(mm, xm) {
+         this.mainStall.peeked(xm - mm)
```

#### 1298. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12618` → after: `L12720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12720) · [Before (L12618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12618)

```diff
-         if (!(bh < yW.c)) {
+         if (!(xm < iy.e)) {
```

#### 1299. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12621` → after: `L12723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12723) · [Before (L12621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12621)

```diff
-             this.firstSpanFps ??= Bh, this.initialFps = this.firstSpanFps, this.fpsOverTime = Bh, (0, WO.m)({
+             this.firstSpanFps ??= Qm, this.initialFps = this.firstSpanFps, this.fpsOverTime = Qm, (0, yn.i)({
```

#### 1300. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12642` → after: `L12744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12744) · [Before (L12642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12642)

```diff
-           Zh = vh ? kh : function(hh) {
+           Ym = gm ? Om : function(mm) {
```

#### 1301. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12652` → after: `L12754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12754) · [Before (L12652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12652)

```diff
-           nh = (0, kT.l)();
+           Km = (0, Xe.k)();
```

#### 1302. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12664` → after: `L12766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12766) · [Before (L12664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12664)

```diff
-           mh = (0, GW.x)((0, GW.t)(Xh), this.unsentPage),
+           tm = (0, My.A)((0, My.y)(um), this.unsentPage),
```

#### 1303. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12688-L12691` → after: `L12790-L12793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12790-L12793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12790-L12793) · [Before (L12688-L12691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12688-L12691)

```diff
-           const bh = (0, QB.i)((0, Zk.g)(hh)),
-             Bh = new Uint8Array(Kh._d.BYTES + bh.length);
-           return new DataView(Bh.buffer).setUint16(0, Zk.c.AnalyticsUpdate, !0), Bh.set(bh, Kh._d.BYTES), Bh
-         }(wh.data), !0), () => (ih = null !== Ch && this.send(lh, mh, Ch), !0), () => (ih && (0, GW.q)(wh.data, "wasm", Xh), !0)]), (document.hidden || fh) && this.sending.drain()
+           const xm = (0, SQ.h)((0, vO.i)(mm)),
+             Qm = new Uint8Array(Pm.be.BYTES + xm.length);
+           return new DataView(Qm.buffer).setUint16(0, vO.e.AnalyticsUpdate, !0), Qm.set(xm, Pm.be.BYTES), Qm
+         }(Jm.data), !0), () => (km = null !== Zm && this.send(Am, tm, Zm), !0), () => (km && (0, My.v)(Jm.data, "wasm", um), !0)]), (document.hidden || Dm) && this.sending.drain()
```

#### 1304. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12695-L12696` → after: `L12797-L12798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12797-L12798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12797-L12798) · [Before (L12695-L12696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12695-L12696)

```diff
-           return (0, Ok.c)(), hh(Kh.l.Send, bh, Bh)
-         }(this.shell.writeCmd, fh.Ad, Bh) ? (this.unsentPage = null, this.pendingLightFailures -= Math.min(this.pendingLightFailures, fW.g), !0) : (this.unsentPage = bh, 0 === this.sendsDropped++ && console.warn("[wasm-client] an analytics update found the cmd ring full: dropped" … [truncated]
+           return (0, gO.e)(), mm(Pm.l.Send, xm, Qm)
+         }(this.shell.writeCmd, Dm.xd, Qm) ? (this.unsentPage = null, this.pendingLightFailures -= Math.min(this.pendingLightFailures, Fy.f), !0) : (this.unsentPage = xm, 0 === this.sendsDropped++ && console.warn("[wasm-client] an analytics update found the cmd ring full: dropped" … [truncated]
```

#### 1305. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12700-L12705` → after: `L12802-L12807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12802-L12807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12802-L12807) · [Before (L12700-L12705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12700-L12705)

```diff
-       TH = Bh(1876),
-       HH = Bh(1204),
-       tH = Bh(810),
-       fH = Bh(42815),
-       XH = Bh(8185);
-     const KH = new Set(["forward", "backward", "left", "right"].flatMap((hh => mT.l[hh]))),
+       FF = Qm(1117),
+       bF = Qm(1210),
+       VF = Qm(822),
+       DF = Qm(42745),
+       uF = Qm(8336);
+     const PF = new Set(["forward", "backward", "left", "right"].flatMap((mm => ue.k[mm]))),
```

#### 1306. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12719` → after: `L12821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12821) · [Before (L12719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12719)

```diff
-         !this.reported && null !== xh && this.deps.inTouchLayout() && (this.held.add(xh), this.keys.add(`${hh||"none"}/${bh}`), this.since ??= Bh)
+         !this.reported && null !== am && this.deps.inTouchLayout() && (this.held.add(am), this.keys.add(`${mm||"none"}/${xm}`), this.since ??= Qm)
```

#### 1307. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12748` → after: `L12850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12850) · [Before (L12748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12748)

```diff
-       if ("" !== hh) return KH.has(hh) ? hh : null;
+       if ("" !== mm) return PF.has(mm) ? mm : null;
```

#### 1308. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12750` → after: `L12852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12852) · [Before (L12750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12750)

```diff
-       return mH.has(Bh) ? Bh : null
+       return tF.has(Qm) ? Qm : null
```

#### 1309. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12761` → after: `L12863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12863) · [Before (L12761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12761)

```diff
-         ...(0, HH.d)(),
+         ...(0, bF.b)(),
```

#### 1310. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12766` → after: `L12868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12868) · [Before (L12766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12766)

```diff
-         active_device: Gx.d.get("activeInputDevice"),
+         active_device: Wa.e.get("activeInputDevice"),
```

#### 1311. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12772-L12774` → after: `L12874-L12876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12874-L12876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12874-L12876) · [Before (L12772-L12774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12772-L12774)

```diff
-         Vo: (0, ET.b)(),
-         android: String((0, TH.d)(navigator.userAgent, navigator.platform)),
-         android_webview: String((0, TH.g)(navigator.userAgent))
+         uc: (0, He.c)(),
+         android: String((0, FF.b)(navigator.userAgent, navigator.platform)),
+         android_webview: String((0, FF.h)(navigator.userAgent))
```

#### 1312. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12783` → after: `L12885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12885) · [Before (L12783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12783)

```diff
-           return Math.hypot(Kh.r.localVel(bh, 0, 0), Kh.r.localVel(bh, 0, 2))
+           return Math.hypot(Pm.u.localVel(xm, 0, 0), Pm.u.localVel(xm, 0, 2))
```

#### 1313. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12785-L12787` → after: `L12887-L12889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12887-L12889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12887-L12889) · [Before (L12785-L12787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12785-L12787)

```diff
-         inTouchLayout: () => Gx.d.get("isTouchScreen") && "inGame" === Gx.d.get("gameState") && !(0, NT.t)(),
-         joystickPushed: fH.f,
-         padActive: WH.i,
+         inTouchLayout: () => Wa.e.get("isTouchScreen") && "inGame" === Wa.e.get("gameState") && !(0, Ue.s)(),
+         joystickPushed: DF.e,
+         padActive: eF.k,
```

#### 1314. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12795` → after: `L12897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12897) · [Before (L12795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12795)

```diff
-           hh.repeat || (0, XH.c)(hh.target) || (bh.keyDown(hh.code, hh.key, performance.now()), bh.timing && 0 === Bh && (Bh = window.setInterval((() => {
+           mm.repeat || (0, uF.d)(mm.target) || (xm.keyDown(mm.code, mm.key, performance.now()), xm.timing && 0 === Qm && (Qm = window.setInterval((() => {
```

#### 1315. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12821-L12823` → after: `L12923-L12925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12923-L12925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12923-L12925) · [Before (L12821-L12823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12821-L12823)

```diff
-     var QH = Bh(10314);
-     const LH = (0, Bx.o)("Noticeboard"),
-       pH = (0, Bx.o)("Standing Noticeboard|meta|rot4|lrud");
+     var SF = Qm(10470);
+     const TF = (0, aa.l)("Noticeboard"),
+       rF = (0, aa.l)("Standing Noticeboard|meta|rot4|lrud");
```

#### 1316. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12829` → after: `L12931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12931) · [Before (L12829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12829)

```diff
-     for (let vt = LH; vt <= pH; vt++) IH[vt - LH] = (0, QH.r)(Bx.l[vt].meta.metaStr);
+     for (let Yb = TF; Yb <= rF; Yb++) sF[Yb - TF] = (0, SF.o)(aa.k[Yb].meta.metaStr);
```

#### 1317. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12841` → after: `L12943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12943) · [Before (L12841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12841)

```diff
-       const [Vh, , kh] = QH.y[hh][NH];
+       const [Xm, , Om] = SF.u[mm][UF];
```

#### 1318. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12853-L12854` → after: `L12955-L12956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12955-L12956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12955-L12956) · [Before (L12853-L12854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12853-L12854)

```diff
-       const [vh, Zh, Rh] = QH.y[Vh][Bh], nh = [bh[0] + vh, bh[1] + Zh, bh[2] + Rh], oh = hh(nh[0], nh[1], nh[2]), Wh = null === (kh = Bx.l[oh]) || void 0 === kh ? void 0 : kh.meta;
-       return (null === Wh || void 0 === Wh ? void 0 : Wh.rootId) === xh && Wh.rot === Vh && IH[oh - LH] & 1 << (1 ^ Bh) ? nh : null
+       const [gm, Ym, cm] = SF.u[Xm][Qm], Km = [xm[0] + gm, xm[1] + Ym, xm[2] + cm], ym = mm(Km[0], Km[1], Km[2]), em = null === (Om = aa.k[ym]) || void 0 === Om ? void 0 : Om.meta;
+       return (null === em || void 0 === em ? void 0 : em.rootId) === am && em.rot === Xm && sF[ym - TF] & 1 << (1 ^ Qm) ? Km : null
```

#### 1319. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12863` → after: `L12965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12965) · [Before (L12863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12863)

```diff
-       } = Bx.l[Vh].meta, vh = (bh, Bh) => {
+       } = aa.k[Xm].meta, gm = (xm, Qm) => {
```

#### 1320. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12871` → after: `L12973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12973) · [Before (L12871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12871)

```diff
-       }, Zh = vh(vh([bh, Bh, xh], aH).end, gH).end, Rh = vh(Zh, NH).cells, [nh, , oh] = QH.y[Oh][NH];
+       }, Ym = gm(gm([xm, Qm, am], hF).end, NF).end, cm = gm(Ym, UF).cells, [Km, , ym] = SF.u[nm][UF];
```

#### 1321. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12873` → after: `L12975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12975) · [Before (L12873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12873)

```diff
-       hh: for (; Wh < JH; Wh++)
+       mm: for (; em < GF; em++)
```

#### 1322. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12893` → after: `L12995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R12995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L12995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12995) · [Before (L12893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12893)

```diff
-           const [kh, , Oh] = QH.y[Bh][NH], vh = [];
+           const [Om, , nm] = SF.u[Qm][UF], gm = [];
```

#### 1323. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12908` → after: `L13010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R13010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L13010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L13010) · [Before (L12908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12908)

```diff
-       } = Bx.l[kh].meta, Zh = [
+       } = aa.k[Om].meta, Ym = [
```

#### 1324. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12937` → after: `L13039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R13039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L13039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L13039) · [Before (L12937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12937)

```diff
-           oh = nh ? null !== (xh = nh.textCell) && void 0 !== xh ? xh : nh.rect.anchor : Bh,
+           ym = Km ? null !== (am = Km.textCell) && void 0 !== am ? am : Km.rect.anchor : Qm,
```

#### 1325. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12945-L12946` → after: `L13047-L13048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R13047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L13047-L13048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L13047-L13048) · [Before (L12945-L12946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12945-L12946)

```diff
-           text: null !== (Vh = null === Wh || void 0 === Wh || null === (kh = Wh.persisted) || void 0 === kh || null === (Oh = kh.shared) || void 0 === Oh ? void 0 : Oh.text) && void 0 !== Vh ? Vh : "",
-           textSize: null !== (vh = null === Wh || void 0 === Wh || null === (Zh = Wh.persisted) || void 0 === Zh || null === (Rh = Zh.shared) || void 0 === Rh ? void 0 : Rh.textSize) && void 0 !== vh ? vh : null
+           text: null !== (Xm = null === em || void 0 === em || null === (Om = em.persisted) || void 0 === Om || null === (nm = Om.shared) || void 0 === nm ? void 0 : nm.text) && void 0 !== Xm ? Xm : "",
+           textSize: null !== (gm = null === em || void 0 === em || null === (Ym = em.persisted) || void 0 === Ym || null === (cm = Ym.shared) || void 0 === cm ? void 0 : cm.textSize) && void 0 !== gm ? gm : null
```

#### 1326. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12948-L12950` → after: `L13050-L13052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R13050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L13050-L13052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L13050-L13052) · [Before (L12948-L12950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12948-L12950)

```diff
-       }(((hh, Bh, xh) => bh.iZ(hh, Bh, xh)), ((bh, Bh, Vh) => {
-         const kh = `${bh},${Bh},${Vh}`;
-         return xh.has(kh) || xh.set(kh, (0, MV.c)(hh, bh, Bh, Vh)), xh.get(kh)
+       }(((mm, Qm, am) => xm.qY(mm, Qm, am)), ((xm, Qm, Xm) => {
+         const Om = `${xm},${Qm},${Xm}`;
+         return am.has(Om) || am.set(Om, (0, RX.d)(mm, xm, Qm, Xm)), am.get(Om)
```

#### 1327. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12955-L12956` → after: `L13057-L13058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R13057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L13057-L13058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L13057-L13058) · [Before (L12955-L12956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12955-L12956)

```diff
-       if (hh === Jv.d) return 0;
-       const bh = (0, gv.b)(hh);
+       if (mm === hg.e) return 0;
+       const xm = (0, Ig.e)(mm);
```

#### 1328. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12958` → after: `L13060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R13060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L13060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L13060) · [Before (L12958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12958)

```diff
-       const Bh = (0, gv.b)(hh.split("|")[0]);
+       const Qm = (0, Ig.e)(mm.split("|")[0]);
```

#### 1329. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12960` → after: `L13062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R13062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L13062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L13062) · [Before (L12960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12960)

```diff
-       throw new Error(`Invalid block name. You sent ${hh}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`)
+       throw new Error(`Invalid block name. You sent ${mm}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`)
```

#### 1330. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12964-L12965` → after: `L13066-L13067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R13066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L13066-L13067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L13066-L13067) · [Before (L12964-L12965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12964-L12965)

```diff
-       const bh = null !== hh && 0 !== (Kh.r.playerFlags(hh.api.apiView, 0) & Kh.Ld.CursorAim);
-       bh !== (0, iT.q)() && (0, iT.J)(bh, null !== hh)
+       const xm = null !== mm && 0 !== (Pm.u.playerFlags(mm.api.apiView, 0) & Pm.Nd.CursorAim);
+       xm !== (0, ke.y)() && (0, ke.V)(xm, null !== mm)
```

#### 1331. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12969` → after: `L13071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R13071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L13071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L13071) · [Before (L12969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12969)

```diff
-       return (0, sO.e)(qO.z, hh)
+       return (0, In.e)(En.x, mm)
```

#### 1332. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12971` → after: `L13073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R13073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L13073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L13073) · [Before (L12971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12971)

```diff
-     var UH = Bh(44836);
+     var LF = Qm(44772);
```

#### 1333. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12977` → after: `L13079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R13079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L13079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L13079) · [Before (L12977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12977)

```diff
-         const bh = (0, Oh.wb)(hh);
+         const xm = (0, nm.qb)(mm);
```

#### 1334. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12982` → after: `L13084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R13084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L13084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L13084) · [Before (L12982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12982)

```diff
-           if ("function" !== typeof Bh) throw new Error(`${bh}'s client code has no default-exported factory`);
+           if ("function" !== typeof Qm) throw new Error(`${xm}'s client code has no default-exported factory`);
```

#### 1335. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12989` → after: `L13091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R13091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L13091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L13091) · [Before (L12989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12989)

```diff
-         const bh = (0, Oh.wb)(hh);
+         const xm = (0, nm.qb)(mm);
```

#### 1336. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12992` → after: `L13094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R13094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L13094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L13094) · [Before (L12992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12992)

```diff
-         if (!Bh) throw new Error(`${bh}'s client code started before it loaded`);
+         if (!Qm) throw new Error(`${xm}'s client code started before it loaded`);
```

#### 1337. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12995` → after: `L13097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R13097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L13097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L13097) · [Before (L12995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12995)

```diff
-     }((hh => Bh(54825)(`./${hh}/${hh}Client`)));
+     }((mm => Qm(54668)(`./${mm}/${mm}Client`)));
```

#### 1338. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12999` → after: `L13101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R13101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L13101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L13101) · [Before (L12999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L12999)

```diff
-       MH ??= Promise.all([Bh.e(133), Bh.e(36)]).then((() => Bh(65981))).then((hh => {
+       RF ??= Promise.all([Qm.e(134), Qm.e(36)]).then((() => Qm(65738))).then((mm => {
```

#### 1339. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L13007` → after: `L13109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R13109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L13109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L13109) · [Before (L13007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L13007)

```diff
-       hh.load(new PV(Kv, new lv, void 0, Hv.f))
+       mm.load(new qX(Jg, new kg, void 0, Dg.h))
```

#### 1340. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L13032-L13033` → after: `L13134-L13135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R13134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L13134-L13135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L13134-L13135) · [Before (L13032-L13033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L13032-L13033)

```diff
-         return hh.crash(yv.z, Th), null
-       }(0, nh.d)(Gv(Bh, Oh));
+         return mm.crash(zg.A, Fm), null
+       }(0, Km.g)(qg(Qm, nm));
```

#### 1341. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L13045` → after: `L13147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R13147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L13147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L13147) · [Before (L13045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L13045)

```diff
-       (0, wO.v)();
+       (0, tn.t)();
```

#### 1342. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L13064-L13065` → after: `L13166-L13167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R13166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L13166-L13167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L13166-L13167) · [Before (L13064-L13065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L13064-L13065)

```diff
-           xt(kh.i), xt(dv), xt((() => {
-             Vh.f.closeDialog()
+           Xb(Om.s), Xb(Gg), Xb((() => {
+             Xm.d.closeDialog()
```

#### 1343. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L13076` → after: `L13178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R13178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L13178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L13178) · [Before (L13076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L13076)

```diff
-         screenBandY: Rh.m,
+         screenBandY: cm.l,
```

#### 1344. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L13090-L13092` → after: `L13192-L13194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R13192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L13192-L13194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L13192-L13194) · [Before (L13090-L13092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L13090-L13092)

```diff
-           Ot.set(hh, (0, Zh.m)("userContextUpdated", bh))
-         }(Wh), bt || (bt = !0, (0, Zh.m)("appManagerUpdated|menuStack", (hh => {
-           0 === hh.length && (0, oh.u)().includes(oh.f) && (0, oh.y)(oh.f)
+           gb.set(mm, (0, Ym.n)("userContextUpdated", xm))
+         }(em), Qb || (Qb = !0, (0, Ym.n)("appManagerUpdated|menuStack", (mm => {
+           0 === mm.length && (0, ym.x)().includes(ym.f) && (0, ym.B)(ym.f)
```

#### 1345. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L13106` → after: `L13208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R13208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L13208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L13208) · [Before (L13106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L13106)

```diff
-   39660: (hh, bh, Bh) => {
+   39642: (mm, xm, Qm) => {
```

#### 1346. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L13110` → after: `L13211-L13212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R13211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L13211-L13212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L13211-L13212) · [Before (L13110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L13110)

```diff
-       d: () => Oh
+       g: () => Km,
+       j: () => nm
```

#### 1347. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L13112-L13114` → after: `L13214-L13216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R13214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L13214-L13216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L13214-L13216) · [Before (L13112-L13114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L13112-L13114)

```diff
-     var xh = Bh(87),
-       Vh = Bh(777),
-       kh = Bh(6528);
+     var am = Qm(89),
+       Xm = Qm(785),
+       Om = Qm(6702);
```

#### 1348. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L13123` → after: `L13225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R13225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L13225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L13225) · [Before (L13123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L13123)

```diff
-         "webgl" === hh && Bh && (0, Vh.H)(Bh);
+         "webgl" === mm && Qm && (0, Xm.C)(Qm);
```

#### 1349. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L13128` → after: `L13230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R13230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L13230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L13230) · [Before (L13128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L13128)

```diff
-           return (0, xh.seedGpuVendor)(hh), (0, Vh.L)(hh, bh), (0, kh.o)(bh), {
+           return (0, am.seedGpuVendor)(mm), (0, Xm.F)(mm, xm), (0, Om.m)(xm), {
```

#### 1350. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L13133` → after: `L13235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R13235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L13235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L13235) · [Before (L13133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L13133)

```diff
-         Bh && (0, Vh.L)(String(Bh.getParameter(Bh.VENDOR)), String(Bh.getParameter(Bh.RENDERER)))
+         Qm && (0, Xm.F)(String(Qm.getParameter(Qm.VENDOR)), String(Qm.getParameter(Qm.RENDERER)))
```

#### 1351. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L13162` → after: `L13264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R13264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L13264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L13264) · [Before (L13162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L13162)

```diff
-   54787: (hh, bh, Bh) => {
+   54634: (mm, xm, Qm) => {
```

#### 1352. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L13165` → after: `L13267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R13267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L13267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L13267) · [Before (L13165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L13165)

```diff
-       e: () => vh
+       h: () => gm
```

#### 1353. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L13167-L13170` → after: `L13269-L13272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R13269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L13269-L13272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L13269-L13272) · [Before (L13167-L13170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L13167-L13170)

```diff
-     var xh = Bh(10302),
-       Vh = Bh(10287),
-       kh = Bh(133),
-       Oh = Bh(6719);
+     var am = Qm(10460),
+       Xm = Qm(10442),
+       Om = Qm(135),
+       nm = Qm(6877);
```

#### 1354. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16299` → after: `L16401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R16401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L16401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16401) · [Before (L16299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16299)

```diff
-           [`${hh}|meta|rot2`]: {
+           [`${mm}|meta|rot2`]: {
```

#### 1355. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16301` → after: `L16403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R16403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L16403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16403) · [Before (L16301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16301)

```diff
-               block: `${hh}|meta|rot2`,
+               block: `${mm}|meta|rot2`,
```

#### 1356. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16327` → after: `L16429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R16429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L16429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16429) · [Before (L16327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16327)

```diff
-           [`${hh}|meta|rot3`]: {
+           [`${mm}|meta|rot3`]: {
```

#### 1357. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16329` → after: `L16431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R16431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L16431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16431) · [Before (L16329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16329)

```diff
-               block: `${hh}|meta|rot3`,
+               block: `${mm}|meta|rot3`,
```

#### 1358. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16355` → after: `L16457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R16457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L16457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16457) · [Before (L16355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16355)

```diff
-           [`${hh}|meta|rot4`]: {
+           [`${mm}|meta|rot4`]: {
```

#### 1359. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16357` → after: `L16459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R16459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L16459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16459) · [Before (L16357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16357)

```diff
-               block: `${hh}|meta|rot4`,
+               block: `${mm}|meta|rot4`,
```

#### 1360. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16406-L16407` → after: `L16508-L16509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R16508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L16508-L16509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16508-L16509) · [Before (L16406-L16407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16406-L16407)

```diff
-           const Vh = 1 === Bh ? "" : `|meta|rot${Bh}`;
-           bh[`${xh.b[0].block}${Vh}`] = {
+           const Xm = 1 === Qm ? "" : `|meta|rot${Qm}`;
+           xm[`${am.b[0].block}${Xm}`] = {
```

#### 1361. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16415` → after: `L16517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R16517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L16517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16517) · [Before (L16415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16415)

```diff
-                 block: `${xh}${Vh}`,
+                 block: `${am}${Xm}`,
```

#### 1362. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16426-L16428` → after: `L16528-L16530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R16528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L16528-L16530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16528-L16530) · [Before (L16426-L16428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16426-L16428)

```diff
-         for (let bh = 1; bh <= xh.n; bh++) {
-           const Bh = (0, xh.ac)(bh),
-             Vh = xh.o[bh - 1],
+         for (let xm = 1; xm <= am.l; xm++) {
+           const Qm = (0, am.kc)(xm),
+             Xm = am.p[xm - 1],
```

#### 1363. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16435` → after: `L16537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R16537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L16537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16537) · [Before (L16435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16435)

```diff
-           for (const hh of xh.g)
+           for (const mm of am.h)
```

#### 1364. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16441` → after: `L16543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R16543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L16543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16543) · [Before (L16441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16441)

```diff
-               } = xh.j[hh];
+               } = am.k[mm];
```

#### 1365. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16443` → after: `L16545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R16545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L16545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16545) · [Before (L16443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16443)

```diff
-                 block: (0, xh.Zb)(hh, bh),
+                 block: (0, am.jc)(mm, xm),
```

#### 1366. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16549` → after: `L16651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R16651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L16651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16651) · [Before (L16549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16549)

```diff
-         for (const bh in Vh.l) {
+         for (const xm in Xm.k) {
```

#### 1367. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16553` → after: `L16655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R16655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L16655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16655) · [Before (L16553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16553)

```diff
-           } = Vh.l[bh];
+           } = Xm.k[xm];
```

#### 1368. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16557` → after: `L16659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R16659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L16659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16659) · [Before (L16557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16557)

```diff
-                 const xh = (0, Oh.m)(bh, Vh, Bh);
+                 const am = (0, nm.k)(xm, Xm, Qm);
```

#### 1369. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16565` → after: `L16667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R16667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L16667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16667) · [Before (L16565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16565)

```diff
-                     block: (0, Oh.m)(`_${bh} Top`, Vh, Bh),
+                     block: (0, nm.k)(`_${xm} Top`, Xm, Qm),
```

#### 1370. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16597` → after: `L16699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R16699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L16699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16699) · [Before (L16597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16597)

```diff
-         [`${hh} Banner`]: {
+         [`${mm} Banner`]: {
```

#### 1371. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16599` → after: `L16701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R16701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L16701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16701) · [Before (L16599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16599)

```diff
-             block: `${hh} Banner`,
+             block: `${mm} Banner`,
```

#### 1372. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16604` → after: `L16706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R16706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L16706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16706) · [Before (L16604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16604)

```diff
-             block: `_${hh} Banner Flag|meta|rot1|bot`,
+             block: `_${mm} Banner Flag|meta|rot1|bot`,
```

#### 1373. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16610` → after: `L16712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R16712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L16712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16712) · [Before (L16610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16610)

```diff
-         [`${hh} Banner|meta|rot2|bot`]: {
+         [`${mm} Banner|meta|rot2|bot`]: {
```

#### 1374. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16612` → after: `L16714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R16714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L16714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16714) · [Before (L16612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16612)

```diff
-             block: `${hh} Banner|meta|rot2|bot`,
+             block: `${mm} Banner|meta|rot2|bot`,
```

#### 1375. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16617` → after: `L16719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R16719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L16719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16719) · [Before (L16617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16617)

```diff
-             block: `_${hh} Banner Flag|meta|rot2|bot`,
+             block: `_${mm} Banner Flag|meta|rot2|bot`,
```

#### 1376. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16623` → after: `L16725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R16725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L16725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16725) · [Before (L16623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16623)

```diff
-         [`${hh} Banner|meta|rot3|bot`]: {
+         [`${mm} Banner|meta|rot3|bot`]: {
```

#### 1377. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16625` → after: `L16727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R16727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L16727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16727) · [Before (L16625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16625)

```diff
-             block: `${hh} Banner|meta|rot3|bot`,
+             block: `${mm} Banner|meta|rot3|bot`,
```

#### 1378. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16630` → after: `L16732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R16732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L16732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16732) · [Before (L16630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16630)

```diff
-             block: `_${hh} Banner Flag|meta|rot3|bot`,
+             block: `_${mm} Banner Flag|meta|rot3|bot`,
```

#### 1379. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16636` → after: `L16738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R16738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L16738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16738) · [Before (L16636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16636)

```diff
-         [`${hh} Banner|meta|rot4|bot`]: {
+         [`${mm} Banner|meta|rot4|bot`]: {
```

#### 1380. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16638` → after: `L16740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R16740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L16740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16740) · [Before (L16638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16638)

```diff
-             block: `${hh} Banner|meta|rot4|bot`,
+             block: `${mm} Banner|meta|rot4|bot`,
```

#### 1381. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16643` → after: `L16745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R16745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L16745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16745) · [Before (L16643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16643)

```diff
-             block: `_${hh} Banner Flag|meta|rot4|bot`,
+             block: `_${mm} Banner Flag|meta|rot4|bot`,
```

#### 1382. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16649` → after: `L16751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R16751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L16751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16751) · [Before (L16649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16649)

```diff
-         [`${hh} Banner|meta|rot1|side`]: {
+         [`${mm} Banner|meta|rot1|side`]: {
```

#### 1383. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16651` → after: `L16753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R16753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L16753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16753) · [Before (L16651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16651)

```diff
-             block: `${hh} Banner|meta|rot1|side`,
+             block: `${mm} Banner|meta|rot1|side`,
```

#### 1384. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16656` → after: `L16758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R16758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L16758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16758) · [Before (L16656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16656)

```diff
-             block: `_${hh} Banner Flag|meta|rot1|side`,
+             block: `_${mm} Banner Flag|meta|rot1|side`,
```

#### 1385. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16662` → after: `L16764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R16764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L16764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16764) · [Before (L16662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16662)

```diff
-         [`${hh} Banner|meta|rot2|side`]: {
+         [`${mm} Banner|meta|rot2|side`]: {
```

#### 1386. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16664` → after: `L16766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R16766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L16766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16766) · [Before (L16664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16664)

```diff
-             block: `${hh} Banner|meta|rot2|side`,
+             block: `${mm} Banner|meta|rot2|side`,
```

#### 1387. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16669` → after: `L16771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R16771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L16771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16771) · [Before (L16669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16669)

```diff
-             block: `_${hh} Banner Flag|meta|rot2|side`,
+             block: `_${mm} Banner Flag|meta|rot2|side`,
```

#### 1388. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16675` → after: `L16777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R16777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L16777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16777) · [Before (L16675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16675)

```diff
-         [`${hh} Banner|meta|rot3|side`]: {
+         [`${mm} Banner|meta|rot3|side`]: {
```

#### 1389. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16677` → after: `L16779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R16779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L16779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16779) · [Before (L16677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16677)

```diff
-             block: `${hh} Banner|meta|rot3|side`,
+             block: `${mm} Banner|meta|rot3|side`,
```

#### 1390. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16682` → after: `L16784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R16784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L16784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16784) · [Before (L16682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16682)

```diff
-             block: `_${hh} Banner Flag|meta|rot3|side`,
+             block: `_${mm} Banner Flag|meta|rot3|side`,
```

#### 1391. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16688` → after: `L16790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R16790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L16790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16790) · [Before (L16688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16688)

```diff
-         [`${hh} Banner|meta|rot4|side`]: {
+         [`${mm} Banner|meta|rot4|side`]: {
```

#### 1392. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16690` → after: `L16792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R16792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L16792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16792) · [Before (L16690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16690)

```diff
-             block: `${hh} Banner|meta|rot4|side`,
+             block: `${mm} Banner|meta|rot4|side`,
```

#### 1393. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16695` → after: `L16797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R16797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L16797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16797) · [Before (L16695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16695)

```diff
-             block: `_${hh} Banner Flag|meta|rot4|side`,
+             block: `_${mm} Banner Flag|meta|rot4|side`,
```

#### 1394. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16701` → after: `L16803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R16803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L16803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16803) · [Before (L16701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16701)

```diff
-         [`${hh} Banner|meta|rot1|top`]: {
+         [`${mm} Banner|meta|rot1|top`]: {
```

#### 1395. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16703` → after: `L16805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R16805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L16805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16805) · [Before (L16703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16703)

```diff
-             block: `${hh} Banner|meta|rot1|top`,
+             block: `${mm} Banner|meta|rot1|top`,
```

#### 1396. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16708` → after: `L16810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R16810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L16810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16810) · [Before (L16708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16708)

```diff
-             block: `_${hh} Banner Flag`,
+             block: `_${mm} Banner Flag`,
```

#### 1397. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16714` → after: `L16816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R16816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L16816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16816) · [Before (L16714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16714)

```diff
-         [`${hh} Banner|meta|rot2|top`]: {
+         [`${mm} Banner|meta|rot2|top`]: {
```

#### 1398. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16716` → after: `L16818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R16818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L16818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16818) · [Before (L16716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16716)

```diff
-             block: `${hh} Banner|meta|rot2|top`,
+             block: `${mm} Banner|meta|rot2|top`,
```

#### 1399. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16721` → after: `L16823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R16823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L16823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16823) · [Before (L16721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16721)

```diff
-             block: `_${hh} Banner Flag|meta|rot2|top`,
+             block: `_${mm} Banner Flag|meta|rot2|top`,
```

#### 1400. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16727` → after: `L16829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R16829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L16829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16829) · [Before (L16727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16727)

```diff
-         [`${hh} Banner|meta|rot3|top`]: {
+         [`${mm} Banner|meta|rot3|top`]: {
```

#### 1401. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16729` → after: `L16831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R16831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L16831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16831) · [Before (L16729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16729)

```diff
-             block: `${hh} Banner|meta|rot3|top`,
+             block: `${mm} Banner|meta|rot3|top`,
```

#### 1402. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16734` → after: `L16836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R16836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L16836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16836) · [Before (L16734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16734)

```diff
-             block: `_${hh} Banner Flag|meta|rot3|top`,
+             block: `_${mm} Banner Flag|meta|rot3|top`,
```

#### 1403. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16740` → after: `L16842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R16842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L16842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16842) · [Before (L16740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16740)

```diff
-         [`${hh} Banner|meta|rot4|top`]: {
+         [`${mm} Banner|meta|rot4|top`]: {
```

#### 1404. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16742` → after: `L16844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R16844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L16844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16844) · [Before (L16742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16742)

```diff
-             block: `${hh} Banner|meta|rot4|top`,
+             block: `${mm} Banner|meta|rot4|top`,
```

#### 1405. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16747` → after: `L16849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R16849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L16849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16849) · [Before (L16747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16747)

```diff
-             block: `_${hh} Banner Flag|meta|rot4|top`,
+             block: `_${mm} Banner Flag|meta|rot4|top`,
```

#### 1406. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16757` → after: `L16859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R16859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L16859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16859) · [Before (L16757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16757)

```diff
-       const bh = (0, kh.Bb)(hh);
+       const xm = (0, Om.Ab)(mm);
```

#### 1407. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16766` → after: `L16868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R16868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L16868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16868) · [Before (L16766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16766)

```diff
-             block: `_${bh} Top Left`,
+             block: `_${xm} Top Left`,
```

#### 1408. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16771` → after: `L16873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R16873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L16873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16873) · [Before (L16771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16771)

```diff
-             block: `_${bh} Top Right`,
+             block: `_${xm} Top Right`,
```

#### 1409. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16776` → after: `L16878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R16878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L16878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16878) · [Before (L16776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16776)

```diff
-             block: `_${bh} Bottom Right`,
+             block: `_${xm} Bottom Right`,
```

#### 1410. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16782` → after: `L16884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R16884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L16884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16884) · [Before (L16782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16782)

```diff
-         [`${bh}|meta|rot2`]: {
+         [`${xm}|meta|rot2`]: {
```

#### 1411. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16784` → after: `L16886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R16886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L16886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16886) · [Before (L16784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16784)

```diff
-             block: `${bh}|meta|rot2`,
+             block: `${xm}|meta|rot2`,
```

#### 1412. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16789` → after: `L16891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R16891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L16891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16891) · [Before (L16789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16789)

```diff
-             block: `_${bh} Top Left|meta|rot2`,
+             block: `_${xm} Top Left|meta|rot2`,
```

#### 1413. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16794` → after: `L16896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R16896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L16896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16896) · [Before (L16794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16794)

```diff
-             block: `_${bh} Top Right|meta|rot2`,
+             block: `_${xm} Top Right|meta|rot2`,
```

#### 1414. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16799` → after: `L16901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R16901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L16901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16901) · [Before (L16799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16799)

```diff
-             block: `_${bh} Bottom Right|meta|rot2`,
+             block: `_${xm} Bottom Right|meta|rot2`,
```

#### 1415. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16805` → after: `L16907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R16907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L16907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16907) · [Before (L16805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16805)

```diff
-         [`${bh}|meta|rot3`]: {
+         [`${xm}|meta|rot3`]: {
```

#### 1416. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16807` → after: `L16909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R16909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L16909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16909) · [Before (L16807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16807)

```diff
-             block: `${bh}|meta|rot3`,
+             block: `${xm}|meta|rot3`,
```

#### 1417. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16812` → after: `L16914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R16914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L16914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16914) · [Before (L16812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16812)

```diff
-             block: `_${bh} Top Left|meta|rot3`,
+             block: `_${xm} Top Left|meta|rot3`,
```

#### 1418. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16817` → after: `L16919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R16919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L16919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16919) · [Before (L16817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16817)

```diff
-             block: `_${bh} Top Right|meta|rot3`,
+             block: `_${xm} Top Right|meta|rot3`,
```

#### 1419. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16822` → after: `L16924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R16924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L16924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16924) · [Before (L16822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16822)

```diff
-             block: `_${bh} Bottom Right|meta|rot3`,
+             block: `_${xm} Bottom Right|meta|rot3`,
```

#### 1420. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16828` → after: `L16930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R16930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L16930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16930) · [Before (L16828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16828)

```diff
-         [`${bh}|meta|rot4`]: {
+         [`${xm}|meta|rot4`]: {
```

#### 1421. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16830` → after: `L16932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R16932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L16932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16932) · [Before (L16830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16830)

```diff
-             block: `${bh}|meta|rot4`,
+             block: `${xm}|meta|rot4`,
```

#### 1422. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16835` → after: `L16937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R16937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L16937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16937) · [Before (L16835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16835)

```diff
-             block: `_${bh} Top Left|meta|rot4`,
+             block: `_${xm} Top Left|meta|rot4`,
```

#### 1423. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16840` → after: `L16942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R16942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L16942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16942) · [Before (L16840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16840)

```diff
-             block: `_${bh} Top Right|meta|rot4`,
+             block: `_${xm} Top Right|meta|rot4`,
```

#### 1424. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16845` → after: `L16947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R16947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L16947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16947) · [Before (L16845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16845)

```diff
-             block: `_${bh} Bottom Right|meta|rot4`,
+             block: `_${xm} Bottom Right|meta|rot4`,
```

#### 1425. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16855-L16856` → after: `L16957-L16958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R16957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L16957-L16958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16957-L16958) · [Before (L16855-L16856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16855-L16856)

```diff
-       const bh = `_${hh} Back`,
-         Bh = `_${hh} Dish`;
+       const xm = `_${mm} Back`,
+         Qm = `_${mm} Dish`;
```

#### 1426. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16876` → after: `L16978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R16978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L16978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16978) · [Before (L16876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16876)

```diff
-         [`${hh}|meta|rot2`]: {
+         [`${mm}|meta|rot2`]: {
```

#### 1427. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16878` → after: `L16980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R16980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L16980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16980) · [Before (L16878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16878)

```diff
-             block: `${hh}|meta|rot2`,
+             block: `${mm}|meta|rot2`,
```

#### 1428. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16883` → after: `L16985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R16985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L16985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16985) · [Before (L16883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16883)

```diff
-             block: `${bh}|meta|rot2`,
+             block: `${xm}|meta|rot2`,
```

#### 1429. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16888` → after: `L16990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R16990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L16990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16990) · [Before (L16888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16888)

```diff
-             block: `${Bh}|meta|rot2`,
+             block: `${Qm}|meta|rot2`,
```

#### 1430. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16894` → after: `L16996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R16996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L16996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16996) · [Before (L16894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16894)

```diff
-         [`${hh}|meta|rot3`]: {
+         [`${mm}|meta|rot3`]: {
```

#### 1431. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16896` → after: `L16998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R16998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L16998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16998) · [Before (L16896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16896)

```diff
-             block: `${hh}|meta|rot3`,
+             block: `${mm}|meta|rot3`,
```

#### 1432. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16901` → after: `L17003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R17003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L17003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L17003) · [Before (L16901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16901)

```diff
-             block: `${bh}|meta|rot3`,
+             block: `${xm}|meta|rot3`,
```

#### 1433. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16906` → after: `L17008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R17008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L17008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L17008) · [Before (L16906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16906)

```diff
-             block: `${Bh}|meta|rot3`,
+             block: `${Qm}|meta|rot3`,
```

#### 1434. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16912` → after: `L17014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R17014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L17014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L17014) · [Before (L16912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16912)

```diff
-         [`${hh}|meta|rot4`]: {
+         [`${mm}|meta|rot4`]: {
```

#### 1435. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16914` → after: `L17016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R17016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L17016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L17016) · [Before (L16914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16914)

```diff
-             block: `${hh}|meta|rot4`,
+             block: `${mm}|meta|rot4`,
```

#### 1436. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16919` → after: `L17021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R17021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L17021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L17021) · [Before (L16919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16919)

```diff
-             block: `${bh}|meta|rot4`,
+             block: `${xm}|meta|rot4`,
```

#### 1437. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16924` → after: `L17026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R17026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L17026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L17026) · [Before (L16924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16924)

```diff
-             block: `${Bh}|meta|rot4`,
+             block: `${Qm}|meta|rot4`,
```

#### 1438. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16934` → after: `L17036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R17036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L17036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L17036) · [Before (L16934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16934)

```diff
-       const bh = `Small ${hh} Pod`;
+       const xm = `Small ${mm} Pod`;
```

#### 1439. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16943` → after: `L17045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R17045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L17045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L17045) · [Before (L16943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16943)

```diff
-             block: `_Small ${hh} Pod Mid`,
+             block: `_Small ${mm} Pod Mid`,
```

#### 1440. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16948` → after: `L17050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R17050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L17050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L17050) · [Before (L16948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16948)

```diff
-             block: `_Small ${hh} Pod Top`,
+             block: `_Small ${mm} Pod Top`,
```

#### 1441. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16958-L16959` → after: `L17060-L17061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R17060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L17060-L17061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L17060-L17061) · [Before (L16958-L16959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16958-L16959)

```diff
-         if (hh.id = Vh.l[hh.block].id, Th === hh.block && (0 !== hh.x || 0 !== hh.y || 0 !== hh.z)) throw new Error(`Multiblock "${Th}" has main block "${hh.block}" at non-origin position (${hh.x}, ${hh.y}, ${hh.z}) - if you need to do something like this, you'll need to rethink  … [truncated]
-       vh[Vh.l[Th].id] = vh[Th]
+         if (mm.id = Xm.k[mm.block].id, Fm === mm.block && (0 !== mm.x || 0 !== mm.y || 0 !== mm.z)) throw new Error(`Multiblock "${Fm}" has main block "${mm.block}" at non-origin position (${mm.x}, ${mm.y}, ${mm.z}) - if you need to do something like this, you'll need to rethink  … [truncated]
+       gm[Xm.k[Fm].id] = gm[Fm]
```

#### 1442. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16976` → after: `L17078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R17078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L17078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L17078) · [Before (L16976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16976)

```diff
-         Wh[hh] = kh, Wh[Vh.l[hh].id] = kh
+         em[mm] = Om, em[Xm.k[mm].id] = Om
```

#### 1443. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16979` → after: `L17081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R17081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L17081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L17081) · [Before (L16979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16979)

```diff
-   44466: (hh, bh, Bh) => {
+   44467: (mm, xm, Qm) => {
```

#### 1444. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16981-L16982` → after: `L17083-L17084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R17083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L17083-L17084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L17083-L17084) · [Before (L16981-L16982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16981-L16982)

```diff
-       c: () => xh,
-       d: () => Vh
+       b: () => am,
+       c: () => Xm
```

#### 1445. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16990` → after: `L17092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R17092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L17092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L17092) · [Before (L16990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16990)

```diff
-   39388: (hh, bh, Bh) => {
+   39356: (mm, xm, Qm) => {
```

#### 1446. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16996` → after: `L17096-L17098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R17096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L17096-L17098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L17096-L17098) · [Before (L16996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L16996)

```diff
-       j: () => xh
+       k: () => nm,
+       o: () => Xm,
+       s: () => am
```

#### 1447. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L17090` → after: `L17192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R17192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L17192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L17192) · [Before (L17090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L17090)

```diff
-   45790: (hh, bh, Bh) => {
+   45703: (mm, xm, Qm) => {
```

#### 1448. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L17092-L17093` → after: `L17194-L17195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R17194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L17194-L17195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L17194-L17195) · [Before (L17092-L17093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L17092-L17093)

```diff
-       d: () => Zh,
-       g: () => kh,
+       e: () => Ym,
+       f: () => Om,
```

#### 1449. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L17095` → after: `L17197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R17197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L17197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L17197) · [Before (L17095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L17095)

```diff
-       l: () => Oh,
+       m: () => nm,
```

#### 1450. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L17107-L17109` → after: `L17209-L17211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R17209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L17209-L17211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L17209-L17211) · [Before (L17107-L17109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L17107-L17109)

```diff
-       return 0 === hh.length || hh.length > xh || Bh.length > Vh ? (console.error(`Not sending game message ${JSON.stringify(hh.slice(0,xh))}: its type must be 1-${xh} characters and its data's JSON at most ${Vh} (${Bh.length})`), null) : {
-         ov: hh,
-         Wv: Bh
+       return 0 === mm.length || mm.length > am || Qm.length > Xm ? (console.error(`Not sending game message ${JSON.stringify(mm.slice(0,am))}: its type must be 1-${am} characters and its data's JSON at most ${Xm} (${Qm.length})`), null) : {
+         dY: mm,
+         sY: Qm
```

#### 1451. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L17113` → after: `L17215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R17215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L17215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L17215) · [Before (L17113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L17113)

```diff
-   44450: (hh, bh, Bh) => {
+   44454: (mm, xm, Qm) => {
```

#### 1452. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L17115-L17116` → after: `L17217-L17218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R17217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L17217-L17218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L17217-L17218) · [Before (L17115-L17116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L17115-L17116)

```diff
-       b: () => kh,
-       e: () => vh
+       d: () => Om,
+       h: () => gm
```

#### 1453. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L17118-L17120` → after: `L17220-L17222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R17220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L17220-L17222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L17220-L17222) · [Before (L17118-L17120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L17118-L17120)

```diff
-     var xh = Bh(133),
-       Vh = Bh(10368);
-     const kh = new Set(Vh.h),
+     var am = Qm(135),
+       Xm = Qm(10523);
+     const Om = new Set(Xm.j),
```

#### 1454. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L17127` → after: `L17229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R17229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L17229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L17229) · [Before (L17127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L17127)

```diff
-       return void 0 === Vh && (Vh = `${hh}${(0,xh.m)(bh)}`, Bh.set(hh, Vh)), Vh
+       return void 0 === Xm && (Xm = `${mm}${(0,am.l)(xm)}`, Qm.set(mm, Xm)), Xm
```

#### 1455. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L17130` → after: `L17232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R17232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L17232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L17232) · [Before (L17130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L17130)

```diff
-   54794: (hh, bh, Bh) => {
+   54640: (mm, xm, Qm) => {
```

#### 1456. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L17132` → after: `L17234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R17234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L17234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L17234) · [Before (L17132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L17132)

```diff
-       b: () => xh
+       c: () => am
```

#### 1457. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L17135` → after: `L17237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R17237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L17237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L17237) · [Before (L17135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L17135)

```diff
-       CR: 1,
+       WY: 1,
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js` (63 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413)

#### 1. `bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L4)

```diff
-   10143: (hh, bh, Bh) => {
+   10254: (mm, xm, Qm) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L6-L8) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L6)

```diff
-       e: () => Hh,
+       b: () => bm,
+       c: () => Jm,
+       f: () => um,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L8-L10` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L10) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L8-L10)

```diff
-       l: () => Xh,
-       m: () => Kh,
-       n: () => fh
+       l: () => Dm
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L12-L15` → after: `L12-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413) · [After (L12-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L12-L15) · [Before (L12-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L12-L15)

```diff
-     var xh = Bh(10152),
-       Vh = Bh(1736),
-       kh = Bh(34),
-       Oh = Bh(810),
+     var am = Qm(10263),
+       Xm = Qm(1567),
+       Om = Qm(32),
+       nm = Qm(822),
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L17-L21` → after: `L17-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413) · [After (L17-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L17-L21) · [Before (L17-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L17-L21)

```diff
-       Zh = Bh(2329),
-       Rh = Bh(10149),
-       nh = Bh(2458),
-       oh = Bh(1729),
-       Wh = Bh(1710);
+       Ym = Qm(2365),
+       cm = Qm(10258),
+       Km = Qm(2507),
+       ym = Qm(1717),
+       em = Qm(1700);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L27` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413) · [After (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L27) · [Before (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L27)

```diff
-       return hh.replace(/\/\/[^/:?]+/, `//${bh}`)
+       return mm.replace(/\/\/[^/:?]+/, `//${xm}`)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L35` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L35) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L35)

```diff
-         xh = await (0, vh.q)(hh, {
+         am = await (0, gm.p)(mm, {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L44` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L44) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L44)

```diff
-       return null !== xh && void 0 !== xh ? xh : {
+       return null !== am && void 0 !== am ? am : {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L62` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413) · [After (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L62) · [Before (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L62)

```diff
-         return (0, xh.o)(hh) && this.holdsAlias() ? (0, xh.f)(hh) : hh
+         return (0, am.p)(mm) && this.holdsAlias() ? (0, am.h)(mm) : mm
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L68` → after: `L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413) · [After (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L68) · [Before (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L68)

```diff
-         return (0, xh.k)(Vh) ? await this.afterAliasJoinFailed(Vh, bh, Bh) : void 0 !== bh.gameServerUnreachable && this.checksJoinsTo(Vh) && this.settle(await this.check(Vh)) ? "reroute" : null
+         return (0, am.n)(Xm) ? await this.afterAliasJoinFailed(Xm, xm, Qm) : void 0 !== xm.gameServerUnreachable && this.checksJoinsTo(Xm) && this.settle(await this.check(Xm)) ? "reroute" : null
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L74` → after: `L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413) · [After (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L74) · [Before (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L74)

```diff
-         this.deps.enabled && void 0 !== Bh && "refused" !== Bh.at && (0, xh.o)(Xh(hh)) && this.deps.report("game_server_route", `direct_join_failed:${Bh.at}`, Bh.code)
+         this.deps.enabled && void 0 !== Qm && "refused" !== Qm.at && (0, am.p)(um(mm)) && this.deps.report("game_server_route", `direct_join_failed:${Qm.at}`, Qm.code)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L79-L80` → after: `L79-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413) · [After (L79-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L79-L80) · [Before (L79-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L79-L80)

```diff
-         if ((0, xh.k)(Bh) && "cloudflare" === (null === Vh || void 0 === Vh ? void 0 : Vh.route) && Vh.until - this.deps.now() <= Th && this.deps.storage.removeItem(th), !this.deps.enabled || !(0, xh.o)(Bh)) return null;
-         const kh = (0, xh.f)(Bh),
+         if ((0, am.n)(Qm) && "cloudflare" === (null === Xm || void 0 === Xm ? void 0 : Xm.route) && Xm.until - this.deps.now() <= Fm && this.deps.storage.removeItem(Vm), !this.deps.enabled || !(0, am.p)(Qm)) return null;
+         const Om = (0, am.h)(Qm),
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L119` → after: `L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413) · [After (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L119) · [Before (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L119)

```diff
-         void 0 === bh ? this.deps.report("game_server_route", "cf_retry_failed:other", 0) : "refused" === bh.at ? this.deps.report("game_server_route", "cf_retry_failed:refused", bh.code) : this.deps.report("game_server_route", `cf_retry_failed:${bh.at}`, bh.code)
+         void 0 === xm ? this.deps.report("game_server_route", "cf_retry_failed:other", 0) : "refused" === xm.at ? this.deps.report("game_server_route", "cf_retry_failed:refused", xm.code) : this.deps.report("game_server_route", `cf_retry_failed:${xm.at}`, xm.code)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L123` → after: `L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413) · [After (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L123) · [Before (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L123)

```diff
-         const bh = (0, xh.k)(Xh(hh));
+         const xm = (0, am.n)(um(mm));
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L140-L141` → after: `L140-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413) · [After (L140-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L140-L141) · [Before (L140-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L140-L141)

```diff
-           Bh = (0, xh.k)(bh);
-         if (!Bh && !(0, xh.o)(bh)) return;
+           Qm = (0, am.n)(xm);
+         if (!Qm && !(0, am.p)(xm)) return;
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L147` → after: `L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413) · [After (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L147) · [Before (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L147)

```diff
-         const Oh = Bh ? (0, xh.i)(bh) : bh;
+         const nm = Qm ? (0, am.k)(xm) : xm;
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L149` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413) · [After (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L149) · [Before (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L149)

```diff
-           await this.reportRtt(Oh, "direct", "direct_failed"), Vh && await this.reportRtt((0, xh.f)(Oh), "cf", "cf_failed")
+           await this.reportRtt(nm, "direct", "direct_failed"), Xm && await this.reportRtt((0, am.h)(nm), "cf", "cf_failed")
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L158` → after: `L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413) · [After (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L158) · [Before (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L158)

```diff
-         return void 0 === kh ? null : "refused" === kh.at ? (this.deps.report("game_server_route", "cf_join_refused", kh.code), null) : (this.deps.report("game_server_route", `cf_join_failed:${kh.at}`, kh.code), null !== Bh && this.deps.report("game_server_route", "cf_failed_sinc … [truncated]
+         return void 0 === Om ? null : "refused" === Om.at ? (this.deps.report("game_server_route", "cf_join_refused", Om.code), null) : (this.deps.report("game_server_route", `cf_join_failed:${Om.at}`, Om.code), null !== Qm && this.deps.report("game_server_route", "cf_failed_sinc … [truncated]
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L164` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413) · [After (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L164) · [Before (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L164)

```diff
-         return (0, xh.o)(hh) && "direct" !== this.heldRoute()
+         return (0, am.p)(mm) && "direct" !== this.heldRoute()
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L177` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413) · [After (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L177) · [Before (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L177)

```diff
-         const bh = this.probeHost((0, xh.f)(hh));
+         const xm = this.probeHost((0, am.h)(mm));
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L203` → after: `L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413) · [After (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L203) · [Before (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L203)

```diff
-         return this.deps.probe(`https://${hh}/version`, bh)
+         return this.deps.probe(`https://${mm}/version`, xm)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L226-L227` → after: `L226-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413) · [After (L226-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L226-L227) · [Before (L226-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L226-L227)

```diff
-       storage: kh.e,
-       silenceSwitchOff: () => (0, Wh.c)(Vh.k, {
+       storage: Om.f,
+       silenceSwitchOff: () => (0, em.c)(Xm.m, {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L232-L233` → after: `L232-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413) · [After (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L232-L233) · [Before (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L232-L233)

```diff
-       report: nh.U,
-       sampledPage: oh.d,
+       report: Km.P,
+       sampledPage: ym.e,
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L240-L241` → after: `L240-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413R240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413) · [After (L240-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L240-L241) · [Before (L240-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L240-L241)

```diff
-       sleep: Zh.e,
-       seatLegs: Rh.g
+       sleep: Ym.d,
+       seatLegs: cm.i
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L244` → after: `L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413) · [After (L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L244) · [Before (L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L244)

```diff
-   44417: (hh, bh, Bh) => {
+   44412: (mm, xm, Qm) => {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L246-L247` → after: `L246-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413) · [After (L246-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L246-L247) · [Before (L246-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L246-L247)

```diff
-       e: () => Vh,
-       i: () => nh
+       d: () => Xm,
+       h: () => Km
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L254` → after: `L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413) · [After (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L254) · [Before (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L254)

```diff
-       if (bh.at !== hh.length) throw new Error(`msgpack: ${hh.length-bh.at} bytes after the value`);
+       if (xm.at !== mm.length) throw new Error(`msgpack: ${mm.length-xm.at} bytes after the value`);
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L332` → after: `L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413) · [After (L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L332) · [Before (L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L332)

```diff
-             throw new Error(`msgpack: unknown byte 0x${hh.toString(16)} at ${this.at-1}`)
+             throw new Error(`msgpack: unknown byte 0x${mm.toString(16)} at ${this.at-1}`)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L337` → after: `L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413R337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413) · [After (L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L337) · [Before (L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L337)

```diff
-         if (bh + hh > this.bytes.length) throw new Error(`msgpack: ${hh} bytes past the end at ${bh}`);
+         if (xm + mm > this.bytes.length) throw new Error(`msgpack: ${mm} bytes past the end at ${xm}`);
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L409` → after: `L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413R409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413) · [After (L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L409) · [Before (L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L409)

```diff
-           throw new Error(`msgpack: ext type ${bh} of ${hh} bytes`)
+           throw new Error(`msgpack: ext type ${xm} of ${mm} bytes`)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L450` → after: `L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413R450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413) · [After (L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L450) · [Before (L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L450)

```diff
-               if (Object.getPrototypeOf(hh) !== Object.prototype && null !== Object.getPrototypeOf(hh)) throw new Error(`msgpack: can't encode a ${null!==(Bh=null===(xh=hh.constructor)||void 0===xh?void 0:xh.name)&&void 0!==Bh?Bh:"object"}`);
+               if (Object.getPrototypeOf(mm) !== Object.prototype && null !== Object.getPrototypeOf(mm)) throw new Error(`msgpack: can't encode a ${null!==(Qm=null===(am=mm.constructor)||void 0===am?void 0:am.name)&&void 0!==Qm?Qm:"object"}`);
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L495` → after: `L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413R495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413) · [After (L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L495) · [Before (L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L495)

```diff
-   56023: (hh, bh, Bh) => {
+   55893: (mm, xm, Qm) => {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L497` → after: `L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413R497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413) · [After (L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L497) · [Before (L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L497)

```diff
-       gameServerRoute: () => mh.h,
+       gameServerRoute: () => tm.c,
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L503-L504` → after: `L503-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413R503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413) · [After (L503-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L503-L504) · [Before (L503-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L503-L504)

```diff
-     var xh = Bh(395),
-       Vh = Bh(1594),
+     var am = Qm(433),
+       Xm = Qm(1588),
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L506-L511` → after: `L506-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413R506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413) · [After (L506-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L506-L511) · [Before (L506-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L506-L511)

```diff
-       Oh = Bh(10149),
-       vh = Bh(44417),
-       Zh = Bh(8389),
-       Rh = Bh(42398),
-       nh = Bh(44633);
-     const oh = Uint8Array.of(13, ...(0, vh.i)(xh.f));
+       nm = Qm(10258),
+       gm = Qm(44412),
+       Ym = Qm(8528),
+       cm = Qm(42317),
+       Km = Qm(44590);
+     const ym = Uint8Array.of(13, ...(0, gm.h)(am.f));
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L533` → after: `L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413R533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413) · [After (L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L533) · [Before (L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L533)

```diff
-       } = Bh, vh = () => (0, nh.k)(bh.endpoint, bh.roomName, bh.joinOptions, Bh), {
+       } = Qm, gm = () => (0, Km.g)(xm.endpoint, xm.roomName, xm.joinOptions, Qm), {
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L535-L536` → after: `L535-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413R535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413) · [After (L535-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L535-L536) · [Before (L535-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L535-L536)

```diff
-       } = Bh, Rh = Zh ? null !== (xh = await Zh.take(Oh)) && void 0 !== xh ? xh : await Zh.reserveInstead(vh, Oh) : await vh();
-       return (0, kh.w)(Oh), null === (Vh = hh.seatTaken) || void 0 === Vh || Vh.call(hh, Rh), Xh(hh, bh.endpoint, Rh, Bh, !1)
+       } = Qm, cm = Ym ? null !== (am = await Ym.take(nm)) && void 0 !== am ? am : await Ym.reserveInstead(gm, nm) : await gm();
+       return (0, Om.u)(nm), null === (Xm = mm.seatTaken) || void 0 === Xm || Xm.call(mm, cm), um(mm, xm.endpoint, cm, Qm, !1)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L540-L541` → after: `L540-L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413R540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413) · [After (L540-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L540-L541) · [Before (L540-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L540-L541)

```diff
-       const Oh = await (0, nh.j)(bh, Bh, xh, Vh);
-       return (0, kh.w)(Vh.signal), Xh(hh, bh, Oh, Vh, !0)
+       const nm = await (0, Km.f)(xm, Qm, am, Xm);
+       return (0, Om.u)(Xm.signal), um(mm, xm, nm, Xm, !0)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L545` → after: `L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413R545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413) · [After (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L545) · [Before (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L545)

```diff
-       const xh = (0, nh.n)(hh, bh);
+       const am = (0, Km.j)(mm, xm);
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L552` → after: `L552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413R552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413) · [After (L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L552) · [Before (L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L552)

```diff
-       return (null !== (xh = hh.setTimer) && void 0 !== xh ? xh : (hh, bh) => {
+       return (null !== (am = mm.setTimer) && void 0 !== am ? am : (mm, xm) => {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L564` → after: `L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413R564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413) · [After (L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L564) · [Before (L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L564)

```diff
-       vh || (0, Vh.rb)("wasm_socket_asked", performance.now());
+       gm || (0, Xm.db)("wasm_socket_asked", performance.now());
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L579-L581` → after: `L579-L581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413R579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413) · [After (L579-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L579-L581) · [Before (L579-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L579-L581)

```diff
-           if (hh === (vh ? Zh.T.Resumed : Zh.T.Activated)) mh = !0, null === (Bh = Xh) || void 0 === Bh || Bh.resolve();
-           else if (!vh || hh !== Zh.T.ResumeRefused && hh !== Zh.T.Activated)
-             if (hh === Zh.T.Error) {
+           if (mm === (gm ? Ym.N.Resumed : Ym.N.Activated)) tm = !0, null === (Qm = um) || void 0 === Qm || Qm.resolve();
+           else if (!gm || mm !== Ym.N.ResumeRefused && mm !== Ym.N.Activated)
+             if (mm === Ym.N.Error) {
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L583` → after: `L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413R583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413) · [After (L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L583) · [Before (L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L583)

```diff
-               null === (xh = Xh) || void 0 === xh || xh.reject(new Rh.d(`the room refused the join (code ${bh})`, "roomError", bh))
+               null === (am = um) || void 0 === am || am.reject(new cm.d(`the room refused the join (code ${xm})`, "roomError", xm))
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L590` → after: `L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413R590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413) · [After (L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L590) · [Before (L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L590)

```diff
-             null === (kh = Xh) || void 0 === kh || kh.reject(new Rh.t("the core refused the resume: it held no game"))
+             null === (Om = um) || void 0 === Om || Om.reject(new cm.q("the core refused the resume: it held no game"))
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L600` → after: `L600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413R600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413) · [After (L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L600) · [Before (L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L600)

```diff
-       const Lh = vh ? null : new Oh.c((() => {
+       const Tm = gm ? null : new nm.d((() => {
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L602` → after: `L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413R602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413) · [After (L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L602) · [Before (L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L602)

```diff
-         null === (bh = hh.flushNet) || void 0 === bh || bh.call(hh), null === (Bh = Xh) || void 0 === Bh || Bh.reject(new Oh.d(Th ? "socket" : "socket_unopened"))
+         null === (xm = mm.flushNet) || void 0 === xm || xm.call(mm), null === (Qm = um) || void 0 === Qm || Qm.reject(new nm.h(Fm ? "socket" : "socket_unopened"))
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L612-L613` → after: `L612-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413R612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413) · [After (L612-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L612-L613) · [Before (L612-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L612-L613)

```diff
-         if (ph = !0, ih(), vh && (Wh.removeEventListener("close", lh), !mh && !(null !== nh && void 0 !== nh && nh.aborted && (0, kh.i)(nh) instanceof Rh.u))) return void(wh || hh.closeSocket(Yh));
-         mh && hh.leaveRoom(Yh) || hh.sendRaw(Yh, Rh.n) ? fh(xh, (() => {
+         if (rm = !0, km(), gm && (em.removeEventListener("close", Am), !tm && !(null !== Km && void 0 !== Km && Km.aborted && (0, Om.h)(Km) instanceof cm.t))) return void(Jm || mm.closeSocket(om));
+         tm && mm.leaveRoom(om) || mm.sendRaw(om, cm.k) ? Dm(am, (() => {
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L615` → after: `L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413R615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413) · [After (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L615) · [Before (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L615)

```diff
-         }), Rh.h) : hh.closeSocket(Yh)
+         }), cm.e) : mm.closeSocket(om)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L622` → after: `L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413R622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413) · [After (L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L622) · [Before (L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L622)

```diff
-             Bh((0, kh.i)(nh))
+             Qm((0, Om.h)(Km))
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L655` → after: `L655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413R655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413) · [After (L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L655) · [Before (L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L655)

```diff
-         const Vh = th(hh, await (0, nh.j)(hh, bh, Bh, xh), xh);
+         const Xm = Vm(mm, await (0, Km.f)(mm, xm, Qm, am), am);
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L659` → after: `L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413R659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413) · [After (L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L659) · [Before (L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L659)

```diff
-           }), Rh.h);
+           }), cm.e);
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L661` → after: `L661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413R661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413) · [After (L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L661) · [Before (L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L661)

```diff
-             Vh.send(Rh.n)
+             Xm.send(cm.k)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L670-L677` → after: `L670-L677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413R670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413) · [After (L670-L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L670-L677) · [Before (L670-L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L670-L677)

```diff
-     var mh = Bh(10143),
-       wh = Bh(10152),
-       lh = Bh(1736),
-       Ch = Bh(2458),
-       ih = Bh(2329),
-       Yh = Bh(810),
-       Qh = Bh(790),
-       Lh = Bh(1710);
+     var tm = Qm(10254),
+       Jm = Qm(10263),
+       Am = Qm(1567),
+       Zm = Qm(2507),
+       km = Qm(2365),
+       om = Qm(822),
+       Sm = Qm(798),
+       Tm = Qm(1700);
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L693` → after: `L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413R693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413) · [After (L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L693) · [Before (L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L693)

```diff
-             cf: (0, mh.n)(hh, (0, wh.f)((0, mh.l)(hh)))
+             cf: (0, tm.l)(mm, (0, Jm.h)((0, tm.f)(mm)))
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L699` → after: `L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413R699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413) · [After (L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L699) · [Before (L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L699)

```diff
-             const bh = `https://${(0,mh.l)(Oh[hh])}/version`;
+             const xm = `https://${(0,tm.f)(nm[mm])}/version`;
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L703` → after: `L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413R703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413) · [After (L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L703) · [Before (L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L703)

```diff
-               return "ours" === (null === xh || void 0 === xh ? void 0 : xh.answer) ? hh : null
+               return "ours" === (null === am || void 0 === am ? void 0 : am.answer) ? mm : null
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L706-L707` → after: `L706-L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413R706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413) · [After (L706-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L706-L707) · [Before (L706-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L706-L707)

```diff
-             return await this.deps.isOnNow() ? "ours" === (await Bh).answer ? hh : null : "off"
-           }, nh = null !== (xh = null === bh || void 0 === bh ? void 0 : bh.way) && void 0 !== xh ? xh : "own", oh = "headStart" === (null === bh || void 0 === bh ? void 0 : bh.by), Wh = Rh(nh), Th = (async () => {
+             return await this.deps.isOnNow() ? "ours" === (await Qm).answer ? mm : null : "off"
+           }, Km = null !== (am = null === xm || void 0 === xm ? void 0 : xm.way) && void 0 !== am ? am : "own", ym = "headStart" === (null === xm || void 0 === xm ? void 0 : xm.by), em = cm(Km), Fm = (async () => {
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L710` → after: `L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413R710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413) · [After (L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L710) · [Before (L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L710)

```diff
-           })().catch((() => null)), Hh = "preference" === (null === bh || void 0 === bh ? void 0 : bh.by) ? null !== (Vh = await Wh) && void 0 !== Vh ? Vh : await Th : await (th = [Wh, Th], new Promise((hh => {
+           })().catch((() => null)), bm = "preference" === (null === xm || void 0 === xm ? void 0 : xm.by) ? null !== (Xm = await em) && void 0 !== Xm ? Xm : await Fm : await (Vm = [em, Fm], new Promise((mm => {
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L718` → after: `L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413R718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413) · [After (L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L718) · [Before (L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L718)

```diff
-         const fh = ("own" === nh ? Wh : Th).then((hh => Zh.has("own") && null === hh));
+         const Dm = ("own" === Km ? em : Fm).then((mm => Ym.has("own") && null === mm));
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L726` → after: `L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413R726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413) · [After (L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L726) · [Before (L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L726)

```diff
-         return this.deps.enabled && (0, wh.o)((0, mh.l)(hh)) ? this.deps.bucket() : null
+         return this.deps.enabled && (0, Jm.p)((0, tm.f)(mm)) ? this.deps.bucket() : null
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L730-L731` → after: `L730-L731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413R730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413) · [After (L730-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L730-L731) · [Before (L730-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L730-L731)

```diff
-       bucket: () => !0 === (0, Lh.d)(lh.eb) ? Qh.d.reconnect_both_ways_v1 : null,
-       isOnNow: async () => !0 === await (0, Lh.p)(lh.eb, {
+       bucket: () => !0 === (0, Tm.f)(Am.mb) ? Sm.e.reconnect_both_ways_v1 : null,
+       isOnNow: async () => !0 === await (0, Tm.o)(Am.mb, {
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L736` → after: `L736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413R736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413) · [After (L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L736) · [Before (L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L736)

```diff
-         (0, Qh.h)("reconnect_both_ways_v1")
+         (0, Sm.n)("reconnect_both_ways_v1")
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L738-L740` → after: `L738-L740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413R738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-626e0b16128975164c9cad266e2c422cedc1a4221b732ea14f18eb62f344a413) · [After (L738-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L738-L740) · [Before (L738-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientJoin.js#L738-L740)

```diff
-       probe: mh.m,
-       report: Ch.U,
-       sleep: ih.e,
+       probe: tm.h,
+       report: Zm.P,
+       sleep: km.d,
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/wasmClientLoad.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/wasmClientLoad.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4f1116cd5f0742f13efcb1456cda8d6f59897d1e296e99d1629e3bc53e87999c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4f1116cd5f0742f13efcb1456cda8d6f59897d1e296e99d1629e3bc53e87999cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4f1116cd5f0742f13efcb1456cda8d6f59897d1e296e99d1629e3bc53e87999c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientLoad.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientLoad.js#L4)

```diff
-   14125: (hh, bh, Bh) => {
+   14101: (mm, xm, Qm) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L9` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4f1116cd5f0742f13efcb1456cda8d6f59897d1e296e99d1629e3bc53e87999cR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4f1116cd5f0742f13efcb1456cda8d6f59897d1e296e99d1629e3bc53e87999c) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientLoad.js#L9) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientLoad.js#L9)

```diff
-       if (!bh.ok) throw new Error(`Fetching ${hh} failed: HTTP ${bh.status}`);
+       if (!xm.ok) throw new Error(`Fetching ${mm} failed: HTTP ${xm.status}`);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L14` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4f1116cd5f0742f13efcb1456cda8d6f59897d1e296e99d1629e3bc53e87999cR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4f1116cd5f0742f13efcb1456cda8d6f59897d1e296e99d1629e3bc53e87999c) · [After (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientLoad.js#L14) · [Before (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientLoad.js#L14)

```diff
-       c: () => xh
+       b: () => am
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L20` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4f1116cd5f0742f13efcb1456cda8d6f59897d1e296e99d1629e3bc53e87999cR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4f1116cd5f0742f13efcb1456cda8d6f59897d1e296e99d1629e3bc53e87999c) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientLoad.js#L20) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientLoad.js#L20)

```diff
-       probeWebgl2AheadOfJoin: () => th.$,
+       probeWebgl2AheadOfJoin: () => Vm.T,
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L24-L38` → after: `L24-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4f1116cd5f0742f13efcb1456cda8d6f59897d1e296e99d1629e3bc53e87999cR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4f1116cd5f0742f13efcb1456cda8d6f59897d1e296e99d1629e3bc53e87999c) · [After (L24-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientLoad.js#L24-L38) · [Before (L24-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientLoad.js#L24-L38)

```diff
-     var xh = Bh(4033),
-       Vh = Bh(44525),
-       kh = Bh(1445),
-       Oh = Bh(44504),
-       vh = Bh(44481),
-       Zh = Bh(1600),
-       Rh = Bh(42209),
-       nh = (Bh(42348), Bh(44495)),
-       oh = Bh(42730),
-       Wh = Bh(14125),
-       Th = Bh(3171),
-       Hh = Bh(3062),
-       th = Bh(42200),
-       fh = Bh(44519),
-       Xh = Bh(42176);
+     var am = Qm(4168),
+       Xm = Qm(44513),
+       Om = Qm(1448),
+       nm = Qm(44496),
+       gm = Qm(44475),
+       Ym = Qm(1595),
+       cm = Qm(42137),
+       Km = (Qm(42279), Qm(44492)),
+       ym = Qm(42633),
+       em = Qm(14101),
+       Fm = Qm(3265),
+       bm = Qm(3148),
+       Vm = Qm(42129),
+       Dm = Qm(44511),
+       um = Qm(42099);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L49` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4f1116cd5f0742f13efcb1456cda8d6f59897d1e296e99d1629e3bc53e87999cR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4f1116cd5f0742f13efcb1456cda8d6f59897d1e296e99d1629e3bc53e87999c) · [After (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientLoad.js#L49) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientLoad.js#L49)

```diff
-         const hh = await (0, th.Z)();
+         const mm = await (0, Vm.Q)();
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L51-L52` → after: `L51-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4f1116cd5f0742f13efcb1456cda8d6f59897d1e296e99d1629e3bc53e87999cR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4f1116cd5f0742f13efcb1456cda8d6f59897d1e296e99d1629e3bc53e87999c) · [After (L51-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientLoad.js#L51-L52) · [Before (L51-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientLoad.js#L51-L52)

```diff
-         if ((0, Rh.y)(hh)) return (0, th.bb)("none"), void Qh("none");
-         (0, th.bb)(hh.backend);
+         if ((0, cm.y)(mm)) return (0, Vm.W)("none"), void Sm("none");
+         (0, Vm.W)(mm.backend);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L55-L56` → after: `L55-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4f1116cd5f0742f13efcb1456cda8d6f59897d1e296e99d1629e3bc53e87999cR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4f1116cd5f0742f13efcb1456cda8d6f59897d1e296e99d1629e3bc53e87999c) · [After (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientLoad.js#L55-L56) · [Before (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientLoad.js#L55-L56)

```diff
-         const Bh = "unloaded" === (0, xh.s)();
-         if (Bh && (0, th.n)(), !await (0, fh.d)(bh)) return void console.warn(`${Kh} the join's early wasm load failed: the boot loads the client itself`);
+         const Qm = "unloaded" === (0, am.y)();
+         if (Qm && (0, Vm.r)(), !await (0, Dm.c)(xm)) return void console.warn(`${Pm} the join's early wasm load failed: the boot loads the client itself`);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L58` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4f1116cd5f0742f13efcb1456cda8d6f59897d1e296e99d1629e3bc53e87999cR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4f1116cd5f0742f13efcb1456cda8d6f59897d1e296e99d1629e3bc53e87999c) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientLoad.js#L58) · [Before (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientLoad.js#L58)

```diff
-         const kh = (0, Vh.n)(bh.name);
+         const Om = (0, Xm.m)(xm.name);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L64` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4f1116cd5f0742f13efcb1456cda8d6f59897d1e296e99d1629e3bc53e87999cR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4f1116cd5f0742f13efcb1456cda8d6f59897d1e296e99d1629e3bc53e87999c) · [After (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientLoad.js#L64) · [Before (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientLoad.js#L64)

```diff
-         }) : console.warn(`${Kh} the join's wasm load left no record of how it compiled ${bh.name}`)
+         }) : console.warn(`${Pm} the join's wasm load left no record of how it compiled ${xm.name}`)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L66` → after: `L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4f1116cd5f0742f13efcb1456cda8d6f59897d1e296e99d1629e3bc53e87999cR66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4f1116cd5f0742f13efcb1456cda8d6f59897d1e296e99d1629e3bc53e87999c) · [After (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientLoad.js#L66) · [Before (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientLoad.js#L66)

```diff
-         console.warn(`${Kh} the join's early wasm load did not start: the boot loads the client itself`, hh)
+         console.warn(`${Pm} the join's early wasm load did not start: the boot loads the client itself`, mm)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L88` → after: `L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4f1116cd5f0742f13efcb1456cda8d6f59897d1e296e99d1629e3bc53e87999cR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4f1116cd5f0742f13efcb1456cda8d6f59897d1e296e99d1629e3bc53e87999c) · [After (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientLoad.js#L88) · [Before (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientLoad.js#L88)

```diff
-         const xh = null !== (bh = hh.joinStarted) && void 0 !== bh ? bh : () => !1;
+         const am = null !== (xm = mm.joinStarted) && void 0 !== xm ? xm : () => !1;
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L90` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4f1116cd5f0742f13efcb1456cda8d6f59897d1e296e99d1629e3bc53e87999cR90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4f1116cd5f0742f13efcb1456cda8d6f59897d1e296e99d1629e3bc53e87999c) · [After (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientLoad.js#L90) · [Before (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientLoad.js#L90)

```diff
-         if ((0, kh.b)()) {
+         if ((0, Om.d)()) {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L103` → after: `L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4f1116cd5f0742f13efcb1456cda8d6f59897d1e296e99d1629e3bc53e87999cR103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4f1116cd5f0742f13efcb1456cda8d6f59897d1e296e99d1629e3bc53e87999c) · [After (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientLoad.js#L103) · [Before (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientLoad.js#L103)

```diff
-             ahead: (0, Vh.j)(),
+             ahead: (0, Xm.k)(),
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L114-L117` → after: `L114-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4f1116cd5f0742f13efcb1456cda8d6f59897d1e296e99d1629e3bc53e87999cR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4f1116cd5f0742f13efcb1456cda8d6f59897d1e296e99d1629e3bc53e87999c) · [After (L114-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientLoad.js#L114-L117) · [Before (L114-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientLoad.js#L114-L117)

```diff
-         if ((0, Th.j)()) return "ios_low_memory";
-         const kh = !(0, th.f)(),
-           Oh = await (0, th.k)();
-         return null === Oh ? "no_build" : hh() ? "join_first" : "unloaded" !== (0, xh.s)() ? "load_started" : (ih = {
+         if ((0, Fm.i)()) return "ios_low_memory";
+         const Om = !(0, Vm.k)(),
+           nm = await (0, Vm.n)();
+         return null === nm ? "no_build" : mm() ? "join_first" : "unloaded" !== (0, am.y)() ? "load_started" : (km = {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L120-L121` → after: `L120-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4f1116cd5f0742f13efcb1456cda8d6f59897d1e296e99d1629e3bc53e87999cR120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4f1116cd5f0742f13efcb1456cda8d6f59897d1e296e99d1629e3bc53e87999c) · [After (L120-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientLoad.js#L120-L121) · [Before (L120-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientLoad.js#L120-L121)

```diff
-         }, await (0, Vh.e)([Oh, vh.f], bh, Bh), Oh.name)
-       })().catch((hh => (console.warn(`${Kh} the compile ahead of the join did not start: the join loads the client itself`, hh), "failed"))), wh
+         }, await (0, Xm.e)([nm, gm.g], xm, Qm), nm.name)
+       })().catch((mm => (console.warn(`${Pm} the compile ahead of the join did not start: the join loads the client itself`, mm), "failed"))), Jm
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L135-L136` → after: `L135-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4f1116cd5f0742f13efcb1456cda8d6f59897d1e296e99d1629e3bc53e87999cR135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4f1116cd5f0742f13efcb1456cda8d6f59897d1e296e99d1629e3bc53e87999c) · [After (L135-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientLoad.js#L135-L136) · [Before (L135-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientLoad.js#L135-L136)

```diff
-             const hh = await fetch((0, Hh.g)("static/js/vzkonn.wasmJoinFiles.json"), {
-               ...Hh.d,
+             const mm = await fetch((0, bm.d)("static/js/f61kqq.wasmJoinFiles.json"), {
+               ...bm.b,
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L139-L140` → after: `L139-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4f1116cd5f0742f13efcb1456cda8d6f59897d1e296e99d1629e3bc53e87999cR139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4f1116cd5f0742f13efcb1456cda8d6f59897d1e296e99d1629e3bc53e87999c) · [After (L139-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientLoad.js#L139-L140) · [Before (L139-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientLoad.js#L139-L140)

```diff
-             if (hh.ok && /\bno-store\b/.test(null !== (Bh = hh.headers.get("Cache-Control")) && void 0 !== Bh ? Bh : "")) return "no_store";
-             bh = await (0, Hh.j)(hh)
+             if (mm.ok && /\bno-store\b/.test(null !== (Qm = mm.headers.get("Cache-Control")) && void 0 !== Qm ? Qm : "")) return "no_store";
+             xm = await (0, bm.h)(mm)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L142` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4f1116cd5f0742f13efcb1456cda8d6f59897d1e296e99d1629e3bc53e87999cR142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4f1116cd5f0742f13efcb1456cda8d6f59897d1e296e99d1629e3bc53e87999c) · [After (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientLoad.js#L142) · [Before (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientLoad.js#L142)

```diff
-             return console.warn(`${Kh} the join's chunk list did not load: the join downloads its chunks itself`, Vh), hh() ? "join_first" : "list_failed"
+             return console.warn(`${Pm} the join's chunk list did not load: the join downloads its chunks itself`, Xm), mm() ? "join_first" : "list_failed"
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L147-L149` → after: `L147-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4f1116cd5f0742f13efcb1456cda8d6f59897d1e296e99d1629e3bc53e87999cR147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4f1116cd5f0742f13efcb1456cda8d6f59897d1e296e99d1629e3bc53e87999c) · [After (L147-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientLoad.js#L147-L149) · [Before (L147-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientLoad.js#L147-L149)

```diff
-             const hh = (0, Hh.g)(kh);
-             xh ? Ih(hh) : (0, Wh.c)(hh).catch((bh => {
-               console.warn(`${Kh} prefetching ${hh} failed`, bh)
+             const mm = (0, bm.d)(Om);
+             am ? sm(mm) : (0, em.b)(mm).catch((xm => {
+               console.warn(`${Pm} prefetching ${mm} failed`, xm)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L155-L157` → after: `L155-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4f1116cd5f0742f13efcb1456cda8d6f59897d1e296e99d1629e3bc53e87999cR155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4f1116cd5f0742f13efcb1456cda8d6f59897d1e296e99d1629e3bc53e87999c) · [After (L155-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientLoad.js#L155-L157) · [Before (L155-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientLoad.js#L155-L157)

```diff
-         const xh = [(0, Wh.c)((0, Xh.d)())];
-         (0, Xh.c)(bh) && xh.push((0, Wh.c)((0, Xh.f)()));
-         "undefined" !== typeof WebAssembly && ((0, nh.d)(), xh.push((0, Oh.i)(vh.c)));
+         const am = [(0, em.b)((0, um.h)())];
+         (0, um.d)(xm) && am.push((0, em.b)((0, um.i)()));
+         "undefined" !== typeof WebAssembly && ((0, Km.g)(), am.push((0, nm.h)(gm.c)));
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L159` → after: `L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4f1116cd5f0742f13efcb1456cda8d6f59897d1e296e99d1629e3bc53e87999cR159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4f1116cd5f0742f13efcb1456cda8d6f59897d1e296e99d1629e3bc53e87999c) · [After (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientLoad.js#L159) · [Before (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientLoad.js#L159)

```diff
-       }(hh, bh).catch((hh => (console.warn(`${Kh} the prefetch failed: the join downloads the client itself`, hh), "failed"))), mh
+       }(mm, xm).catch((mm => (console.warn(`${Pm} the prefetch failed: the join downloads the client itself`, mm), "failed"))), tm
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L167` → after: `L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4f1116cd5f0742f13efcb1456cda8d6f59897d1e296e99d1629e3bc53e87999cR167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4f1116cd5f0742f13efcb1456cda8d6f59897d1e296e99d1629e3bc53e87999c) · [After (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientLoad.js#L167) · [Before (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientLoad.js#L167)

```diff
-   42730: (hh, bh, Bh) => {
+   42633: (mm, xm, Qm) => {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L171` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4f1116cd5f0742f13efcb1456cda8d6f59897d1e296e99d1629e3bc53e87999cR171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4f1116cd5f0742f13efcb1456cda8d6f59897d1e296e99d1629e3bc53e87999c) · [After (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientLoad.js#L171) · [Before (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientLoad.js#L171)

```diff
-     var xh = Bh(1600);
+     var am = Qm(1595);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js` (180 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f0b5e6d38580617dae520d8c692bd936eadd02c0b8f4685f33c10e5168134e47)

#### 1. `bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f0b5e6d38580617dae520d8c692bd936eadd02c0b8f4685f33c10e5168134e47R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f0b5e6d38580617dae520d8c692bd936eadd02c0b8f4685f33c10e5168134e47) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js#L2)

```diff
- export const ids = [85, 361];
+ export const ids = [85, 363];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f0b5e6d38580617dae520d8c692bd936eadd02c0b8f4685f33c10e5168134e47R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f0b5e6d38580617dae520d8c692bd936eadd02c0b8f4685f33c10e5168134e47) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js#L4)

```diff
-   55222: (hh, bh, Bh) => {
+   55053: (mm, xm, Qm) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f0b5e6d38580617dae520d8c692bd936eadd02c0b8f4685f33c10e5168134e47R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f0b5e6d38580617dae520d8c692bd936eadd02c0b8f4685f33c10e5168134e47) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js#L6-L7)

```diff
-       e: () => kh,
-       h: () => Oh
+       d: () => Om,
+       g: () => nm
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L9` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f0b5e6d38580617dae520d8c692bd936eadd02c0b8f4685f33c10e5168134e47R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f0b5e6d38580617dae520d8c692bd936eadd02c0b8f4685f33c10e5168134e47) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js#L9) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js#L9)

```diff
-     var xh = Bh(4609);
+     var am = Qm(4797);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L41` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f0b5e6d38580617dae520d8c692bd936eadd02c0b8f4685f33c10e5168134e47R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f0b5e6d38580617dae520d8c692bd936eadd02c0b8f4685f33c10e5168134e47) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js#L41) · [Before (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js#L41)

```diff
-           case xh.b.OneOne:
+           case am.d.OneOne:
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f0b5e6d38580617dae520d8c692bd936eadd02c0b8f4685f33c10e5168134e47R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f0b5e6d38580617dae520d8c692bd936eadd02c0b8f4685f33c10e5168134e47) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js#L43)

```diff
-           case xh.b.Multiply:
+           case am.d.Multiply:
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L61` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f0b5e6d38580617dae520d8c692bd936eadd02c0b8f4685f33c10e5168134e47R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f0b5e6d38580617dae520d8c692bd936eadd02c0b8f4685f33c10e5168134e47) · [After (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js#L61) · [Before (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js#L61)

```diff
-   39837: (hh, bh, Bh) => {
+   39816: (mm, xm, Qm) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L64-L65` → after: `L64-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f0b5e6d38580617dae520d8c692bd936eadd02c0b8f4685f33c10e5168134e47R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f0b5e6d38580617dae520d8c692bd936eadd02c0b8f4685f33c10e5168134e47) · [After (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js#L64-L65) · [Before (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js#L64-L65)

```diff
-       g: () => Zh,
-       h: () => vh
+       i: () => Ym,
+       l: () => gm
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L67` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f0b5e6d38580617dae520d8c692bd936eadd02c0b8f4685f33c10e5168134e47R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f0b5e6d38580617dae520d8c692bd936eadd02c0b8f4685f33c10e5168134e47) · [After (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js#L67) · [Before (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js#L67)

```diff
-     var xh = Bh(119);
+     var am = Qm(123);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L75` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f0b5e6d38580617dae520d8c692bd936eadd02c0b8f4685f33c10e5168134e47R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f0b5e6d38580617dae520d8c692bd936eadd02c0b8f4685f33c10e5168134e47) · [After (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js#L75) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js#L75)

```diff
-       return null !== (bh = (0, xh.c)(kh, hh)) && void 0 !== bh ? bh : null
+       return null !== (xm = (0, am.b)(Om, mm)) && void 0 !== xm ? xm : null
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L80` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f0b5e6d38580617dae520d8c692bd936eadd02c0b8f4685f33c10e5168134e47R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f0b5e6d38580617dae520d8c692bd936eadd02c0b8f4685f33c10e5168134e47) · [After (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js#L80) · [Before (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js#L80)

```diff
-       return null !== (bh = (0, xh.c)(Oh, hh)) && void 0 !== bh ? bh : null
+       return null !== (xm = (0, am.b)(nm, mm)) && void 0 !== xm ? xm : null
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L88` → after: `L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f0b5e6d38580617dae520d8c692bd936eadd02c0b8f4685f33c10e5168134e47R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f0b5e6d38580617dae520d8c692bd936eadd02c0b8f4685f33c10e5168134e47) · [After (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js#L88) · [Before (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js#L88)

```diff
-   42648: (hh, bh, Bh) => {
+   42552: (mm, xm, Qm) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L90-L91` → after: `L90-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f0b5e6d38580617dae520d8c692bd936eadd02c0b8f4685f33c10e5168134e47R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f0b5e6d38580617dae520d8c692bd936eadd02c0b8f4685f33c10e5168134e47) · [After (L90-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js#L90-L91) · [Before (L90-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js#L90-L91)

```diff
-       c: () => Vh,
-       e: () => kh
+       e: () => Xm,
+       h: () => Om
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L101` → after: `L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f0b5e6d38580617dae520d8c692bd936eadd02c0b8f4685f33c10e5168134e47R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f0b5e6d38580617dae520d8c692bd936eadd02c0b8f4685f33c10e5168134e47) · [After (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js#L101) · [Before (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js#L101)

```diff
-       return null !== (bh = xh.get(hh)) && void 0 !== bh ? bh : null
+       return null !== (xm = am.get(mm)) && void 0 !== xm ? xm : null
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L104` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f0b5e6d38580617dae520d8c692bd936eadd02c0b8f4685f33c10e5168134e47R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f0b5e6d38580617dae520d8c692bd936eadd02c0b8f4685f33c10e5168134e47) · [After (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js#L104) · [Before (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js#L104)

```diff
-   42033: (hh, bh, Bh) => {
+   41964: (mm, xm, Qm) => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L106-L108` → after: `L106-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f0b5e6d38580617dae520d8c692bd936eadd02c0b8f4685f33c10e5168134e47R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f0b5e6d38580617dae520d8c692bd936eadd02c0b8f4685f33c10e5168134e47) · [After (L106-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js#L106-L108) · [Before (L106-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js#L106-L108)

```diff
-       d: () => xh,
-       e: () => Vh,
-       g: () => Oh
+       c: () => am,
+       g: () => Xm,
+       i: () => nm
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L115` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f0b5e6d38580617dae520d8c692bd936eadd02c0b8f4685f33c10e5168134e47R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f0b5e6d38580617dae520d8c692bd936eadd02c0b8f4685f33c10e5168134e47) · [After (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js#L115) · [Before (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js#L115)

```diff
-       let [Vh, Oh] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [hh, bh], vh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : xh, Zh = Math.min(Number.isFinite(Bh) && Bh > 0 ? Bh : 1, kh);
+       let [Xm, nm] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [mm, xm], gm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : am, Ym = Math.min(Number.isFinite(Qm) && Qm > 0 ? Qm : 1, Om);
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L120` → after: `L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f0b5e6d38580617dae520d8c692bd936eadd02c0b8f4685f33c10e5168134e47R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f0b5e6d38580617dae520d8c692bd936eadd02c0b8f4685f33c10e5168134e47) · [After (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js#L120) · [Before (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js#L120)

```diff
-   55206: (hh, bh, Bh) => {
+   55031: (mm, xm, Qm) => {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L127` → after: `L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f0b5e6d38580617dae520d8c692bd936eadd02c0b8f4685f33c10e5168134e47R127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f0b5e6d38580617dae520d8c692bd936eadd02c0b8f4685f33c10e5168134e47) · [After (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js#L127) · [Before (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js#L127)

```diff
-     var xh = Bh(423);
+     var am = Qm(451);
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L137` → after: `L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f0b5e6d38580617dae520d8c692bd936eadd02c0b8f4685f33c10e5168134e47R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f0b5e6d38580617dae520d8c692bd936eadd02c0b8f4685f33c10e5168134e47) · [After (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js#L137) · [Before (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js#L137)

```diff
-         bh.wasm = null !== (Bh = null === hh || void 0 === hh ? void 0 : hh.nT()) && void 0 !== Bh ? Bh : bh.wasm
+         xm.wasm = null !== (Qm = null === mm || void 0 === mm ? void 0 : mm.Ye()) && void 0 !== Qm ? Qm : xm.wasm
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L146` → after: `L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f0b5e6d38580617dae520d8c692bd936eadd02c0b8f4685f33c10e5168134e47R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f0b5e6d38580617dae520d8c692bd936eadd02c0b8f4685f33c10e5168134e47) · [After (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js#L146) · [Before (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js#L146)

```diff
-         } = await Bh.e(332).then((() => Bh(43112)));
+         } = await Qm.e(334).then((() => Qm(43068)));
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L176` → after: `L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f0b5e6d38580617dae520d8c692bd936eadd02c0b8f4685f33c10e5168134e47R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f0b5e6d38580617dae520d8c692bd936eadd02c0b8f4685f33c10e5168134e47) · [After (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js#L176) · [Before (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js#L176)

```diff
-       Promise.all([Bh.e(106), Bh.e(308), Bh.e(152), Bh.e(172)]).then((() => Bh(42302))).then((Bh => {
+       Promise.all([Qm.e(107), Qm.e(310), Qm.e(153), Qm.e(173)]).then((() => Qm(42237))).then((Qm => {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L182` → after: `L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f0b5e6d38580617dae520d8c692bd936eadd02c0b8f4685f33c10e5168134e47R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f0b5e6d38580617dae520d8c692bd936eadd02c0b8f4685f33c10e5168134e47) · [After (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js#L182) · [Before (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js#L182)

```diff
-         console.warn(`${Vh} ${hh} didn't load, and the report couldn't be sent`, xh.error, bh)
+         console.warn(`${Xm} ${mm} didn't load, and the report couldn't be sent`, am.error, xm)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L186` → after: `L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f0b5e6d38580617dae520d8c692bd936eadd02c0b8f4685f33c10e5168134e47R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f0b5e6d38580617dae520d8c692bd936eadd02c0b8f4685f33c10e5168134e47) · [After (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js#L186) · [Before (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js#L186)

```diff
-   55200: (hh, bh, Bh) => {
+   55024: (mm, xm, Qm) => {
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L193-L194` → after: `L193-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f0b5e6d38580617dae520d8c692bd936eadd02c0b8f4685f33c10e5168134e47R193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f0b5e6d38580617dae520d8c692bd936eadd02c0b8f4685f33c10e5168134e47) · [After (L193-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js#L193-L194) · [Before (L193-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js#L193-L194)

```diff
-     var xh = Bh(4039),
-       Vh = Bh(55206);
+     var am = Qm(4176),
+       Xm = Qm(55031);
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L213` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f0b5e6d38580617dae520d8c692bd936eadd02c0b8f4685f33c10e5168134e47R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f0b5e6d38580617dae520d8c692bd936eadd02c0b8f4685f33c10e5168134e47) · [After (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js#L213) · [Before (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js#L213)

```diff
-           if (hh.I6(this.setBytes)) return void this.resolveSet(this.setBytes);
+           if (mm.zW(this.setBytes)) return void this.resolveSet(this.setBytes);
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L220` → after: `L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f0b5e6d38580617dae520d8c692bd936eadd02c0b8f4685f33c10e5168134e47R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f0b5e6d38580617dae520d8c692bd936eadd02c0b8f4685f33c10e5168134e47) · [After (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js#L220) · [Before (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js#L220)

```diff
-             const xh = hh.I6(Bh);
+             const am = mm.zW(Qm);
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L239` → after: `L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f0b5e6d38580617dae520d8c692bd936eadd02c0b8f4685f33c10e5168134e47R239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f0b5e6d38580617dae520d8c692bd936eadd02c0b8f4685f33c10e5168134e47) · [After (L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js#L239) · [Before (L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js#L239)

```diff
-         fetch: async () => (0, Vh.gunzipped)(await (0, xh.I)(Rh(), {
+         fetch: async () => (0, Xm.gunzipped)(await (0, am.C)(cm(), {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L252` → after: `L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f0b5e6d38580617dae520d8c692bd936eadd02c0b8f4685f33c10e5168134e47R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f0b5e6d38580617dae520d8c692bd936eadd02c0b8f4685f33c10e5168134e47) · [After (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js#L252) · [Before (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/wasmClientPreviews.js#L252)

```diff
-       return Bh(55209)
+       return Qm(55040)
```
