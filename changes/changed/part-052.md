# Changed — Bundle Modifications Report (Part 052 / 098)

- **Updated at**: `2026-12-15T01:45 JST`
- **Part**: `52 / 98` (**412** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 051](part-051.md) · [Part 053 →](part-053.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (bvbs3a.145410a6 → wzxp2c.0107583b · continued)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (464 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06)

#### 282. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5235` → after: `L5175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5175) · [Before (L5235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5235)

```diff
-         this.api = xx, this.map = Ex, this.canvas = document.createElement("canvas"), this.context = this.canvas.getContext("2d"), this.image = this.context.createImageData(mr, mr), this.columns = void 0, this.lowestLayer = void 0, this.layers = void 0, this.plots = void 0, this. … [truncated]
+         this.api = pp, this.map = op, this.canvas = document.createElement("canvas"), this.context = this.canvas.getContext("2d"), this.image = this.context.createImageData(hT, hT), this.columns = void 0, this.lowestLayer = void 0, this.layers = void 0, this.plots = void 0, this. … [truncated]
```

#### 283. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5258-L5259` → after: `L5198-L5199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5198-L5199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5198-L5199) · [Before (L5258-L5259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5258-L5259)

```diff
-           lK: vx,
-           yK: Bx
+           MZ: zp,
+           nZ: Op
```

#### 284. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5267` → after: `L5207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5207) · [Before (L5267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5267)

```diff
-         }))), this.heights = new Int32Array(rx * rx).fill(Mr.c), this.versions = new Float64Array(this.columns * this.columns * this.layers).fill(NaN), this.current = new Float64Array(this.layers), this.stale = new Uint8Array(this.columns * this.columns), this.painted = new Uint8 … [truncated]
+         }))), this.heights = new Int32Array(Tp * Tp).fill(xT.e), this.versions = new Float64Array(this.columns * this.columns * this.layers).fill(NaN), this.current = new Float64Array(this.layers), this.stale = new Uint8Array(this.columns * this.columns), this.painted = new Uint8 … [truncated]
```

#### 285. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5297` → after: `L5237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5237) · [Before (L5297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5297)

```diff
-         null !== this.timer && clearTimeout(this.timer), null === (xx = this.cancelIdle) || void 0 === xx || xx.call(this), this.host = null, this.hP = !0, null === (Ex = this.baked) || void 0 === Ex || Ex.close(), this.baked = null
+         null !== this.timer && clearTimeout(this.timer), null === (pp = this.cancelIdle) || void 0 === pp || pp.call(this), this.host = null, this.Eb = !0, null === (op = this.baked) || void 0 === op || op.close(), this.baked = null
```

#### 286. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5302` → after: `L5242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5242) · [Before (L5302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5302)

```diff
-           if (!xx.ok) throw new Error(`HTTP ${xx.status}`);
+           if (!pp.ok) throw new Error(`HTTP ${pp.status}`);
```

#### 287. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5306` → after: `L5246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5246) · [Before (L5306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5306)

```diff
-           if (this.hP) return void Ex.close();
+           if (this.Eb) return void op.close();
```

#### 288. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5314` → after: `L5254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5254) · [Before (L5314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5314)

```diff
-           this.timer = null, this.cancelIdle = (0, er.e)(this.pass, {
+           this.timer = null, this.cancelIdle = (0, ET.d)(this.pass, {
```

#### 289. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5326` → after: `L5266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5266) · [Before (L5326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5326)

```diff
-           const Ex = null !== (vx = this.api.getChunkVersion(Hx, this.lowestLayer + Bx, Kx)) && void 0 !== vx ? vx : 0;
+           const op = null !== (zp = this.api.getChunkVersion(gp, this.lowestLayer + Op, Zp)) && void 0 !== zp ? zp : 0;
```

#### 290. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5345` → after: `L5285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5285) · [Before (L5345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5345)

```diff
-             cx = 0 === this.ids[vx] ? Mr.c : this.tops[vx];
+             Bp = 0 === this.ids[zp] ? xT.e : this.tops[zp];
```

#### 291. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5354-L5355` → after: `L5294-L5295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5294-L5295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5294-L5295) · [Before (L5354-L5355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5354-L5355)

```diff
-           lK: ox,
-           yK: fx
+           MZ: Dp,
+           nZ: ap
```

#### 292. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5361` → after: `L5301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5301) · [Before (L5361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5361)

```diff
-           this.heights[Hx] = 0 === this.edgeIds[Tx] ? Mr.c : this.edgeTops[Tx]
+           this.heights[gp] = 0 === this.edgeIds[Ip] ? xT.e : this.edgeTops[Ip]
```

#### 293. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5368-L5369` → after: `L5308-L5309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5308-L5309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5308-L5309) · [Before (L5368-L5369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5368-L5369)

```diff
-           lK: Bx,
-           yK: ox
+           MZ: Op,
+           nZ: Dp
```

#### 294. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5409` → after: `L5349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5349) · [Before (L5409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5409)

```diff
-         this.onTerrainHost = xx, this.terrainHost = null, this.xh = null, this.worldResize = null, this.worldPx = {
+         this.onTerrainHost = pp, this.terrainHost = null, this.Xl = null, this.worldResize = null, this.worldPx = {
```

#### 295. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5418` → after: `L5358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5358) · [Before (L5418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5418)

```diff
-           this.xh = xx, this.written = {
+           this.Xl = pp, this.written = {
```

#### 296. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5429` → after: `L5369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5369) · [Before (L5429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5429)

```diff
-           this.arrowTrack = xx, this.arrow = null !== (Ex = null === xx || void 0 === xx ? void 0 : xx.querySelector(".GreenvilleNavArrow")) && void 0 !== Ex ? Ex : null, this.written = {
+           this.arrowTrack = pp, this.arrow = null !== (op = null === pp || void 0 === pp ? void 0 : pp.querySelector(".GreenvilleNavArrow")) && void 0 !== op ? op : null, this.written = {
```

#### 297. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5441` → after: `L5381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5381) · [Before (L5441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5441)

```diff
-           xh: ox,
+           Xl: Dp,
```

#### 298. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5455` → after: `L5395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5395) · [Before (L5455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5455)

```diff
-         jx && (this.written.left = Kx, this.written.top = rx, ox.style.transform = `translate(${100*Kx}%, ${100*rx}%) scale(${vx})`, this.writeGoal(Kx, rx, vx)), Yx && (this.written.u = xx, this.written.v = Ex, fx.style.transform = `translate(${100*xx}%, ${100*Ex}%)`), (hx || px  … [truncated]
+         Cp && (this.written.left = Zp, this.written.top = Tp, Dp.style.transform = `translate(${100*Zp}%, ${100*Tp}%) scale(${zp})`, this.writeGoal(Zp, Tp, zp)), ip && (this.written.u = pp, this.written.v = op, ap.style.transform = `translate(${100*pp}%, ${100*op}%)`), (bp || lp  … [truncated]
```

#### 299. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5466` → after: `L5406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5406) · [Before (L5466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5466)

```diff
-         rx.style.transform = `translate(${100*(.5+vx*ox)}%, ${100*(.5+Bx*ox)}%)`
+         Tp.style.transform = `translate(${100*(.5+zp*Dp)}%, ${100*(.5+Op*Dp)}%)`
```

#### 300. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5481` → after: `L5421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5421) · [Before (L5481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5481)

```diff
-         }, this.inSewers = !1, this.plots = void 0, this.markers = [], this.terrain = null, this.minimap = void 0, this.homeGate = null, this.fullMap = void 0, this.fullMapOpen = !1, this.fullMapZoom = kr.h, this.zoom = 0, this.lastFrameMs = NaN, this.reducedMotion = null, this.l … [truncated]
+         }, this.inSewers = !1, this.plots = void 0, this.markers = [], this.terrain = null, this.minimap = void 0, this.homeGate = null, this.fullMap = void 0, this.fullMapOpen = !1, this.fullMapZoom = YT.g, this.zoom = 0, this.lastFrameMs = NaN, this.reducedMotion = null, this.l … [truncated]
```

#### 301. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5496-L5497` → after: `L5436-L5437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5436-L5437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5436-L5437) · [Before (L5496-L5497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5496-L5497)

```diff
-               chunkX: Hx[0] - rx / dK.f.lp,
-               chunkZ: Hx[2] - rx / dK.f.lp,
+               chunkX: gp[0] - Tp / vZ.e.dl,
+               chunkZ: gp[2] - Tp / vZ.e.dl,
```

#### 302. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5553` → after: `L5493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5493) · [Before (L5553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5553)

```diff
-           rx = this.map.area.origin / dK.f.lp;
+           Tp = this.map.area.origin / vZ.e.dl;
```

#### 303. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5571` → after: `L5511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5511) · [Before (L5571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5571)

```diff
-             face: null === xx[1] ? "npc" : `npc_${xx[1]}`,
+             face: null === pp[1] ? "npc" : `npc_${pp[1]}`,
```

#### 304. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5578` → after: `L5518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5518) · [Before (L5578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5578)

```diff
-         xx !== this.fullMapOpen && (this.fullMapOpen = xx, this.fullMapZoom = kr.h, this.placeTerrain())
+         pp !== this.fullMapOpen && (this.fullMapOpen = pp, this.fullMapZoom = YT.g, this.placeTerrain())
```

#### 305. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5631` → after: `L5571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5571) · [Before (L5631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5631)

```diff
-         return (xx - this.map.area.origin) / dK.f.lp
+         return (pp - this.map.area.origin) / vZ.e.dl
```

#### 306. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5634-L5635` → after: `L5574-L5575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5574-L5575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5574-L5575) · [Before (L5634-L5635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5634-L5635)

```diff
-     const Ev = AK / dK.f.lp,
-       Hv = `matrix(-1 0 0 1 ${Ev} 0)`,
+     const Tz = sZ / vZ.e.dl,
+       zz = `matrix(-1 0 0 1 ${Tz} 0)`,
```

#### 307. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5734` → after: `L5674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5674) · [Before (L5734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5734)

```diff
-       (0, dx.j)(Nr, null), (0, dx.j)(zr, null);
+       (0, rp.h)(pz, null), (0, rp.h)(NT, null);
```

#### 308. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5748` → after: `L5688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5688) · [Before (L5748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5748)

```diff
-         style: Hx ? Pv : void 0,
+         style: gp ? iz : void 0,
```

#### 309. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5756` → after: `L5696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5696) · [Before (L5756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5756)

```diff
-               viewBox: `0 0 ${Ev} ${Ev}`,
+               viewBox: `0 0 ${Tz} ${Tz}`,
```

#### 310. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5793` → after: `L5733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5733) · [Before (L5793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5793)

```diff
-                 viewBox: `0 0 ${Ev} ${Ev}`,
+                 viewBox: `0 0 ${Tz} ${Tz}`,
```

#### 311. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5824` → after: `L5764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5764) · [Before (L5824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5824)

```diff
-                   children: (0, ax.jsx)(Yx.e, {
+                   children: (0, vp.jsx)(ip.b, {
```

#### 312. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5850` → after: `L5790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5790) · [Before (L5850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5850)

```diff
-               children: (0, ax.jsx)(aE.c, {
+               children: (0, vp.jsx)(Fo.e, {
```

#### 313. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5860` → after: `L5800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5800) · [Before (L5860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5860)

```diff
-             children: (0, ax.jsx)(aE.c, {
+             children: (0, vp.jsx)(Fo.e, {
```

#### 314. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5902` → after: `L5842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5842) · [Before (L5902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5902)

```diff
-       return (0, dx.j)(Cr, null), (0, ax.jsx)(ax.Fragment, {
+       return (0, rp.h)(oz, null), (0, vp.jsx)(vp.Fragment, {
```

#### 315. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5908` → after: `L5848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5848) · [Before (L5908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5908)

```diff
-           }), "place" === xx.kind && (0, ax.jsx)(Yx.e, {
+           }), "place" === pp.kind && (0, vp.jsx)(ip.b, {
```

#### 316. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5963` → after: `L5903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5903) · [Before (L5963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5963)

```diff
-       const Kx = (0, dx.j)(Gr, Ex.getView()),
+       const Zp = (0, rp.h)(ST, op.getView()),
```

#### 317. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5966` → after: `L5906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5906) · [Before (L5966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5966)

```diff
-         } = (0, qx.J)(),
+         } = (0, np.D)(),
```

#### 318. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5994` → after: `L5934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5934) · [Before (L5994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5994)

```diff
-       } = (0, qx.J)(), vx = (0, tr.d)(Ex, !0, "", 1);
+       } = (0, np.D)(), zp = (0, yT.e)(op, !0, "", 1);
```

#### 319. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5997` → after: `L5937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5937) · [Before (L5997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5997)

```diff
-       }), [Hx, vx.view]), (0, ax.jsx)(Rr.d, {
+       }), [gp, zp.view]), (0, vp.jsx)(AT.e, {
```

#### 320. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6003` → after: `L5943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5943) · [Before (L6003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6003)

```diff
-     var Rv = Hx(1803);
+     var Az = gp(1977);
```

#### 321. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6011` → after: `L5951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5951) · [Before (L6011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6011)

```diff
-       (0, dx.g)(zr, (() => {
+       (0, rp.f)(NT, (() => {
```

#### 322. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6014` → after: `L5954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5954) · [Before (L6014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6014)

```diff
-       const Bx = (0, Sx.b)(),
+       const Op = (0, Up.c)(),
```

#### 323. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6017` → after: `L5957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5957) · [Before (L6017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6017)

```diff
-         } = (0, Fx.j)(["isTouchScreen"]),
+         } = (0, kp.m)(["isTouchScreen"]),
```

#### 324. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6020` → after: `L5960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5960) · [Before (L6020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6020)

```diff
-         } = (0, qx.J)(),
+         } = (0, np.D)(),
```

#### 325. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6027` → after: `L5967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5967) · [Before (L6027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6027)

```diff
-               xx.offsetWidth > 0 && Ex.style.setProperty("--greenville-map-width", `${xx.offsetWidth}px`)
+               pp.offsetWidth > 0 && op.style.setProperty("--greenville-map-width", `${pp.offsetWidth}px`)
```

#### 326. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6045` → after: `L5985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5985) · [Before (L6045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6045)

```diff
-           ...(0, Rv.f)(Hx, "pointerup"),
+           ...(0, Az.h)(gp, "pointerup"),
```

#### 327. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6053` → after: `L5993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5993) · [Before (L6053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6053)

```diff
-             children: [ox && (0, ax.jsx)(aE.c, {
+             children: [Dp && (0, vp.jsx)(Fo.e, {
```

#### 328. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6083` → after: `L6023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6023) · [Before (L6083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6083)

```diff
-       return `${Ex>0?"+":""}${Ex}%`
+       return `${op>0?"+":""}${op}%`
```

#### 329. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6090` → after: `L6030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6030) · [Before (L6090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6090)

```diff
-       (0, dx.j)(TK, null);
+       (0, rp.h)(jZ, null);
```

#### 330. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6092` → after: `L6032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6032) · [Before (L6092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6092)

```diff
-       return Hx ? (0, ax.jsx)(jx.g, {
+       return gp ? (0, vp.jsx)(Cp.f, {
```

#### 331. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6106` → after: `L6046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6046) · [Before (L6106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6106)

```diff
-       } = (0, qx.J)(), Kx = function(xx) {
+       } = (0, np.D)(), Zp = function(pp) {
```

#### 332. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6122` → after: `L6062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6062) · [Before (L6122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6122)

```diff
-       } = Ex, fx = null !== ox && void 0 !== ox ? ox : Ex.earningsPercent;
+       } = op, ap = null !== Dp && void 0 !== Dp ? Dp : op.earningsPercent;
```

#### 333. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6134` → after: `L6074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6074) · [Before (L6134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6134)

```diff
-         children: [(0, ax.jsx)(aE.c, {
+         children: [(0, vp.jsx)(Fo.e, {
```

#### 334. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6143` → after: `L6083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6083) · [Before (L6143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6143)

```diff
-             "--greenville-break-even": `${Bx}%`
+             "--greenville-break-even": `${Op}%`
```

#### 335. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6150` → after: `L6090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6090) · [Before (L6150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6150)

```diff
-                 transform: `scaleX(${Math.min(100,Math.max(0,vx))/100})`
+                 transform: `scaleX(${Math.min(100,Math.max(0,zp))/100})`
```

#### 336. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6159` → after: `L6099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6099) · [Before (L6159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6159)

```diff
-           children: (0, ax.jsx)(Yx.e, {
+           children: (0, vp.jsx)(ip.b, {
```

#### 337. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6174` → after: `L6114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6114) · [Before (L6174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6174)

```diff
-           children: (0, ax.jsx)(aE.c, {
+           children: (0, vp.jsx)(Fo.e, {
```

#### 338. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6185` → after: `L6125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6125) · [Before (L6185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6185)

```diff
-       (0, dx.j)(cK, null);
+       (0, rp.h)(bZ, null);
```

#### 339. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6187` → after: `L6127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6127) · [Before (L6187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6187)

```diff
-       return "hudHome" !== (null === Hx || void 0 === Hx ? void 0 : Hx.kind) || null === Hx.runStartedAt ? null : (0, ax.jsx)(jx.g, {
+       return "hudHome" !== (null === gp || void 0 === gp ? void 0 : gp.kind) || null === gp.runStartedAt ? null : (0, vp.jsx)(Cp.f, {
```

#### 340. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6199` → after: `L6139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6139) · [Before (L6199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6199)

```diff
-       const Hx = Math.max(0, Math.floor(-(0, CK.f)(Ex)));
+       const gp = Math.max(0, Math.floor(-(0, oT.e)(op)));
```

#### 341. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6228` → after: `L6168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6168) · [Before (L6228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6228)

```diff
-           Ex.open && this.purchases.kp() && !Ex.soldOutSlots.includes(xx) && this.purchases.push([this.day, xx])
+           op.open && this.purchases.isEmpty() && !op.soldOutSlots.includes(pp) && this.purchases.push([this.day, pp])
```

#### 342. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6242` → after: `L6182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6182) · [Before (L6242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6242)

```diff
-         let cx = "update" === Ex ? ox : Iv;
+         let Bp = "update" === op ? Dp : wz;
```

#### 343. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6246` → after: `L6186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6186) · [Before (L6246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6246)

```diff
-             statusKey: null === xx ? Ex : "greenvilleGame:smugglerBought",
+             statusKey: null === pp ? op : "greenvilleGame:smugglerBought",
```

#### 344. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6265` → after: `L6205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6205) · [Before (L6265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6265)

```diff
-     var yv = Hx(64597);
+     var Hz = gp(65757);
```

#### 345. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6278` → after: `L6218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6218) · [Before (L6278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6278)

```diff
-       } = (0, qx.J)(), [Kx, rx] = Ex;
+       } = (0, np.D)(), [Zp, Tp] = op;
```

#### 346. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6282` → after: `L6222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6222) · [Before (L6282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6282)

```diff
-         }), rx > 1 && ` ${Hx("greenvilleGame:smugglerAmount",{amount:rx})}`]
+         }), Tp > 1 && ` ${gp("greenvilleGame:smugglerAmount",{amount:Tp})}`]
```

#### 347. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6302` → after: `L6242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6242) · [Before (L6302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6302)

```diff
-       } = (0, qx.J)();
+       } = (0, np.D)();
```

#### 348. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6312` → after: `L6252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6252) · [Before (L6312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6312)

```diff
-           children: [(0, ax.jsx)(aE.c, {
+           children: [(0, vp.jsx)(Fo.e, {
```

#### 349. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6332` → after: `L6272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6272) · [Before (L6332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6332)

```diff
-       } = (0, qx.J)(), vx = Ex.selected, Bx = Ex.deals[vx], [ox, , fx, cx] = Bx, Tx = Mv(Ex, vx), px = fx > Hx;
+       } = (0, np.D)(), zp = op.selected, Op = op.deals[zp], [Dp, , ap, Bp] = Op, Ip = xz(op, zp), lp = ap > gp;
```

#### 350. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6352-L6353` → after: `L6292-L6293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6292-L6293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6292-L6293) · [Before (L6352-L6353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6352-L6353)

```diff
-                 fullAmount: "forSale" === Tx ? cx : fx,
-                 held: "forSale" === Tx ? Hx : void 0
+                 fullAmount: "forSale" === Ip ? Bp : ap,
+                 held: "forSale" === Ip ? gp : void 0
```

#### 351. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6378` → after: `L6318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6318) · [Before (L6378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6378)

```diff
-       const Kx = (0, dx.j)(Vv, Hx.getView()),
+       const Zp = (0, rp.h)(Gz, gp.getView()),
```

#### 352. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6382-L6383` → after: `L6322-L6323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6322-L6323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6322-L6323) · [Before (L6382-L6383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6382-L6383)

```diff
-         } = (0, qx.J)(),
-         Bx = (0, yv.c)(Uv, Kx.rotatesAtMs, Kx.open);
+         } = (0, np.D)(),
+         Op = (0, Hz.d)(uz, Zp.rotatesAtMs, Zp.open);
```

#### 353. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6397` → after: `L6337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6337) · [Before (L6397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6397)

```diff
-           line: vx(null !== (Ex = Kx.statusKey) && void 0 !== Ex ? Ex : "greenvilleGame:smugglerIntro")
+           line: zp(null !== (op = Zp.statusKey) && void 0 !== op ? op : "greenvilleGame:smugglerIntro")
```

#### 354. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6423` → after: `L6363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6363) · [Before (L6423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6423)

```diff
-                 held: "forSale" === ox ? rx : void 0,
+                 held: "forSale" === Dp ? Tp : void 0,
```

#### 355. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6435` → after: `L6375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6375) · [Before (L6435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6435)

```diff
-     var Wv = Hx(37679);
+     var fz = gp(38592);
```

#### 356. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6452` → after: `L6392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6392) · [Before (L6452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6452)

```diff
-       return xx ? `${xx.number}|${xx.street.name}` : ""
+       return pp ? `${pp.number}|${pp.street.name}` : ""
```

#### 357. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6518` → after: `L6458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6458) · [Before (L6518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6518)

```diff
-           transform: `translateY(${rx.top-Ex.offsetTop}px) scale(${rx.height/Ex.offsetHeight})`
+           transform: `translateY(${Tp.top-op.offsetTop}px) scale(${Tp.height/op.offsetHeight})`
```

#### 358. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6589` → after: `L6529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6529) · [Before (L6589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6589)

```diff
-       EB = `translateY(${xB}) scale(1.4)`,
+       TO = `translateY(${ZO}) scale(1.4)`,
```

#### 359. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6618` → after: `L6558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6558) · [Before (L6618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6618)

```diff
-       (0, dx.j)(cK, null), (0, dx.j)(zr, null);
+       (0, rp.h)(bZ, null), (0, rp.h)(NT, null);
```

#### 360. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6621` → after: `L6561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6561) · [Before (L6621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6621)

```diff
-       } = (0, qx.J)(), Bx = (0, Sx.b)(), ox = (0, rx.useRef)(null), fx = (0, rx.useRef)(null), cx = (0, rx.useRef)(null), px = (0, rx.useRef)(null), hx = (0, rx.useRef)(null), Px = (0, rx.useRef)(null), Zx = (0, EH.m)("hiddenPlayerNames"), [Yx, Gx] = (0, rx.useState)(null), {
+       } = (0, np.D)(), Op = (0, Up.c)(), Dp = (0, Tp.useRef)(null), ap = (0, Tp.useRef)(null), Bp = (0, Tp.useRef)(null), lp = (0, Tp.useRef)(null), bp = (0, Tp.useRef)(null), jp = (0, Tp.useRef)(null), qp = (0, Tg.i)("hiddenPlayerNames"), [ip, dp] = (0, Tp.useState)(null), {
```

#### 361. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6625` → after: `L6565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6565) · [Before (L6625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6625)

```diff
-       } = (0, Wv.B)(Yx, Yx, !1, !0), Ax = Hx.getPlace(), bx = Kx.getAddress(), Qx = Kx.isInSewers(), nx = Ax && function(xx, Ex, Hx, Kx, rx) {
+       } = (0, fz.I)(ip, ip, !1, !0), Fp = gp.getPlace(), Ap = Zp.getAddress(), yp = Zp.isInSewers(), sp = Fp && function(pp, op, gp, Zp, Tp) {
```

#### 362. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6635` → after: `L6575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6575) · [Before (L6635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6635)

```diff
-               name: xx(`greenvilleGame:${Ex.place}`),
+               name: pp(`greenvilleGame:${op.place}`),
```

#### 363. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6638` → after: `L6578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6578) · [Before (L6638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6638)

```diff
-               key: `place|${nK[Hx.district]}`,
+               key: `place|${kZ[gp.district]}`,
```

#### 364. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6649` → after: `L6589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6589) · [Before (L6649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6649)

```diff
-               key: `place|${Hx}`,
+               key: `place|${gp}`,
```

#### 365. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6656` → after: `L6596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6596) · [Before (L6656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6656)

```diff
-                 player: (0, SK.f)(Ex.ownerName, rx)
+                 player: (0, VZ.d)(op.ownerName, Tp)
```

#### 366. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6658` → after: `L6598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6598) · [Before (L6658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6658)

```diff
-               Kx = `home|${Ex.ownerName}|${Ex.houseName}`;
+               Zp = `home|${op.ownerName}|${op.houseName}`;
```

#### 367. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6681` → after: `L6621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6621) · [Before (L6681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6681)

```diff
-         null === (xx = px.current) || void 0 === xx || xx.cancel(), px.current = fx.current.animate(rx ? KB : HB, {
+         null === (pp = lp.current) || void 0 === pp || pp.cancel(), lp.current = ap.current.animate(Tp ? OO : zO, {
```

#### 368. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6684` → after: `L6624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6624) · [Before (L6684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6684)

```diff
-           const Ex = `0 calc(${xB} + ${(1.4-1)*xx}px)`;
+           const op = `0 calc(${ZO} + ${(1.4-1)*pp}px)`;
```

#### 369. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6717-L6718` → after: `L6657-L6658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6657-L6658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6657-L6658) · [Before (L6717-L6718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6717-L6718)

```diff
-           "--greenville-top-clearance": null === ux ? void 0 : `${ux}px`,
-           "--greenville-toasts-clearance": null === tx ? void 0 : `${tx}px`
+           "--greenville-top-clearance": null === Vp ? void 0 : `${Vp}px`,
+           "--greenville-toasts-clearance": null === Rp ? void 0 : `${Rp}px`
```

#### 370. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6770` → after: `L6710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6710) · [Before (L6770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6770)

```diff
-       } = (0, qx.J)(), {
+       } = (0, np.D)(), {
```

#### 371. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6780` → after: `L6720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6720) · [Before (L6780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6780)

```diff
-           children: (0, ax.jsx)(Yx.e, {
+           children: (0, vp.jsx)(ip.b, {
```

#### 372. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6798` → after: `L6738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6738) · [Before (L6798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6798)

```diff
-               transform: `scaleX(${Bx?1:Math.min(1,rx/vx)})`
+               transform: `scaleX(${Op?1:Math.min(1,Tp/zp)})`
```

#### 373. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6803` → after: `L6743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6743) · [Before (L6803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6803)

```diff
-           children: [(0, xE.d)(rx), "/", (0, xE.d)(vx)]
+           children: [(0, oo.g)(Tp), "/", (0, oo.g)(zp)]
```

#### 374. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6819` → after: `L6759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6759) · [Before (L6819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6819)

```diff
-       } = (0, qx.J)();
+       } = (0, np.D)();
```

#### 375. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6826` → after: `L6766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6766) · [Before (L6826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6826)

```diff
-             children: [Ex.locked && (0, ax.jsx)(aE.c, {
+             children: [op.locked && (0, vp.jsx)(Fo.e, {
```

#### 376. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6828` → after: `L6768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6768) · [Before (L6828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6828)

```diff
-             }), Hx(`greenvilleGame:${Ex.tierKey}`)]
+             }), gp(`greenvilleGame:${op.tierKey}`)]
```

#### 377. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6834-L6835` → after: `L6774-L6775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6774-L6775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6774-L6775) · [Before (L6834-L6835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6834-L6835)

```diff
-               material: Hx(`greenvilleGame:${Ex.materialKey}`),
-               object: Hx(`greenvilleGame:${Ex.objectKey}`)
+               material: gp(`greenvilleGame:${op.materialKey}`),
+               object: gp(`greenvilleGame:${op.objectKey}`)
```

#### 378. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6841` → after: `L6781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6781) · [Before (L6841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6841)

```diff
-                   transform: `scaleX(${Ex.percent/100})`
+                   transform: `scaleX(${op.percent/100})`
```

#### 379. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6867` → after: `L6807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6807) · [Before (L6867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6867)

```diff
-       } = (0, qx.J)();
+       } = (0, np.D)();
```

#### 380. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6878` → after: `L6818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6818) · [Before (L6878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6878)

```diff
-           children: [(0, ax.jsx)(aE.c, {
+           children: [(0, vp.jsx)(Fo.e, {
```

#### 381. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6887` → after: `L6827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6827) · [Before (L6887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6887)

```diff
-       hB = PE.c + 1e4,
+       CO = Co.b + 1e4,
```

#### 382. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6895` → after: `L6835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6835) · [Before (L6895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6895)

```diff
-       return null === xx ? "" : "jobs" === xx.kind ? xx.kind : `${xx.owner}|${xx.lineKey}|${xx.action}`
+       return null === pp ? "" : "jobs" === pp.kind ? pp.kind : `${pp.owner}|${pp.lineKey}|${pp.action}`
```

#### 383. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6899` → after: `L6839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6839) · [Before (L6899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6899)

```diff
-         this.markers = xx, this.ap = Ex, this.send = Hx, this.celebrate = Kx, this.nav = rx, this.view = PB, this.tries = void 0, this.confirmedHouse = "", this.pressed = new Map, this.moveInTimer = null, this.go = () => {
+         this.markers = pp, this.Zl = op, this.send = gp, this.celebrate = Zp, this.nav = Tp, this.view = iO, this.tries = void 0, this.confirmedHouse = "", this.pressed = new Map, this.moveInTimer = null, this.go = () => {
```

#### 384. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6914` → after: `L6854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6854) · [Before (L6914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6914)

```diff
-         }, this.PP = xx => {
+         }, this.hb = pp => {
```

#### 385. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7064` → after: `L7004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7004) · [Before (L7064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7064)

```diff
-         this.view = xx, this.ap(xx)
+         this.view = pp, this.Zl(pp)
```

#### 386. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7081` → after: `L7021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7021) · [Before (L7081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7081)

```diff
-         return null !== (xx = this.tries.getPending().at(-1)) && void 0 !== xx ? xx : this.confirmedHouse
+         return null !== (pp = this.tries.getPending().at(-1)) && void 0 !== pp ? pp : this.confirmedHouse
```

#### 387. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7092` → after: `L7032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7032) · [Before (L7092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7092)

```diff
-       (0, dx.j)(cB, null);
+       (0, rp.h)(bO, null);
```

#### 388. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7094` → after: `L7034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7034) · [Before (L7094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7094)

```diff
-       return (0, ax.jsx)(QE.b, {
+       return (0, vp.jsx)(Lo.c, {
```

#### 389. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7120` → after: `L7060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7060) · [Before (L7120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7120)

```diff
-       } = (0, qx.J)();
+       } = (0, np.D)();
```

#### 390. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7151` → after: `L7091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7091) · [Before (L7151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7151)

```diff
-                 Hx.PP(rx)
+                 gp.hb(Tp)
```

#### 391. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7154` → after: `L7094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7094) · [Before (L7154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7154)

```diff
-                 src: `/textures/games/greenville/${vx}`,
+                 src: `/textures/games/greenville/${zp}`,
```

#### 392. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7159` → after: `L7099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7099) · [Before (L7159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7159)

```diff
-                 children: Kx(`greenvilleGame:${Bx}`)
+                 children: Zp(`greenvilleGame:${Op}`)
```

#### 393. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7171-L7174` → after: `L7111-L7114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7111-L7114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7111-L7114) · [Before (L7171-L7174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7171-L7174)

```diff
-     var uB = Hx(64276),
-       aB = Hx(1987),
-       RB = Hx(2812),
-       tB = Hx(6105);
+     var RO = gp(65450),
+       FO = gp(2147),
+       AO = gp(3005),
+       yO = gp(6375);
```

#### 394. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7180-L7181` → after: `L7120-L7121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7120-L7121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7120-L7121) · [Before (L7180-L7181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7180-L7181)

```diff
-         } = (0, Fx.j)(["isTouchScreen"]),
-         fx = (0, Sx.b)(),
+         } = (0, kp.m)(["isTouchScreen"]),
+         ap = (0, Up.c)(),
```

#### 395. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7183-L7185` → after: `L7123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7123) · [Before (L7183-L7185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7183-L7185)

```diff
-         Tx = Ex => () => {
-           performance.now() >= cx.current && !(0, aB.r)() && null === xx.getView().picker && Ex()
-         },
+         Ip = op => () => performance.now() >= Bp.current && !(0, FO.r)() && null === pp.getView().picker && (op(), !0),
```

#### 396. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7192` → after: `L7130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7130) · [Before (L7192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7192)

```diff
-         cx.current = hx ? performance.now() + RB.s : 1 / 0
+         Bp.current = bp ? performance.now() + AO.w : 1 / 0
```

#### 397. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7213` → after: `L7151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7151) · [Before (L7213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7213)

```diff
-       nB = new YK.e;
+       kO = new dZ.d;
```

#### 398. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7227-L7231` → after: `L7165-L7169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7165-L7169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7165-L7169) · [Before (L7227-L7231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7227-L7231)

```diff
-       (0, dx.j)(cB, null);
-       const Hx = (0, jK.o)(ZK.j),
-         Kx = (0, jx.p)("topCentre"),
-         vx = (0, YK.i)(nB),
-         Bx = Hx ? vx : Kx,
+       (0, rp.h)(bO, null);
+       const gp = (0, rZ.p)(UZ.g),
+         Zp = (0, Cp.q)("topCentre"),
+         zp = (0, dZ.e)(kO),
+         Op = gp ? zp : Zp,
```

#### 399. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7263` → after: `L7201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7201) · [Before (L7263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7263)

```diff
-       } = (0, qx.J)(), {
+       } = (0, np.D)(), {
```

#### 400. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7265-L7267` → after: `L7203-L7205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7203-L7205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7203-L7205) · [Before (L7265-L7267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7265-L7267)

```diff
-       } = (0, Fx.j)(["isTouchScreen"]), Bx = rx(`greenvilleGame:${Ex.lineKey}${Ex.byDevice&&vx?"Touch":""}`, {
-         count: (0, xE.d)(Ex.count),
-         goal: (0, xE.d)(Ex.goal),
+       } = (0, kp.m)(["isTouchScreen"]), Op = Tp(`greenvilleGame:${op.lineKey}${op.byDevice&&zp?"Touch":""}`, {
+         count: (0, oo.g)(op.count),
+         goal: (0, oo.g)(op.goal),
```

#### 401. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7288` → after: `L7226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7226) · [Before (L7288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7288)

```diff
-             children: [(0, xE.d)(Math.min(Ex.count, Ex.goal)), "/", (0, xE.d)(Ex.goal)]
+             children: [(0, oo.g)(Math.min(op.count, op.goal)), "/", (0, oo.g)(op.goal)]
```

#### 402. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7297` → after: `L7235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7235) · [Before (L7297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7297)

```diff
-               width: `${Math.min(100,100*Ex.count/Ex.goal)}%`
+               width: `${Math.min(100,100*op.count/op.goal)}%`
```

#### 403. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7319` → after: `L7257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7257) · [Before (L7319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7319)

```diff
-       } = (0, qx.J)(), vx = () => {
+       } = (0, np.D)(), zp = () => {
```

#### 404. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7337` → after: `L7275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7275) · [Before (L7337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7337)

```diff
-               children: (0, ax.jsx)(Yx.e, {
+               children: (0, vp.jsx)(ip.b, {
```

#### 405. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7370-L7371` → after: `L7308-L7309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7308-L7309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7308-L7309) · [Before (L7370-L7371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7370-L7371)

```diff
-       } = (0, qx.J)();
-       return (0, ax.jsxs)(RE.i, {
+       } = (0, np.D)();
+       return (0, vp.jsxs)(Ao.f, {
```

#### 406. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7382` → after: `L7320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7320) · [Before (L7382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7382)

```diff
-       const xx = (0, uB.e)(),
+       const pp = (0, RO.g)(),
```

#### 407. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7423` → after: `L7361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7361) · [Before (L7423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7423)

```diff
-               ...(0, Rv.f)((() => {
+               ...(0, Az.h)((() => {
```

#### 408. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7444` → after: `L7382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7382) · [Before (L7444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7444)

```diff
-       (0, dx.j)(cB, null), (0, dx.j)(Nr, null);
+       (0, rp.h)(bO, null), (0, rp.h)(pz, null);
```

#### 409. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7447` → after: `L7385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7385) · [Before (L7447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7447)

```diff
-       } = (0, Fx.j)(["isTouchScreen"]), {
+       } = (0, kp.m)(["isTouchScreen"]), {
```

#### 410. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7449` → after: `L7387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7387) · [Before (L7449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7449)

```diff
-       } = (0, qx.J)(), rx = Ex.getTarget(), vx = Ex.getShownHome();
+       } = (0, np.D)(), Tp = op.getTarget(), zp = op.getShownHome();
```

#### 411. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7456` → after: `L7394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7394) · [Before (L7456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7456)

```diff
-           extra: Hx && (0, ax.jsx)(aE.c, {
+           extra: gp && (0, vp.jsx)(Fo.e, {
```

#### 412. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7460` → after: `L7398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7398) · [Before (L7460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7460)

```diff
-           children: (0, ax.jsx)(aE.c, {
+           children: (0, vp.jsx)(Fo.e, {
```

#### 413. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7467` → after: `L7405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7405) · [Before (L7467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7467)

```diff
-           children: (0, ax.jsx)(aE.c, {
+           children: (0, vp.jsx)(Fo.e, {
```

#### 414. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7473-L7474` → after: `L7411-L7412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7411-L7412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7411-L7412) · [Before (L7473-L7474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7473-L7474)

```diff
-     var lB = Hx(64599),
-       yB = Hx(64604);
+     var PO = gp(65764),
+       HO = gp(65772);
```

#### 415. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7512` → after: `L7450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7450) · [Before (L7512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7512)

```diff
-           style: yB.b,
+           style: HO.c,
```

#### 416. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7516` → after: `L7454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7454) · [Before (L7516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7516)

```diff
-           style: yB.b,
+           style: HO.c,
```

#### 417. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7568` → after: `L7506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7506) · [Before (L7568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7568)

```diff
-           if (xx && xx !== (null === (vx = this.precipitation) || void 0 === vx ? void 0 : vx.style)) null === (Bx = this.precipitation) || void 0 === Bx || Bx.dispose(), this.precipitation = new lB.e(this.api, xx)
+           if (pp && pp !== (null === (zp = this.precipitation) || void 0 === zp ? void 0 : zp.style)) null === (Op = this.precipitation) || void 0 === Op || Op.dispose(), this.precipitation = new PO.b(this.api, pp)
```

#### 418. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7574-L7575` → after: `L7512-L7513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7512-L7513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7512-L7513) · [Before (L7574-L7575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7574-L7575)

```diff
-         const cx = (null === fx || void 0 === fx ? void 0 : fx.style) === yB.b ? this.strength * fx.rate : 0;
-         this.rain.set(.35 * cx, this.muffle()), this.roofPatter.set("cabin" === this.muffle() ? .4 * cx : 0, null)
+         const Bp = (null === ap || void 0 === ap ? void 0 : ap.style) === HO.c ? this.strength * ap.rate : 0;
+         this.rain.set(.35 * Bp, this.muffle()), this.roofPatter.set("cabin" === this.muffle() ? .4 * Bp : 0, null)
```

#### 419. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7649` → after: `L7587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7587) · [Before (L7649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7649)

```diff
-       (0, dx.j)(MB, null);
+       (0, rp.h)(xO, null);
```

#### 420. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7652` → after: `L7590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7590) · [Before (L7652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7652)

```diff
-       } = (0, qx.J)(), Kx = Ex ? Ex.getWeather() : "clear";
+       } = (0, np.D)(), Zp = op ? op.getWeather() : "clear";
```

#### 421. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7663` → after: `L7601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7601) · [Before (L7663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7663)

```diff
-       return (0, ax.jsx)(jx.g, {
+       return (0, vp.jsx)(Cp.f, {
```

#### 422. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7668-L7669` → after: `L7606-L7607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7606-L7607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7606-L7607) · [Before (L7668-L7669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7668-L7669)

```diff
-           "aria-label": `${Hx(Bx)}: ${cx}`,
-           children: [(0, ax.jsx)(aE.c, {
+           "aria-label": `${gp(Op)}: ${Bp}`,
+           children: [(0, vp.jsx)(Fo.e, {
```

#### 423. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7684` → after: `L7622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7622) · [Before (L7684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7684)

```diff
-           vx.l.ap(UK, xx)
+           zp.e.Zl(uZ, pp)
```

#### 424. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7687` → after: `L7625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7625) · [Before (L7687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7687)

```diff
-           vx.l.ap(px, xx)
+           zp.e.Zl(lp, pp)
```

#### 425. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7701` → after: `L7639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7639) · [Before (L7701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7701)

```diff
-             (0, fx.D)()
+             (0, ap.E)()
```

#### 426. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7703-L7704` → after: `L7641-L7642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7641-L7642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7641-L7642) · [Before (L7703-L7704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7703-L7704)

```diff
-           close: fx.n,
-           dismiss: fx.r
+           close: ap.l,
+           dismiss: ap.p
```

#### 427. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7707` → after: `L7645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7645) · [Before (L7707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7707)

```diff
-           vx.l.ap(GH, xx)
+           zp.e.Zl(Sg, pp)
```

#### 428. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7715` → after: `L7653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7653) · [Before (L7715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7715)

```diff
-           vx.l.ap(dE, xx)
+           zp.e.Zl(vo, pp)
```

#### 429. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7723` → after: `L7661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7661) · [Before (L7723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7723)

```diff
-           vx.l.ap(kE, xx)
+           zp.e.Zl(Yo, pp)
```

#### 430. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7731` → after: `L7669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7669) · [Before (L7731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7731)

```diff
-           vx.l.ap(WK, xx)
+           zp.e.Zl(fZ, pp)
```

#### 431. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7734` → after: `L7672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7672) · [Before (L7734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7734)

```diff
-           vx.l.ap(cK, xx)
+           zp.e.Zl(bZ, pp)
```

#### 432. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7736` → after: `L7674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7674) · [Before (L7736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7736)

```diff
-           vx.l.ap(TK, xx)
+           zp.e.Zl(jZ, pp)
```

#### 433. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7739` → after: `L7677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7677) · [Before (L7739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7739)

```diff
-           return "profIsland" === xx ? nv : Qv
+           return "profIsland" === pp ? kz : Lz
```

#### 434. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7741` → after: `L7679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7679) · [Before (L7741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7741)

```diff
-           vx.l.ap(zr, xx)
+           zp.e.Zl(NT, pp)
```

#### 435. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7743` → after: `L7681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7681) · [Before (L7743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7743)

```diff
-           vx.l.ap(Nr, xx)
+           zp.e.Zl(pz, pp)
```

#### 436. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7745` → after: `L7683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7683) · [Before (L7745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7745)

```diff
-           vx.l.ap(Cr, xx)
+           zp.e.Zl(oz, pp)
```

#### 437. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7748` → after: `L7686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7686) · [Before (L7748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7748)

```diff
-           vx.l.ap(Gr, xx)
+           zp.e.Zl(ST, pp)
```

#### 438. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7755` → after: `L7693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7693) · [Before (L7755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7755)

```diff
-           vx.l.ap(NE, xx)
+           zp.e.Zl(pg, pp)
```

#### 439. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7757` → after: `L7695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7695) · [Before (L7757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7757)

```diff
-           vx.l.ap(CE, xx)
+           zp.e.Zl(og, pp)
```

#### 440. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7762` → after: `L7700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7700) · [Before (L7762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7762)

```diff
-           vx.l.ap(yH, xx)
+           zp.e.Zl(Hg, pp)
```

#### 441. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7764` → after: `L7702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7702) · [Before (L7764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7764)

```diff
-           vx.l.ap(UH, xx)
+           zp.e.Zl(ug, pp)
```

#### 442. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7769` → after: `L7707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7707) · [Before (L7769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7769)

```diff
-           vx.l.ap(Vv, xx)
+           zp.e.Zl(Gz, pp)
```

#### 443. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7786` → after: `L7724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7724) · [Before (L7786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7786)

```diff
-             vx.l.ap(MB, xx)
+             zp.e.Zl(xO, pp)
```

#### 444. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7788` → after: `L7726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7726) · [Before (L7788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7788)

```diff
-             vx.l.ap(cB, xx)
+             zp.e.Zl(bO, pp)
```

#### 445. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7791` → after: `L7729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7729) · [Before (L7791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7791)

```diff
-           }), Zx.celebrate, Ax), gx = (0, fx.O)((0, rx.createElement)(rx.Fragment, null, (0, rx.createElement)(rB, {
+           }), qp.celebrate, Fp), Xp = (0, ap.Q)((0, Tp.createElement)(Tp.Fragment, null, (0, Tp.createElement)(DO, {
```

#### 446. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7848` → after: `L7786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7786) · [Before (L7848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7848)

```diff
-           }), Vx = (0, fx.K)(bx.open), Ix = (0, ox.x)({
+           }), mp = (0, ap.L)(Ap.open), Wp = (0, Dp.v)({
```

#### 447. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7869` → after: `L7807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7807) · [Before (L7869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7869)

```diff
-           "greenvilleBackpack" === xx ? jx.Lp(Ex) : "greenvilleOreBuyer" === xx ? Gx.Lp(Ex) : "greenvilleLumberMill" === xx ? Fx.Lp(Ex) : "greenvilleDemolition" === xx ? ux.Lp(Ex) : "greenvilleGarage" === xx ? ax.Lp(Ex) : "greenvilleFarmBoard" === xx ? Xx.Lp(Ex) : "greenvilleSmug … [truncated]
+           "greenvilleBackpack" === pp ? Cp.yl(op) : "greenvilleOreBuyer" === pp ? dp.yl(op) : "greenvilleLumberMill" === pp ? kp.yl(op) : "greenvilleDemolition" === pp ? Vp.yl(op) : "greenvilleGarage" === pp ? vp.yl(op) : "greenvilleFarmBoard" === pp ? Mp.yl(op) : "greenvilleSmug … [truncated]
```

#### 448. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7874` → after: `L7812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7812) · [Before (L7874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7874)

```diff
-   64541: (xx, Ex, Hx) => {
+   65695: (pp, op, gp) => {
```

#### 449. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7876` → after: `L7814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7814) · [Before (L7876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7876)

```diff
-       return document.querySelector(`.HotBar [data-inven-idx="${xx}"]`)
+       return document.querySelector(`.HotBar [data-inven-idx="${pp}"]`)
```

#### 450. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7879` → after: `L7817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7817) · [Before (L7879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7879)

```diff
-       d: () => Kx
+       e: () => Zp
```

#### 451. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7882` → after: `L7820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7820) · [Before (L7882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7882)

```diff
-   64276: (xx, Ex, Hx) => {
+   65450: (pp, op, gp) => {
```

#### 452. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7884-L7886` → after: `L7822-L7824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7822-L7824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7822-L7824) · [Before (L7884-L7886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7884-L7886)

```diff
-       b: () => vx,
-       e: () => ox,
-       h: () => Bx
+       c: () => zp,
+       g: () => Dp,
+       j: () => Op
```

#### 453. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7888` → after: `L7826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7826) · [Before (L7888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7888)

```diff
-     var Kx = Hx(1131);
+     var Zp = gp(1209);
```

#### 454. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7892` → after: `L7830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7830) · [Before (L7892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7892)

```diff
-       return (0, Kx.e)(rx)
+       return (0, Zp.d)(Tp)
```

#### 455. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7903` → after: `L7841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7841) · [Before (L7903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7903)

```diff
-   64284: (xx, Ex, Hx) => {
+   65455: (pp, op, gp) => {
```

#### 456. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7905` → after: `L7843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7843) · [Before (L7905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7905)

```diff
-       b: () => Bx,
+       c: () => Op,
```

#### 457. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7926` → after: `L7864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7864) · [Before (L7926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7926)

```diff
-       Kx.x === Ex && Kx.y === Hx || (Kx.x = Ex, Kx.y = Hx, xx.style.translate = `${Ex}vw ${Hx}vh`)
+       Zp.x === op && Zp.y === gp || (Zp.x = op, Zp.y = gp, pp.style.translate = `${op}vw ${gp}vh`)
```

#### 458. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7929` → after: `L7867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7867) · [Before (L7929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7929)

```diff
-   41335: (xx, Ex, Hx) => {
+   42122: (pp, op, gp) => {
```

#### 459. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7931-L7932` → after: `L7869-L7870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7869-L7870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7869-L7870) · [Before (L7931-L7932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7931-L7932)

```diff
-       b: () => ox,
-       c: () => Bx
+       c: () => Dp,
+       e: () => Op
```

#### 460. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7934` → after: `L7872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7872) · [Before (L7934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7934)

```diff
-     var Kx = Hx(12047);
+     var Zp = gp(12357);
```

#### 461. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7949` → after: `L7887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7887) · [Before (L7949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7949)

```diff
-         const Tx = null !== (Ex = null === (Hx = Kx.h[xx]) || void 0 === Hx ? void 0 : Hx.name) && void 0 !== Ex ? Ex : "",
+         const Ip = null !== (op = null === (gp = Zp.k[pp]) || void 0 === gp ? void 0 : gp.name) && void 0 !== op ? op : "",
```

#### 462. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7951-L7952` → after: `L7889-L7890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7889-L7890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7889-L7890) · [Before (L7951-L7952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7951-L7952)

```diff
-           hx = null !== (Bx = this.averages[Tx]) && void 0 !== Bx ? Bx : this.averages[px],
-           Px = null !== (ox = null !== (fx = null === hx || void 0 === hx ? void 0 : hx[0]) && void 0 !== fx ? fx : rx[px]) && void 0 !== ox ? ox : 0 === (null === hx || void 0 === hx ? void 0 : hx.length) ? null : vx;
+           bp = null !== (Op = this.averages[Ip]) && void 0 !== Op ? Op : this.averages[lp],
+           jp = null !== (Dp = null !== (ap = null === bp || void 0 === bp ? void 0 : bp[0]) && void 0 !== ap ? ap : Tp[lp]) && void 0 !== Dp ? Dp : 0 === (null === bp || void 0 === bp ? void 0 : bp.length) ? null : zp;
```

#### 463. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7957` → after: `L7895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7895) · [Before (L7957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7957)

```diff
-         for (let Ex = 1; Ex < 65536; Ex++) void 0 !== Kx.h[Ex] && null !== this.get(Ex) && (xx[Ex] = 1);
+         for (let op = 1; op < 65536; op++) void 0 !== Zp.k[op] && null !== this.get(op) && (pp[op] = 1);
```

#### 464. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7964` → after: `L7902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7902) · [Before (L7964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7964)

```diff
-           }(Kx, rx === Bx ? Kx : rx, vx === Bx ? Kx : vx),
+           }(Zp, Tp === Op ? Zp : Tp, zp === Op ? Zp : zp),
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-hideseek-hideseekClient.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-hideseek-hideseekClient.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5a8c989df8faabe35131935ee62de7f3855d599a0234a97ed0477f242244fa4f)

#### 1. `bundles/bloxd.io/chunks/js/clientGame-hideseek-hideseekClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5a8c989df8faabe35131935ee62de7f3855d599a0234a97ed0477f242244fa4fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5a8c989df8faabe35131935ee62de7f3855d599a0234a97ed0477f242244fa4f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-hideseek-hideseekClient.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-hideseek-hideseekClient.js#L4)

```diff
-   64613: (xx, Ex, Hx) => {
+   65777: (pp, op, gp) => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (44 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55)

#### 1. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L4-L147` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L4) · [Before (L4-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L4-L147)

```diff
-   40687: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       d: () => Yx,
-       g: () => dx,
-       h: () => Px,
-       i: () => ux,
-       l: () => hx,
-       n: () => Gx,
-       p: () => Sx
-     });
-     var Kx = Hx(37471),
-       rx = Hx(4058),
-       vx = Hx(4066),
-       Bx = Hx(11376),
-       ox = Hx(1766),
-       fx = Hx(40256),
- ... (128 more removed lines; see GitHub link above)
+   65784: (pp, op, gp) => {
```

#### 2. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L154` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L11) · [Before (L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L154)

```diff
-         shopTab: "Basic Blocks"
+         shopTab: "Lucky Blocks"
```

#### 3. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L161-L163` → after: `L18-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L18-L20) · [Before (L161-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L161-L163)

```diff
-     var rx = Hx(76),
-       vx = Hx(64172),
-       Bx = Hx(468);
+     var Tp = gp(64),
+       zp = gp(65335),
+       Op = gp(441);
```

#### 4. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L167` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L24) · [Before (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L167)

```diff
-       return `${"Basic"===Ex?"":`${Ex} `}${"Simple"===xx?"":`${xx} `}Lucky Block`
+       return `${"Basic"===op?"":`${op} `}${"Simple"===pp?"":`${pp} `}Lucky Block`
```

#### 5. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L180` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L37) · [Before (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L180)

```diff
-       Px = [...["Red", "Blue", "Green", "Yellow"].map((xx => `${(0,Bx.R)(xx)} Wool`)), "Maple Wood Planks", "Cracked Stone Bricks", "Baked Clay", px, ...hx];
+       jp = [...["Red", "Blue", "Green", "Yellow"].map((pp => `${(0,Op.U)(pp)} Wool`)), "Maple Wood Planks", "Cracked Stone Bricks", "Baked Clay", lp, ...bp];
```

#### 6. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L185` → after: `L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L42) · [Before (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L185)

```diff
-     var jx = Hx(735);
+     var Cp = gp(776);
```

#### 7. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L201-L203` → after: `L58-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L58-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L58-L60) · [Before (L201-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L201-L203)

```diff
-       length: jx.m - jx.j
-     }, ((xx, Ex) => jx.j + Ex)), ...Array.from({
-       length: jx.j
+       length: Cp.m - Cp.k
+     }, ((pp, op) => Cp.k + op)), ...Array.from({
+       length: Cp.k
```

#### 8. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L213` → after: `L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L70) · [Before (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L213)

```diff
-         (null === Kx || void 0 === Kx ? void 0 : Kx.name) === xx && (null !== (Ex = Kx.amount) && void 0 !== Ex ? Ex : 1) <= 1 && Gx(xx) && this.pending.set(Hx, xx)
+         (null === Zp || void 0 === Zp ? void 0 : Zp.name) === pp && (null !== (op = Zp.amount) && void 0 !== op ? op : 1) <= 1 && dp(pp) && this.pending.set(gp, pp)
```

#### 9. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L216` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L73) · [Before (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L216)

```diff
-         Ex < jx.j && null === this.inventory.itemAt(Ex) && Gx(xx) && this.refill(Ex, xx)
+         op < Cp.k && null === this.inventory.itemAt(op) && dp(pp) && this.refill(op, pp)
```

#### 10. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L229` → after: `L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L86) · [Before (L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L229)

```diff
-             if (!ox || Bx < jx.j && Ex !== Hx) continue;
+             if (!Dp || Op < Cp.k && op !== gp) continue;
```

#### 11. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L242-L244` → after: `L99-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L99-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L99-L101) · [Before (L242-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L242-L244)

```diff
-     var ux = Hx(4058),
-       ax = Hx(89),
-       Rx = Hx(1311),
+     var Vp = gp(65339),
+       vp = gp(79),
+       Sp = gp(1396),
```

#### 12. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L260-L268` → after: `L117-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L117-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L117-L126) · [Before (L260-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L260-L268)

```diff
-     var wx = Hx(452),
-       Dx = Hx(4028),
-       Fx = Hx(25),
-       Xx = Hx(4921),
-       qx = Hx(2557),
-       gx = Hx(40687),
-       Vx = Hx(1700);
-     var Ix = Hx(4631),
-       lx = Hx(1482);
+     var Jp = gp(432),
+       Lp = gp(4239),
+       kp = gp(1401),
+       Mp = gp(1415),
+       np = gp(5196),
+       Xp = gp(2759),
+       mp = gp(41491),
+       Wp = gp(1875);
+     var cp = gp(4674),
+       Gp = gp(1620);
```

#### 13. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L270-L272` → after: `L128-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L128-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L128-L130) · [Before (L270-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L270-L272)

```diff
-       Basic: Bx.A.whiteUiText,
-       Rare: Bx.A.goldUiText,
-       Super: Bx.A.cyanUiText
+       Basic: Op.E.whiteUiText,
+       Rare: Op.E.goldUiText,
+       Super: Op.E.cyanUiText
```

#### 14. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L277` → after: `L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L135) · [Before (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L277)

```diff
-       const xx = (0, Dx.l)("currencyAmounts"),
+       const pp = (0, Lp.h)("currencyAmounts"),
```

#### 15. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L279` → after: `L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L137) · [Before (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L279)

```diff
-       return !Ex || Ex.hidden ? null : (0, lx.jsx)(gx.g, {
+       return !op || op.hidden ? null : (0, Gp.jsx)(mp.f, {
```

#### 16. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L291-L293` → after: `L149-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L149-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L149-L158) · [Before (L291-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L291-L293)

```diff
-       const {
-         openEverythingMenuName: fx
-       } = (0, Fx.j)(["openEverythingMenuName"]), cx = (0, Xx.b)(), [Tx, px] = (0, rx.useState)(vx), [hx, Px] = (0, rx.useState)(null), [Zx, jx] = (0, rx.useState)(0), [Yx, Sx] = (0, rx.useState)([]), dx = (0, rx.useRef)(vx), Gx = (0, rx.useRef)(!1), ux = (0, rx.useRef)(null), Rx  … [truncated]
+       const ap = (0, kp.h)(),
+         Bp = (0, np.c)(),
+         [Ip, lp] = (0, Tp.useState)(zp),
+         [bp, jp] = (0, Tp.useState)(null),
+         [qp, Cp] = (0, Tp.useState)(0),
+         [ip, Up] = (0, Tp.useState)([]),
+         rp = (0, Tp.useRef)(zp),
+         dp = (0, Tp.useRef)(!1),
+         Vp = (0, Tp.useRef)(null),
+         Sp = (0, Mp.m)(ap, Jp.t.SHOP);
```

#### 17. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L317` → after: `L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L182) · [Before (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L317)

```diff
-           const Hx = Bx.e.clamp((Ex - ox) / 600, 0, 1);
+           const gp = Op.d.clamp((op - Dp) / 600, 0, 1);
```

#### 18. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L326` → after: `L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L191) · [Before (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L326)

```diff
-           const Hx = null !== (Ex = ox.find((Ex => xx < Qx(Ex)))) && void 0 !== Ex ? Ex : "Super";
+           const gp = null !== (op = Dp.find((op => pp < yp(op)))) && void 0 !== op ? op : "Super";
```

#### 19. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L329` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L194) · [Before (L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L329)

```diff
-             progress: Bx.e.clamp(xx / Qx(Hx), 0, 1)
+             progress: Op.d.clamp(pp / yp(gp), 0, 1)
```

#### 20. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L346` → after: `L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L211) · [Before (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L346)

```diff
-                 transform: `scaleX(${bx.progress})`
+                 transform: `scaleX(${Ap.progress})`
```

#### 21. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L351` → after: `L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L216) · [Before (L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L351)

```diff
-                 animationDelay: `${null!==(Ex=null===hx||void 0===hx?void 0:hx.delayMs)&&void 0!==Ex?Ex:0}ms`
+                 animationDelay: `${null!==(op=null===bp||void 0===bp?void 0:bp.delayMs)&&void 0!==op?op:0}ms`
```

#### 22. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L357` → after: `L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L222) · [Before (L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L357)

```diff
-                 animationDelay: `${null!==(Kx=null===hx||void 0===hx?void 0:hx.delayMs)&&void 0!==Kx?Kx:0}ms`
+                 animationDelay: `${null!==(Zp=null===bp||void 0===bp?void 0:bp.delayMs)&&void 0!==Zp?Zp:0}ms`
```

#### 23. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L359` → after: `L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L224) · [Before (L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L359)

```diff
-               children: (0, lx.jsx)(qx.e, {
+               children: (0, Gp.jsx)(Xp.b, {
```

#### 24. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L363` → after: `L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L228) · [Before (L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L363)

```diff
-             }, null !== (Hx = null === hx || void 0 === hx ? void 0 : hx.id) && void 0 !== Hx ? Hx : 0), (0, lx.jsx)("span", {
+             }, null !== (gp = null === bp || void 0 === bp ? void 0 : bp.id) && void 0 !== gp ? gp : 0), (0, Gp.jsx)("span", {
```

#### 25. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L366` → after: `L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L231) · [Before (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L366)

```diff
-             }), Dx && (0, lx.jsx)(Vx.c, {
+             }), Lp && (0, Gp.jsx)(Wp.e, {
```

#### 26. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L396` → after: `L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L261) · [Before (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L396)

```diff
-           transform: `translate(${Bx}px, ${ox}px) scale(0.3)`,
+           transform: `translate(${Op}px, ${Dp}px) scale(0.3)`,
```

#### 27. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L399` → after: `L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L264) · [Before (L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L399)

```diff
-           transform: `translate(${fx}px, ${cx}px) scale(1.3)`,
+           transform: `translate(${ap}px, ${Bp}px) scale(1.3)`,
```

#### 28. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L403` → after: `L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L268) · [Before (L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L403)

```diff
-           transform: `translate(${rx.left}px, ${rx.top}px) scale(0.8)`,
+           transform: `translate(${Tp.left}px, ${Tp.top}px) scale(0.8)`,
```

#### 29. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L417` → after: `L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L282) · [Before (L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L417)

```diff
-         children: (0, lx.jsx)(qx.e, {
+         children: (0, Gp.jsx)(Xp.b, {
```

#### 30. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L423` → after: `L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L288) · [Before (L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L423)

```diff
-     var ex = Hx(30);
+     var Qp = gp(20);
```

#### 31. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L435` → after: `L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L300) · [Before (L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L435)

```diff
-       return null !== (Ex = Lx[xx.split(" ")[0]]) && void 0 !== Ex ? Ex : "#e07bff"
+       return null !== (op = hp[pp.split(" ")[0]]) && void 0 !== op ? op : "#e07bff"
```

#### 32. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L458` → after: `L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L323) · [Before (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L458)

```diff
-         this.ap()
+         this.Zl()
```

#### 33. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L473` → after: `L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L338) · [Before (L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L473)

```diff
-         Hx && this.ap()
+         gp && this.Zl()
```

#### 34. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L479-L483` → after: `L344-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L344-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L344-L348) · [Before (L479-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L479-L483)

```diff
-         }, ex.l.ap(mx, this.view)
-       }
-     }
-     var ix = Hx(1766),
-       zx = Hx(64541);
+         }, Qp.e.Zl(Ep, this.view)
+       }
+     }
+     var fp = gp(1946),
+       Kp = gp(65695);
```

#### 35. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L492` → after: `L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L357) · [Before (L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L492)

```diff
-         Kx(null !== (xx = null === (Hx = (0, zx.d)(Ex.slot)) || void 0 === Hx ? void 0 : Hx.getBoundingClientRect()) && void 0 !== xx ? xx : null)
+         Zp(null !== (pp = null === (gp = (0, Kp.e)(op.slot)) || void 0 === gp ? void 0 : gp.getBoundingClientRect()) && void 0 !== pp ? pp : null)
```

#### 36. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L518` → after: `L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L383) · [Before (L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L518)

```diff
-           const Bx = null !== (rx = null !== (vx = document.querySelector(".BottomMiddleElements")) && void 0 !== vx ? vx : document.querySelector(".InGameUi")) && void 0 !== rx ? rx : document.body;
+           const Op = null !== (Tp = null !== (zp = document.querySelector(".BottomMiddleElements")) && void 0 !== zp ? zp : document.querySelector(".InGameUi")) && void 0 !== Tp ? Tp : document.body;
```

#### 37. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L522` → after: `L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L387) · [Before (L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L522)

```diff
-           }), Hx = Bx), Kx((0, zx.d)(Ex))
+           }), gp = Op), Zp((0, Kp.e)(op))
```

#### 38. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L536` → after: `L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L401) · [Before (L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L536)

```diff
-       const Hx = (0, ix.j)(mx, Ex.getView());
+       const gp = (0, fp.h)(Ep, op.getView());
```

#### 39. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L547-L550` → after: `L412-L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L412-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L412-L421) · [Before (L547-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L547-L550)

```diff
-           localPlayerId: fx
-         } = Bx,
-         cx = null;
-       const Tx = new dx({
+         localPlayerId: ap
+       } = Op;
+       const Bp = new Vp.b({
+           wallet: !1,
+           mapImageDir: "luckyBedwars",
+           boardTitleKey: "mode_lucky",
+           noTierLossKey: "gearKeptItemsLost",
+           matchEvents: !0
+         }),
+         Ip = new rp({
```

#### 40. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L563` → after: `L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L434) · [Before (L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L563)

```diff
-           placeAgainstBeds: (0, vx.e)()
+           placeAgainstBeds: (0, zp.c)()
```

#### 41. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L566` → after: `L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L437) · [Before (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L566)

```diff
-           ox = xx, cx = (0, ux.O)((0, rx.createElement)(rx.Fragment, null, (0, rx.createElement)(kx), (0, rx.createElement)(sx, {
+           Dp = pp, Bp.open(Dp, (0, Tp.createElement)(Tp.Fragment, null, (0, Tp.createElement)(Hp), (0, Tp.createElement)(oo, {
```

#### 42. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L571-L575` → after: `L442-L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L442-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L442-L445) · [Before (L571-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L571-L575)

```diff
-           var xx;
-           null === (xx = cx) || void 0 === xx || xx()
-         },
-         zp: () => {
-           Tx.zp(), px.zp()
+           Bp.close()
+         },
+         Ll: () => {
+           Ip.Ll(), lp.Ll()
```

#### 43. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L578` → after: `L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L448) · [Before (L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L578)

```diff
-           "luckyGearUpgrade" === xx && px.Lp(Ex)
+           "luckyGearUpgrade" !== pp ? Bp.yl(pp, op) : lp.yl(op)
```

#### 44. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L595` → after: `L465-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L465-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L465-L468) · [Before (L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L595)

```diff
-   64172: (xx, Ex, Hx) => {
+   65695: (pp, op, gp) => {
+     function Zp(pp) {
+       return document.querySelector(`.HotBar [data-inven-idx="${pp}"]`)
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-murderMystery-murderMysteryClient.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-murderMystery-murderMysteryClient.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0e318eb54a6a14b05b02da4b91f26ddf562cdb4f5cb43a92813086fe4fe24da3)

#### 1. `bundles/bloxd.io/chunks/js/clientGame-murderMystery-murderMysteryClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0e318eb54a6a14b05b02da4b91f26ddf562cdb4f5cb43a92813086fe4fe24da3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0e318eb54a6a14b05b02da4b91f26ddf562cdb4f5cb43a92813086fe4fe24da3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-murderMystery-murderMysteryClient.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-murderMystery-murderMysteryClient.js#L4)

```diff
-   64623: (xx, Ex, Hx) => {
+   65787: (pp, op, gp) => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-ninetyNineNights-ninetyNineNightsClient.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-ninetyNineNights-ninetyNineNightsClient.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8c03526af80e1f08abc0c54d2f713d8f89979689c8cdb1bfde429767bdaa9e33)

#### 1. `bundles/bloxd.io/chunks/js/clientGame-ninetyNineNights-ninetyNineNightsClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8c03526af80e1f08abc0c54d2f713d8f89979689c8cdb1bfde429767bdaa9e33R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8c03526af80e1f08abc0c54d2f713d8f89979689c8cdb1bfde429767bdaa9e33) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-ninetyNineNights-ninetyNineNightsClient.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-ninetyNineNights-ninetyNineNightsClient.js#L4)

```diff
-   64632: (xx, Ex, Hx) => {
+   65792: (pp, op, gp) => {
```

#### 2. `bundles/bloxd.io/chunks/js/clientGame-ninetyNineNights-ninetyNineNightsClient.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8c03526af80e1f08abc0c54d2f713d8f89979689c8cdb1bfde429767bdaa9e33R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8c03526af80e1f08abc0c54d2f713d8f89979689c8cdb1bfde429767bdaa9e33) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-ninetyNineNights-ninetyNineNightsClient.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-ninetyNineNights-ninetyNineNightsClient.js#L8)

```diff
-     var Kx = Hx(30);
+     var Zp = gp(1401);
```

#### 3. `bundles/bloxd.io/chunks/js/clientGame-ninetyNineNights-ninetyNineNightsClient.js` (Changed code · before: `L16` → after: `L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8c03526af80e1f08abc0c54d2f713d8f89979689c8cdb1bfde429767bdaa9e33R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8c03526af80e1f08abc0c54d2f713d8f89979689c8cdb1bfde429767bdaa9e33) · [After (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-ninetyNineNights-ninetyNineNightsClient.js#L16) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-ninetyNineNights-ninetyNineNightsClient.js#L16)

```diff
-           Ex || "Workbench" !== rx.getMetaInfo(ox).rootName || Kx.l.ap("toggleMenu", "inventory|Workbench")
+           op || "Workbench" !== Tp.getMetaInfo(Dp).rootName || Zp.b.toggleDialog("inventory", "Workbench")
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (60 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d)

#### 1. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L4)

```diff
-   37679: (xx, Ex, Hx) => {
+   38592: (pp, op, gp) => {
```

#### 2. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L6-L10` → after: `L6-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L6-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L6-L11) · [Before (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L6-L10)

```diff
-       B: () => bx,
-       c: () => dx,
-       f: () => Sx,
-       g: () => jx,
-       h: () => Yx,
+       D: () => vp,
+       G: () => bp,
+       I: () => Ap,
+       d: () => rp,
+       e: () => Up,
+       i: () => Cp,
```

#### 3. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L12` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L13) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L12)

```diff
-       m: () => cx,
+       n: () => ap,
```

#### 4. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L17)

```diff
-       v: () => ax,
+       y: () => dp,
```

#### 5. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L20-L24` → after: `L20-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L20-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L20-L24) · [Before (L20-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L20-L24)

```diff
-     var Kx = Hx(76),
-       rx = Hx(4629),
-       vx = Hx(4149),
-       Bx = Hx(30),
-       ox = Hx(6116);
+     var Zp = gp(64),
+       Tp = gp(4870),
+       zp = gp(4344),
+       Op = gp(20),
+       Dp = gp(6386);
```

#### 6. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L31` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L31) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L31)

```diff
-       const [Ex] = (0, rx.d)(), [Hx, vx] = (0, Kx.useState)(!1);
+       const [op] = (0, Tp.c)(), [gp, zp] = (0, Zp.useState)(!1);
```

#### 7. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L34-L35` → after: `L34-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L34-L35) · [Before (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L34-L35)

```diff
-         const Ex = document.querySelector(`.${cx}`),
-           Hx = document.querySelector(`.${Tx}`),
+         const op = document.querySelector(`.${Bp}`),
+           gp = document.querySelector(`.${Ip}`),
```

#### 8. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L51` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L51) · [Before (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L51)

```diff
-     const Px = `.InGameUi .${cx}`,
+     const jp = `.InGameUi .${Bp}`,
```

#### 9. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L53-L54` → after: `L53-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L53-L54) · [Before (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L53-L54)

```diff
-       jx = `.InGameUi .${Tx}`,
-       Yx = `${jx} .${ox.d}`,
+       Cp = `.InGameUi .${Ip}`,
+       ip = `${Cp} .${Dp.b}`,
```

#### 10. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L71` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L71) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L71)

```diff
-         return xx.getBoundingClientRect().bottom > Ex.top && 0 !== (null === (Hx = xx.closest(`.${ox.h}-exit`)) || void 0 === Hx ? void 0 : Hx.getBoundingClientRect().height) && tx(xx, Ex)
+         return pp.getBoundingClientRect().bottom > op.top && 0 !== (null === (gp = pp.closest(`.${Dp.g}-exit`)) || void 0 === gp ? void 0 : gp.getBoundingClientRect().height) && Rp(pp, op)
```

#### 11. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L76` → after: `L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L76) · [Before (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L76)

```diff
-       return Array.from(xx.querySelectorAll(`:scope > .${ox.h} .NotificationToast`))
+       return Array.from(pp.querySelectorAll(`:scope > .${Dp.g} .NotificationToast`))
```

#### 12. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L105` → after: `L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L105) · [Before (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L105)

```diff
-           cx((Kx => Kx.top === xx && Kx.bottom === Ex && Kx.belowToasts === Hx ? Kx : {
+           Bp((Zp => Zp.top === pp && Zp.bottom === op && Zp.belowToasts === gp ? Zp : {
```

#### 13. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L114` → after: `L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L114) · [Before (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L114)

```diff
-           const rx = null !== (Hx = null === Ex || void 0 === Ex || null === (Kx = Ex.offsetParent) || void 0 === Kx ? void 0 : Kx.getBoundingClientRect().top) && void 0 !== Hx ? Hx : 0;
+           const Tp = null !== (gp = null === op || void 0 === op || null === (Zp = op.offsetParent) || void 0 === Zp ? void 0 : Zp.getBoundingClientRect().top) && void 0 !== gp ? gp : 0;
```

#### 14. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L127` → after: `L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L127) · [Before (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L127)

```diff
-                 Bx = null === (Ex = hx) || void 0 === Ex ? void 0 : Ex.closest(`.${px}`);
+                 Op = null === (op = bp) || void 0 === op ? void 0 : op.closest(`.${lp}`);
```

#### 15. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L141` → after: `L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L141) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L141)

```diff
-           Sx(ax(Math.max(null !== (Ex = null === Rx || void 0 === Rx ? void 0 : Rx.getBoundingClientRect().bottom) && void 0 !== Ex ? Ex : 0, ...dx.map((xx => xx.getBoundingClientRect().bottom)))), Bx, Tx)
+           Up(vp(Math.max(null !== (op = null === Sp || void 0 === Sp ? void 0 : Sp.getBoundingClientRect().bottom) && void 0 !== op ? op : 0, ...rp.map((pp => pp.getBoundingClientRect().bottom)))), Op, Ip)
```

#### 16. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L146` → after: `L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L146) · [Before (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L146)

```diff
-         const Ax = (0, Bx.p)(vx.h, Rx);
+         const Fp = (0, Op.f)(zp.f, Sp);
```

#### 17. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L156` → after: `L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L156) · [Before (L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L156)

```diff
-   64141: (xx, Ex, Hx) => {
+   65295: (pp, op, gp) => {
```

#### 18. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L158` → after: `L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L158) · [Before (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L158)

```diff
-       c: () => fx,
+       d: () => ap,
```

#### 19. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L160-L161` → after: `L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L160) · [Before (L160-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L160-L161)

```diff
-       i: () => ox,
-       l: () => cx,
+       j: () => Dp,
```

#### 20. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L164` → after: `L163-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L163-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L163-L164) · [Before (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L164)

```diff
-       o: () => Tx
+       o: () => bp,
+       r: () => Ip
```

#### 21. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L255` → after: `L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L255) · [Before (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L255)

```diff
-   64638: (xx, Ex, Hx) => {
+   65799: (pp, op, gp) => {
```

#### 22. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L259-L261` → after: `L259-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L259-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L259-L261) · [Before (L259-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L259-L261)

```diff
-     var Kx = Hx(76),
-       rx = Hx(4058),
-       vx = Hx(64643);
+     var Zp = gp(64),
+       Tp = gp(4273),
+       zp = gp(65803);
```

#### 23. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L270` → after: `L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L270) · [Before (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L270)

```diff
-         this.api = xx, this.cells = [], this.meshes = void 0, this.pulseMs = 0, this.shown = "", this.meshes = new vx.l(xx)
+         this.api = pp, this.cells = [], this.meshes = void 0, this.pulseMs = 0, this.shown = "", this.meshes = new zp.j(pp)
```

#### 24. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L279` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L279) · [Before (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L279)

```diff
-           Hx = new vx.j,
+           gp = new zp.i,
```

#### 25. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L285` → after: `L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L285) · [Before (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L285)

```diff
-         const rx = `${ox.indexOf(Ex)}|${Kx.join(",")}`;
+         const Tp = `${Dp.indexOf(op)}|${Zp.join(",")}`;
```

#### 26. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L292-L293` → after: `L292-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L292-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L292-L293) · [Before (L292-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L292-L293)

```diff
-     var cx = Hx(30),
-       Tx = Hx(64284);
+     var Bp = gp(20),
+       Ip = gp(65455);
```

#### 27. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L305` → after: `L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L305) · [Before (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L305)

```diff
-         null === this.holdTimeout ? (this.card = xx, cx.l.ap(px, xx, !0), "task" === xx[0] && xx[4] && (this.holdTimeout = setTimeout((() => {
+         null === this.holdTimeout ? (this.card = pp, Bp.e.Zl(lp, pp, !0), "task" === pp[0] && pp[4] && (this.holdTimeout = setTimeout((() => {
```

#### 28. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L315` → after: `L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L315) · [Before (L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L315)

```diff
-         cx.l.ap(hx, xx, !0)
+         Bp.e.Zl(bp, pp, !0)
```

#### 29. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L318` → after: `L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L318) · [Before (L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L318)

```diff
-         cx.l.ap(Px, xx, !0)
+         Bp.e.Zl(jp, pp, !0)
```

#### 30. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L329` → after: `L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L329) · [Before (L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L329)

```diff
-         (0, Tx.d)(Ex, !rx), rx && (0, Tx.b)(Ex, Math.round(100 * Kx.x) / 100, Math.round(100 * Kx.y) / 100)
+         (0, Ip.d)(op, !Tp), Tp && (0, Ip.c)(op, Math.round(100 * Zp.x) / 100, Math.round(100 * Zp.y) / 100)
```

#### 31. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L332-L335` → after: `L332-L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L332-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L332-L335) · [Before (L332-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L332-L335)

```diff
-     var jx = Hx(2557),
-       Yx = Hx(1766),
-       Sx = Hx(1391),
-       dx = Hx(1482);
+     var Cp = gp(2759),
+       ip = gp(1946),
+       Up = gp(1521),
+       rp = gp(1620);
```

#### 32. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L340` → after: `L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L340) · [Before (L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L340)

```diff
-       return (0, Yx.g)(hx, (() => {
+       return (0, ip.f)(bp, (() => {
```

#### 33. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L348` → after: `L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L348) · [Before (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L348)

```diff
-       })), (0, Yx.g)(Px, (xx => {
+       })), (0, ip.f)(jp, (pp => {
```

#### 34. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L359` → after: `L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L359) · [Before (L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L359)

```diff
-               "--ob-pop-drift": `${xx.driftRem}rem`
+               "--ob-pop-drift": `${pp.driftRem}rem`
```

#### 35. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L403` → after: `L403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L403) · [Before (L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L403)

```diff
-       } = (0, Sx.J)(), [vx, Bx, ox, fx] = Ex, cx = Object.hasOwn(ax, vx) ? rx(ax[vx]) : vx, Tx = (0, Kx.useRef)(Hx);
+       } = (0, Up.D)(), [zp, Op, Dp, ap] = op, Bp = Object.hasOwn(vp, zp) ? Tp(vp[zp]) : zp, Ip = (0, Zp.useRef)(gp);
```

#### 36. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L442` → after: `L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L442) · [Before (L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L442)

```diff
-               children: (0, dx.jsx)(jx.e, {
+               children: (0, rp.jsx)(Cp.b, {
```

#### 37. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L451` → after: `L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L451) · [Before (L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L451)

```diff
-               children: (0, dx.jsx)(jx.e, {
+               children: (0, rp.jsx)(Cp.b, {
```

#### 38. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L460` → after: `L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L460) · [Before (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L460)

```diff
-     var tx = Hx(1311),
+     var Rp = gp(1396),
```

#### 39. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L462` → after: `L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L462) · [Before (L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L462)

```diff
-       bx = Hx(37679);
+       Ap = gp(38592);
```

#### 40. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L505` → after: `L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L505) · [Before (L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L505)

```diff
-       const Hx = (0, Yx.j)(px, Ex.getCard());
+       const gp = (0, ip.h)(lp, op.getCard());
```

#### 41. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L540` → after: `L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L540) · [Before (L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L540)

```diff
-       } = (0, Sx.J)(), [px, hx] = (0, Kx.useState)(null), Px = (0, bx.z)(px);
+       } = (0, Up.D)(), [lp, bp] = (0, Zp.useState)(null), jp = (0, Ap.G)(lp);
```

#### 42. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L559` → after: `L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L559) · [Before (L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L559)

```diff
-             children: [(0, dx.jsx)(jx.e, {
+             children: [(0, rp.jsx)(Cp.b, {
```

#### 43. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L614` → after: `L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L614) · [Before (L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L614)

```diff
-               transform: `scaleX(${Kx>0?vx/Kx:0})`
+               transform: `scaleX(${Zp>0?zp/Zp:0})`
```

#### 44. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L669` → after: `L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L669) · [Before (L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L669)

```diff
-           Bx = xx, Tx = new fx(Bx), px = (0, rx.O)((0, Kx.createElement)(Kx.Fragment, null, (0, Kx.createElement)(nx, {
+           Op = pp, Ip = new ap(Op), lp = (0, Tp.Q)((0, Zp.createElement)(Zp.Fragment, null, (0, Zp.createElement)(sp, {
```

#### 45. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L682` → after: `L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L682) · [Before (L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L682)

```diff
-             null === (Hx = Tx) || void 0 === Hx || Hx.Lp(Ex)
+             null === (gp = Ip) || void 0 === gp || gp.yl(op)
```

#### 46. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L689` → after: `L689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L689) · [Before (L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L689)

```diff
-         zp: () => {
+         Ll: () => {
```

#### 47. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L710` → after: `L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L710) · [Before (L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L710)

```diff
-   64643: (xx, Ex, Hx) => {
+   65803: (pp, op, gp) => {
```

#### 48. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L713` → after: `L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L714) · [Before (L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L713)

```diff
-       g: () => fx,
+       f: () => Op,
```

#### 49. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L715-L716` → after: `L716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L716) · [Before (L715-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L715-L716)

```diff
-       j: () => cx,
-       l: () => Tx
+       j: () => Ip
```

#### 50. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L718-L719` → after: `L718-L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L718-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L718-L719) · [Before (L718-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L718-L719)

```diff
-     var Kx = Hx(64645),
-       rx = Hx(64141);
+     var Zp = gp(65810),
+       Tp = gp(65295);
```

#### 51. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L737` → after: `L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L737) · [Before (L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L737)

```diff
-         let Bx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Kx.d;
+         let Op = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Zp.e;
```

#### 52. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L786` → after: `L786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L786) · [Before (L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L786)

```diff
-           (0, rx.l)(xx, Ex, Kx, Hx.size + .01, .12)
+           (0, Tp.m)(pp, op, Zp, gp.size + .01, .12)
```

#### 53. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L827` → after: `L827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L827) · [Before (L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L827)

```diff
-   64284: (xx, Ex, Hx) => {
+   65455: (pp, op, gp) => {
```

#### 54. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L829` → after: `L829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L829) · [Before (L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L829)

```diff
-       b: () => Bx,
+       c: () => Op,
```

#### 55. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L850` → after: `L850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L850) · [Before (L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L850)

```diff
-       Kx.x === Ex && Kx.y === Hx || (Kx.x = Ex, Kx.y = Hx, xx.style.translate = `${Ex}vw ${Hx}vh`)
+       Zp.x === op && Zp.y === gp || (Zp.x = op, Zp.y = gp, pp.style.translate = `${op}vw ${gp}vh`)
```

#### 56. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L853` → after: `L853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L853) · [Before (L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L853)

```diff
-   64645: (xx, Ex, Hx) => {
+   65810: (pp, op, gp) => {
```

#### 57. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L855` → after: `L855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L855) · [Before (L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L855)

```diff
-       d: () => Bx,
+       e: () => Op,
```

#### 58. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L858-L860` → after: `L858-L860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L858-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L858-L860) · [Before (L858-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L858-L860)

```diff
-     var Kx = Hx(12047),
-       rx = Hx(12082),
-       vx = Hx(12101);
+     var Zp = gp(12357),
+       Tp = gp(12386),
+       zp = gp(12404);
```

#### 59. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L877` → after: `L877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L877) · [Before (L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L877)

```diff
-         sj: Ex,
+         nC: op,
```

#### 60. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L881-L882` → after: `L881-L882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L881-L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L881-L882) · [Before (L881-L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L881-L882)

```diff
-       } = Kx.h[xx];
-       return void 0 !== Ex ? Ex : "CentreCross" === Hx ? ox : null !== rx && void 0 !== rx && rx.startsWith("torch") ? px.halfblockPlacement === vx.e.side ? Tx[px.rot - 1] : px.halfblockPlacement === vx.e.top ? cx : fx : Bx
+       } = Zp.k[pp];
+       return void 0 !== op ? op : "CentreCross" === gp ? Dp : null !== Tp && void 0 !== Tp && Tp.startsWith("torch") ? lp.halfblockPlacement === zp.d.side ? Ip[lp.rot - 1] : lp.halfblockPlacement === zp.d.top ? Bp : ap : Op
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (240 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2)

#### 1. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4)

```diff
-   37310: (xx, Ex, Hx) => {
+   37784: (pp, op, gp) => {
```

#### 2. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L7-L9` → after: `L7-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L7-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L7-L9) · [Before (L7-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L7-L9)

```diff
-       f: () => Rx,
-       j: () => tx,
-       l: () => Zx
+       e: () => Sp,
+       h: () => Rp,
+       i: () => qp
```

#### 3. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L11` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L11) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L11)

```diff
-     var Kx = Hx(1311),
+     var Zp = gp(1396),
```

#### 4. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L13-L21` → after: `L13-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L13-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L13-L21) · [Before (L13-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L13-L21)

```diff
-       vx = Hx(76),
-       Bx = Hx(89),
-       ox = Hx(1676),
-       fx = Hx(1772),
-       cx = Hx(1670),
-       Tx = Hx(1497),
-       px = Hx(1391),
-       hx = Hx(37319),
-       Px = Hx(1482);
+       zp = gp(64),
+       Op = gp(79),
+       Dp = gp(1854),
+       ap = gp(1954),
+       Bp = gp(1847),
+       Ip = gp(1631),
+       lp = gp(1521),
+       bp = gp(37793),
+       jp = gp(1620);
```

#### 5. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L24-L26` → after: `L24-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L24-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L24-L26) · [Before (L24-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L24-L26)

```diff
-       const [Ex, Hx] = (0, vx.useState)((() => (0, hx.l)(xx)));
-       return (0, vx.useEffect)((() => (Hx((0, hx.l)(xx)), (0, hx.D)((() => {
-         Hx((0, hx.l)(xx))
+       const [op, gp] = (0, zp.useState)((() => (0, bp.p)(pp)));
+       return (0, zp.useEffect)((() => (gp((0, bp.p)(pp)), (0, bp.G)((() => {
+         gp((0, bp.p)(pp))
```

#### 6. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L45` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L45) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L45)

```diff
-       const Hx = (0, hx.o)(xx),
+       const gp = (0, bp.q)(pp),
```

#### 7. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L47` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L47) · [Before (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L47)

```diff
-       return !Hx.slice(Kx + 1).some((Ex => (0, hx.r)(xx, Ex)))
+       return !gp.slice(Zp + 1).some((op => (0, bp.u)(pp, op)))
```

#### 8. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L57` → after: `L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L57) · [Before (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L57)

```diff
-       const fx = Ex && (0, hx.q)(rx, vx),
+       const ap = op && (0, bp.t)(Tp, zp),
```

#### 9. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L59` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L59) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L59)

```diff
-         px = Bx ? Kx : Hx;
+         lp = Op ? Zp : gp;
```

#### 10. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L62` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L62) · [Before (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L62)

```diff
-         null === ox || void 0 === ox || ox(), (0, hx.p)(rx, vx)
+         null === Dp || void 0 === Dp || Dp(), (0, bp.s)(Tp, zp)
```

#### 11. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L64-L65` → after: `L64-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L64-L65) · [Before (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L64-L65)

```diff
-         (0, hx.j)(rx)
-       }), (0, Tx.t)("popup", null !== px && void 0 !== px ? px : Hx, Px, Ex && null !== px, null, fx ? void 0 : "controller:menusSkipTutorial")
+         (0, bp.l)(Tp)
+       }), (0, Ip.p)("popup", null !== lp && void 0 !== lp ? lp : gp, jp, op && null !== lp, null, ap ? void 0 : "controller:menusSkipTutorial")
```

#### 12. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L78` → after: `L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L78) · [Before (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L78)

```diff
-       } = (0, px.J)(), ox = Sx(Ex, Hx);
+       } = (0, lp.D)(), Dp = Up(op, gp);
```

#### 13. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L85` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L85) · [Before (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L85)

```diff
-           children: [(0, hx.q)(Ex, Hx) && (0, Px.jsx)(fx.i, {
+           children: [(0, bp.t)(op, gp) && (0, jp.jsx)(ap.f, {
```

#### 14. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L88` → after: `L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L88) · [Before (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L88)

```diff
-               null === vx || void 0 === vx || vx(), (0, hx.p)(Ex, Hx)
+               null === zp || void 0 === zp || zp(), (0, bp.s)(op, gp)
```

#### 15. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L91` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L91) · [Before (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L91)

```diff
-           }), !rx && (0, Px.jsx)(fx.f, {
+           }), !Tp && (0, jp.jsx)(ap.d, {
```

#### 16. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L98` → after: `L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L98) · [Before (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L98)

```diff
-           }), !ox && (0, Px.jsx)(fx.i, {
+           }), !Dp && (0, jp.jsx)(ap.f, {
```

#### 17. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L101` → after: `L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L101) · [Before (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L101)

```diff
-               (0, hx.j)(Ex)
+               (0, bp.l)(op)
```

#### 18. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L172` → after: `L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L172) · [Before (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L172)

```diff
-       } = (0, ox.c)({
+       } = (0, Dp.d)({
```

#### 19. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L232` → after: `L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L232) · [Before (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L232)

```diff
-       }), (0, cx.l)())
+       }), (0, Bp.i)())
```

#### 20. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L273` → after: `L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L273) · [Before (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L273)

```diff
-       }), (0, cx.l)()) : null
+       }), (0, Bp.i)()) : null
```

#### 21. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L276` → after: `L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L276) · [Before (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L276)

```diff
-   64643: (xx, Ex, Hx) => {
+   65803: (pp, op, gp) => {
```

#### 22. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L279` → after: `L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L280) · [Before (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L279)

```diff
-       g: () => fx,
+       f: () => Op,
```

#### 23. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L281-L282` → after: `L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L282) · [Before (L281-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L281-L282)

```diff
-       j: () => cx,
-       l: () => Tx
+       j: () => Ip
```

#### 24. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L284-L285` → after: `L284-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L284-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L284-L285) · [Before (L284-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L284-L285)

```diff
-     var Kx = Hx(64645),
-       rx = Hx(64141);
+     var Zp = gp(65810),
+       Tp = gp(65295);
```

#### 25. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L303` → after: `L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L303) · [Before (L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L303)

```diff
-         let Bx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Kx.d;
+         let Op = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Zp.e;
```

#### 26. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L352` → after: `L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L352) · [Before (L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L352)

```diff
-           (0, rx.l)(xx, Ex, Kx, Hx.size + .01, .12)
+           (0, Tp.m)(pp, op, Zp, gp.size + .01, .12)
```

#### 27. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L393` → after: `L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L393) · [Before (L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L393)

```diff
-   64647: (xx, Ex, Hx) => {
+   65819: (pp, op, gp) => {
```

#### 28. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L399-L405` → after: `L399-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L399-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L399-L405) · [Before (L399-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L399-L405)

```diff
-     var vx = Hx(76),
-       Bx = Hx(4058),
-       ox = Hx(25),
-       fx = Hx(1766),
-       cx = Hx(2407),
-       Tx = Hx(1391),
-       px = Hx(1311),
+     var zp = gp(64),
+       Op = gp(4273),
+       Dp = gp(18),
+       ap = gp(1946),
+       Bp = gp(2573),
+       Ip = gp(1521),
+       lp = gp(1396),
```

#### 29. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L407-L414` → after: `L407-L414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L407-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L407-L414) · [Before (L407-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L407-L414)

```diff
-       Px = Hx(1987),
-       Zx = Hx(41114),
-       jx = Hx(40687),
-       Yx = Hx(1700),
-       Sx = Hx(2557),
-       dx = Hx(2398),
-       Gx = Hx(5873),
-       ux = Hx(2185);
+       jp = gp(2147),
+       qp = gp(41879),
+       Cp = gp(41491),
+       ip = gp(1875),
+       Up = gp(2759),
+       rp = gp(2561),
+       dp = gp(6170),
+       Vp = gp(2348);
```

#### 30. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L423` → after: `L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L423) · [Before (L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L423)

```diff
-     var tx = Hx(30);
+     var Rp = gp(20);
```

#### 31. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L513` → after: `L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L513) · [Before (L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L513)

```diff
-       return null !== (Ex = wx.get(xx)) && void 0 !== Ex ? Ex : null
+       return null !== (op = Jp.get(pp)) && void 0 !== op ? op : null
```

#### 32. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L577` → after: `L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L577) · [Before (L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L577)

```diff
-           this.placement.stop(), this.Dp(this.openedOffered ? "journal_offered" : "journal_opened"), this.openedOffered = !1
+           this.placement.stop(), this.bl(this.openedOffered ? "journal_offered" : "journal_opened"), this.openedOffered = !1
```

#### 33. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L579` → after: `L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L579) · [Before (L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L579)

```diff
-           this.placement.start(xx), (0, Bx.n)()
+           this.placement.start(pp), (0, Op.l)()
```

#### 34. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L591` → after: `L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L591) · [Before (L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L591)

```diff
-         this.pages = Xx(Ex, Hx), tx.l.ap(qx, this.pages, !0)
+         this.pages = Mp(op, gp), Rp.e.Zl(np, this.pages, !0)
```

#### 35. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L595` → after: `L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L595) · [Before (L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L595)

```diff
-         this.openRequested = Ex, this.zp()
+         this.openRequested = op, this.Ll()
```

#### 36. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L599` → after: `L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L599) · [Before (L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L599)

```diff
-         null === xx || ox.d.get("loadingOverlayVisible") || (this.openRequested = null, null === this.pages || (0, Px.r)() || (0, ux.isTypingInInput)() || null !== this.placement.getView() || (this.openedOffered = xx, (0, Bx.D)()))
+         null === pp || Dp.b.get("loadingOverlayVisible") || (this.openRequested = null, null === this.pages || (0, jp.r)() || (0, Vp.isTypingInInput)() || null !== this.placement.getView() || (this.openedOffered = pp, (0, Op.E)()))
```

#### 37. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L608` → after: `L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L608) · [Before (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L608)

```diff
-     var Vx = Hx(1482);
+     var mp = gp(1620);
```

#### 38. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L615` → after: `L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L615) · [Before (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L615)

```diff
-       const Hx = (0, fx.j)(qx, Ex.getPages()),
+       const gp = (0, ap.h)(np, op.getPages()),
```

#### 39. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L618` → after: `L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L618) · [Before (L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L618)

```diff
-         } = (0, ox.j)(["isTouchScreen"]),
+         } = (0, Dp.m)(["isTouchScreen"]),
```

#### 40. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L621` → after: `L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L621) · [Before (L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L621)

```diff
-         } = (0, Tx.J)(),
+         } = (0, Ip.D)(),
```

#### 41. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L625-L626` → after: `L625-L626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L625-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L625-L626) · [Before (L625-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L625-L626)

```diff
-         (0, Px.R)(xx, !0, Bx.D)
-       })), null === Hx ? null : (0, Vx.jsx)(jx.g, {
+         (0, jp.X)(pp, !0, Op.E)
+       })), null === gp ? null : (0, mp.jsx)(Cp.f, {
```

#### 42. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L636` → after: `L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L636) · [Before (L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L636)

```diff
-             onClick: Bx.D,
+             onClick: Op.E,
```

#### 43. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L639` → after: `L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L639) · [Before (L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L639)

```diff
-               children: (0, Vx.jsx)(Sx.e, {
+               children: (0, mp.jsx)(Up.b, {
```

#### 44. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L646` → after: `L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L646) · [Before (L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L646)

```diff
-             }), "openJournal" === cx.hint && (0, Vx.jsx)(Yx.c, {
+             }), "openJournal" === Bp.hint && (0, mp.jsx)(ip.e, {
```

#### 45. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L654` → after: `L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L654) · [Before (L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L654)

```diff
-     var yx = Hx(12047);
+     var Gp = gp(12357);
```

#### 46. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L685` → after: `L685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L685) · [Before (L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L685)

```diff
-         return `r${xx}|m${Number(Ex)}`
+         return `r${pp}|m${Number(op)}`
```

#### 47. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L719` → after: `L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L719) · [Before (L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L719)

```diff
-         const [, Px, Zx] = null !== (rx = Jx.exec(px)) && void 0 !== rx ? rx : [];
+         const [, jp, qp] = null !== (Tp = Yp.exec(lp)) && void 0 !== Tp ? Tp : [];
```

#### 48. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L722` → after: `L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L722) · [Before (L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L722)

```diff
-           hx = null !== (jx = null === (Yx = vx[`${Tx}|meta|${[Mx.split("").filter(((xx,Ex)=>Px.split("").some((xx=>{const Hx=Mx.indexOf(xx);return((Kx?3-Hx:Hx)+Bx)%4===Ex})))).join(""),Zx].filter(Boolean).join("|")}`]) || void 0 === Yx ? void 0 : Yx.id) && void 0 !== jx ? jx : o … [truncated]
+           bp = null !== (Cp = null === (ip = zp[`${Ip}|meta|${[Hp.split("").filter(((pp,op)=>jp.split("").some((pp=>{const gp=Hp.indexOf(pp);return((Zp?3-gp:gp)+Op)%4===op})))).join(""),qp].filter(Boolean).join("|")}`]) || void 0 === ip ? void 0 : ip.id) && void 0 !== Cp ? Cp : D … [truncated]
```

#### 49. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L725` → after: `L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L725) · [Before (L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L725)

```diff
-           var Sx, dx;
+           var Up, rp, dp;
```

#### 50. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L727-L728` → after: `L727-L728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L727-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L727-L728) · [Before (L727-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L727-L728)

```diff
-           let Ex = px.replace(`rot${cx}`, `rot${xx}`);
-           Kx && fx.stairsCorner && (Ex = Ex.replace(/(Left|Right)$/, (xx => "Left" === xx ? "Right" : "Left"))), Kx && "Chest" === Tx && (Ex = Ex.replace(/\|(left|right)$/, ((xx, Ex) => "left" === Ex ? "|right" : "|left")));
+           let op = lp.replace(`rot${Bp}`, `rot${pp}`);
+           Zp && ap.stairsCorner && (op = op.replace(/(Left|Right)$/, (pp => "Left" === pp ? "Right" : "Left"))), Zp && "Chest" === Ip && (op = op.replace(/\|(left|right)$/, ((pp, op) => "left" === op ? "|right" : "|left"))), Zp && "door" === (null === (Up = zp[Ip]) || void 0 ===  … [truncated]
```

#### 51. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L732` → after: `L732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L732) · [Before (L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L732)

```diff
-             Ex = `${rx[1]}|${xx.join("")}`
+             op = `${Tp[1]}|${pp.join("")}`
```

#### 52. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L734-L735` → after: `L734-L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L734-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L734-L735) · [Before (L734-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L734-L735)

```diff
-           const Bx = `${Tx}|${Ex}`;
-           if (hx = null !== (Sx = null === (dx = vx[Bx]) || void 0 === dx ? void 0 : dx.id) && void 0 !== Sx ? Sx : null, null === hx) {
+           const Op = `${Ip}|${op}`;
+           if (bp = null !== (rp = null === (dp = zp[Op]) || void 0 === dp ? void 0 : dp.id) && void 0 !== rp ? rp : null, null === bp) {
```

#### 53. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L749-L750` → after: `L749-L750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L749-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L749-L750) · [Before (L749-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L749-L750)

```diff
-       const vx = rx ? Ex : xx;
-       return null === Kx ? vx : Kx - vx
+       const zp = Tp ? op : pp;
+       return null === Zp ? zp : Zp - zp
```

#### 54. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L758-L759` → after: `L758-L759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L758-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L758-L759) · [Before (L758-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L758-L759)

```diff
-       const vx = rx ? xx : Ex;
-       return null === Kx ? vx : Kx - vx
+       const zp = Tp ? pp : op;
+       return null === Zp ? zp : Zp - zp
```

#### 55. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L826` → after: `L826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L826) · [Before (L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L826)

```diff
-       const Hx = `${xx}|${Ex}`;
+       const gp = `${pp}|${op}`;
```

#### 56. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L850` → after: `L850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L850) · [Before (L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L850)

```diff
-               throw new Error(`Invalid rotation: ${xx}`)
+               throw new Error(`Invalid rotation: ${pp}`)
```

#### 57. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L857` → after: `L857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L857) · [Before (L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L857)

```diff
-         }(Ex, fx, cx), px = mx.for(yx.h), hx = vx.map((xx => (0, yx.e)(px.turnBlockId((0, yx.l)(xx), Ex, !1)))), Px = [];
+         }(op, ap, Bp), lp = Qp.for(Gp.k), bp = zp.map((pp => (0, Gp.h)(lp.turnBlockId((0, Gp.m)(pp), op, !1)))), jp = [];
```

#### 58. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L891` → after: `L891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L891) · [Before (L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L891)

```diff
-             Kx[Ex[1]] = (null !== (Hx = Kx[Ex[1]]) && void 0 !== Hx ? Hx : 0) + 1
+             Zp[op[1]] = (null !== (gp = Zp[op[1]]) && void 0 !== gp ? gp : 0) + 1
```

#### 59. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L912` → after: `L912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L912) · [Before (L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L912)

```diff
-         this.shown = xx, this.topOpen = 0, null === xx && this.ap(null)
+         this.shown = pp, this.topOpen = 0, null === pp && this.Zl(null)
```

#### 60. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L916` → after: `L916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L916) · [Before (L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L916)

```diff
-         null !== Kx && (xx >= Ex && (this.topOpen = Hx), this.ap(sx(Kx.id, Ex - Kx.y, xx >= Ex ? Hx : this.topOpen + Hx)))
+         null !== Zp && (pp >= op && (this.topOpen = gp), this.Zl(po(Zp.id, op - Zp.y, pp >= op ? gp : this.topOpen + gp)))
```

#### 61. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L920` → after: `L920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L920) · [Before (L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L920)

```diff
-         (null === xx || void 0 === xx ? void 0 : xx.id) === (null === Ex || void 0 === Ex ? void 0 : Ex.id) && (null === xx || void 0 === xx ? void 0 : xx.filled) === (null === Ex || void 0 === Ex ? void 0 : Ex.filled) && (null === xx || void 0 === xx ? void 0 : xx.total) === (nu … [truncated]
+         (null === pp || void 0 === pp ? void 0 : pp.id) === (null === op || void 0 === op ? void 0 : op.id) && (null === pp || void 0 === pp ? void 0 : pp.filled) === (null === op || void 0 === op ? void 0 : op.filled) && (null === pp || void 0 === pp ? void 0 : pp.total) === (nu … [truncated]
```

#### 62. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L934` → after: `L934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L934) · [Before (L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L934)

```diff
-         this.plot = xx, tx.l.ap(EE, xx, !0)
+         this.plot = pp, Rp.e.Zl(go, pp, !0)
```

#### 63. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L940` → after: `L940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L940) · [Before (L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L940)

```diff
-         this.guide = xx, tx.l.ap(HE, xx, !0)
+         this.guide = pp, Rp.e.Zl(Zo, pp, !0)
```

#### 64. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L943` → after: `L943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L943) · [Before (L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L943)

```diff
-         tx.l.ap(KE, void 0, !0)
+         Rp.e.Zl(To, void 0, !0)
```

#### 65. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L946-L949` → after: `L946-L949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L946-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L946-L949) · [Before (L946-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L946-L949)

```diff
-     var vE = Hx(1497),
-       BE = Hx(64578),
-       oE = Hx(37310),
-       fE = Hx(1803);
+     var Oo = gp(1631),
+       Do = gp(65739),
+       ao = gp(37784),
+       Bo = gp(1977);
```

#### 66. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L958` → after: `L958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L958) · [Before (L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L958)

```diff
-       } = (0, Tx.J)();
+       } = (0, Ip.D)();
```

#### 67. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L962` → after: `L962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L962) · [Before (L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L962)

```diff
-         ...(0, fE.f)(Ex, "pointerup"),
+         ...(0, Bo.h)(op, "pointerup"),
```

#### 68. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L976-L977` → after: `L976-L977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L976-L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L976-L977) · [Before (L976-L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L976-L977)

```diff
-       } = (0, Tx.J)(), ox = (0, vx.useRef)(Ex);
-       return ox.current = Ex, (0, vE.t)("popup", ox, null === Kx ? null : Kx.onSkip, null !== Kx, null, "controller:menusSkipTutorial"), (0, Vx.jsxs)(oE.f, {
+       } = (0, Ip.D)(), Dp = (0, zp.useRef)(op);
+       return Dp.current = op, (0, Oo.p)("popup", Dp, null === Zp ? null : Zp.onSkip, null !== Zp, null, "controller:menusSkipTutorial"), (0, mp.jsxs)(ao.e, {
```

#### 69. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1018` → after: `L1018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1018) · [Before (L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1018)

```diff
-           children: (0, Vx.jsx)(Yx.c, {
+           children: (0, mp.jsx)(ip.e, {
```

#### 70. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1048` → after: `L1048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1048) · [Before (L1048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1048)

```diff
-               transform: `scaleX(${Kx/Hx})`
+               transform: `scaleX(${Zp/gp})`
```

#### 71. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1065` → after: `L1065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1065) · [Before (L1065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1065)

```diff
-       } = (0, Tx.J)(), {
+       } = (0, Ip.D)(), {
```

#### 72. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1067` → after: `L1067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1067) · [Before (L1067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1067)

```diff
-       } = (0, ox.j)(["isTouchScreen"]), vx = Ex.filled < 5;
+       } = (0, Dp.m)(["isTouchScreen"]), zp = op.filled < 5;
```

#### 73. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1074` → after: `L1074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1074) · [Before (L1074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1074)

```diff
-             children: (0, Vx.jsx)(Yx.c, {
+             children: (0, mp.jsx)(ip.e, {
```

#### 74. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1079` → after: `L1079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1079) · [Before (L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1079)

```diff
-         }), (0, Vx.jsx)(jx.g, {
+         }), (0, mp.jsx)(Cp.f, {
```

#### 75. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1097` → after: `L1097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1097) · [Before (L1097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1097)

```diff
-       const Ex = cx.v["alt-fire"][0];
+       const op = Bp.x["alt-fire"][0];
```

#### 76. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1099` → after: `L1099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1099) · [Before (L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1099)

```diff
-         key: (0, cx.l)(Ex)
+         key: (0, Bp.k)(op)
```

#### 77. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1106` → after: `L1106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1106) · [Before (L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1106)

```diff
-         children: (0, Vx.jsx)(Yx.c, {
+         children: (0, mp.jsx)(ip.e, {
```

#### 78. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1112-L1121` → after: `L1112-L1123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1112-L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1112-L1123) · [Before (L1112-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1112-L1121)

```diff
-     var YE = Hx(1513),
-       SE = Hx(4921),
-       dE = Hx(44395),
-       GE = Hx(43483),
-       uE = Hx(43255),
-       aE = Hx(40932),
-       RE = Hx(12090),
-       tE = Hx(12104),
-       AE = Hx(468),
-       bE = Hx(43160);
+     var ro = gp(1401),
+       Vo = gp(1415),
+       vo = gp(1662),
+       So = gp(5196),
+       Ro = gp(45343),
+       Fo = gp(44424),
+       Ao = gp(44184),
+       yo = gp(41740),
+       so = gp(12389),
+       Jo = gp(12413),
+       Lo = gp(441),
+       ko = gp(44092);
```

#### 79. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1142` → after: `L1144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1144) · [Before (L1142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1142)

```diff
-       nE = [...aE.b.blockRemoveActionRoots, ...uE.d, ...RE.h, "Board", "Code Block", "Custom Lobby Block"],
+       no = [...yo.e.blockRemoveActionRoots, ...Ao.d, ...so.i, "Board", "Code Block", "Custom Lobby Block"],
```

#### 80. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1149` → after: `L1151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1151) · [Before (L1149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1149)

```diff
-           Ex = Math.max(...xx.map((xx => yx.h[xx].id))) + 1,
+           op = Math.max(...pp.map((pp => Gp.k[pp].id))) + 1,
```

#### 81. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1169` → after: `L1171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1171) · [Before (L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1169)

```diff
-           } = yx.h[hx];
+           } = Gp.k[bp];
```

#### 82. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1175` → after: `L1177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1177) · [Before (L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1175)

```diff
-             Kx[xx] = cx(`${Ex.rootName}|rot${Hx?Ex.rot%4+1:Ex.rot}|${Ex.halfblockPlacement}|${Zx.replace("Right","Left")}`)
+             Zp[pp] = Bp(`${op.rootName}|rot${gp?op.rot%4+1:op.rot}|${op.halfblockPlacement}|${qp.replace("Right","Left")}`)
```

#### 83. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1177` → after: `L1179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1179) · [Before (L1177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1177)

```diff
-           rx[xx] = Px ? 1 : 0, vx[xx] = fx || null !== Ex.open || hx in bE.e || Tx.has(Ex.rootName) || void 0 !== (0, uE.e)(Ex.rootName) ? 1 : 0;
+           Tp[pp] = jp ? 1 : 0, zp[pp] = ap || null !== op.open || bp in ko.c || Ip.has(op.rootName) || void 0 !== (0, Ao.g)(op.rootName) ? 1 : 0;
```

#### 84. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1181` → after: `L1183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1183) · [Before (L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1181)

```diff
-           Bx[xx] = null !== Ex.open || uE.d.includes(jx) || jx.includes("Bookshelf") || jx.includes("Mailbox") ? 1 : 0, ox[xx] = null !== (px = (0, GE.f)(xx)) && void 0 !== px ? px : jx
+           Op[pp] = null !== op.open || Ao.d.includes(Cp) || Cp.includes("Bookshelf") || Cp.includes("Mailbox") ? 1 : 0, Dp[pp] = null !== (lp = (0, Fo.h)(pp)) && void 0 !== lp ? lp : Cp
```

#### 85. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1195` → after: `L1197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1197) · [Before (L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1195)

```diff
-       return Object.keys(yx.h).filter((xx => yx.h[xx].name === xx))
+       return Object.keys(Gp.k).filter((pp => Gp.k[pp].name === pp))
```

#### 86. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1200` → after: `L1202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1202) · [Before (L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1200)

```diff
-       const Hx = yx.h[xx],
+       const gp = Gp.k[pp],
```

#### 87. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1205-L1207` → after: `L1207-L1209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1207-L1209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1207-L1209) · [Before (L1205-L1207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1205-L1207)

```diff
-         [, ...vx] = (null !== (Ex = Hx.rootMetaDesc) && void 0 !== Ex ? Ex : xx).split("|"),
-         Bx = vx.filter((xx => !("meta" === xx || wE.test(xx) || (0, tE.v)(Hx) && /^[nesw]+$/.test(xx) || "single" === xx && !0 === yx.h[Kx].connectedTexture || RE.h.includes(Kx) && /^[lrud]+$/.test(xx) || AE.y.includes(Kx) && /^(left|right)$/.test(xx))));
-       return [Kx, ...Bx].map((xx => "fenceGate" === Hx.model && xx === `rot${rx}` ? "rot" + ((rx - 1) % 2 + 1) : xx)).join("|")
+         [, ...zp] = (null !== (op = gp.rootMetaDesc) && void 0 !== op ? op : pp).split("|"),
+         Op = zp.filter((pp => !("meta" === pp || Xo.test(pp) || (0, Jo.w)(gp) && /^[nesw]+$/.test(pp) || "single" === pp && !0 === Gp.k[Zp].connectedTexture || so.i.includes(Zp) && /^[lrud]+$/.test(pp) || Lo.B.includes(Zp) && /^(left|right)$/.test(pp))));
+       return [Zp, ...Op].map((pp => "fenceGate" === gp.model && pp === `rot${Tp}` ? "rot" + ((Tp - 1) % 2 + 1) : pp)).join("|")
```

#### 88. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1227` → after: `L1229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1229) · [Before (L1227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1227)

```diff
-       return QE.get(yx.h[xx].meta.rootName)
+       return Mo.get(Gp.k[pp].meta.rootName)
```

#### 89. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1229-L1230` → after: `L1231-L1232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1231-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1231-L1232) · [Before (L1229-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1229-L1230)

```diff
-     var yE = Hx(64645),
-       UE = Hx(873);
+     var Yo = gp(65810),
+       xo = gp(937);
```

#### 90. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1236` → after: `L1238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1238) · [Before (L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1236)

```diff
-         const Ex = UE.f.lp;
+         const op = xo.e.dl;
```

#### 91. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1263` → after: `L1265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1265) · [Before (L1263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1263)

```diff
-     var ME = Hx(64643);
+     var Eo = gp(65803);
```

#### 92. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1288` → after: `L1290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1290) · [Before (L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1288)

```diff
-         Ex.set(Bx, (null !== (Hx = Ex.get(Bx)) && void 0 !== Hx ? Hx : 0) + 1)
+         op.set(Op, (null !== (gp = op.get(Op)) && void 0 !== gp ? gp : 0) + 1)
```

#### 93. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1330` → after: `L1332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1332) · [Before (L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1330)

```diff
-           const Bx = null !== (Ex = null === (Hx = this.placing) || void 0 === Hx ? void 0 : Hx.rotation) && void 0 !== Ex ? Ex : 0,
+           const Op = null !== (op = null === (gp = this.placing) || void 0 === gp ? void 0 : gp.rotation) && void 0 !== op ? op : 0,
```

#### 94. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1334` → after: `L1336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1336) · [Before (L1334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1334)

```diff
-             fx = this.api.kG(this.localPlayerId),
+             ap = this.api.kS(this.localPlayerId),
```

#### 95. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1360` → after: `L1362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1362) · [Before (L1360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1360)

```diff
-             }(this.api, ox, fx, this.camera.forward)) && void 0 !== vx ? vx : this.cornerOnTarget(ox)) && void 0 !== Kx ? Kx : [Math.floor(fx[0]) + 2, Math.floor(fx[2])];
+             }(this.api, Dp, ap, this.camera.forward)) && void 0 !== zp ? zp : this.cornerOnTarget(Dp)) && void 0 !== Zp ? Zp : [Math.floor(ap[0]) + 2, Math.floor(ap[2])];
```

#### 96. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1415` → after: `L1417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1417) · [Before (L1415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1415)

```diff
-           xx.waiting || (xx.blocked ? this.ap({
+           pp.waiting || (pp.blocked ? this.Zl({
```

#### 97. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1443` → after: `L1445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1445) · [Before (L1443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1443)

```diff
-         }, this.chunkWatch = new kE(xx), this.meshes = new ME.l(xx)
+         }, this.chunkWatch = new Qo(pp), this.meshes = new Eo.j(pp)
```

#### 98. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1450` → after: `L1452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1452) · [Before (L1450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1450)

```diff
-         null !== xx && (null !== xx.sent && !xx.sent.timedOut && performance.now() - xx.sent.atMs > dE.c ? (xx.sent.timedOut = !0, this.update()) : (this.followPlayerLevel(xx) || this.chunkWatch.changed() || this.view.settled !== zE(xx, this.view.blocked)) && this.update())
+         null !== pp && (null !== pp.sent && !pp.sent.timedOut && performance.now() - pp.sent.atMs > Ro.b ? (pp.sent.timedOut = !0, this.update()) : (this.followPlayerLevel(pp) || this.chunkWatch.changed() || this.view.settled !== og(pp, this.view.blocked)) && this.update())
```

#### 99. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1483` → after: `L1485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1485) · [Before (L1483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1483)

```diff
-         const [Ex, Hx, Kx] = this.api.kG(this.localPlayerId);
+         const [op, gp, Zp] = this.api.kS(this.localPlayerId);
```

#### 100. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1524` → after: `L1526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1526) · [Before (L1524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1524)

```diff
-         this.placing = null, this.meshes.dispose(), this.ap(null)
+         this.placing = null, this.meshes.dispose(), this.Zl(null)
```

#### 101. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1532` → after: `L1534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1534) · [Before (L1532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1532)

```diff
-         } = this.placing, rx = new ME.j, vx = [];
+         } = this.placing, Tp = new Eo.i, zp = [];
```

#### 102. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1545` → after: `L1547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1547) · [Before (L1545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1545)

```diff
-           Bx ||= fx, ox += Tx ? 1 : 0, fx || Tx ? rx.add(xx, Ex, Kx, ME.g, ME.d) : rx.add(xx, Ex, Kx, lE(hx), WE, (0, yE.g)(hx))
+           Op ||= ap, Dp += Ip ? 1 : 0, ap || Ip ? Tp.add(pp, op, Zp, Eo.d, Eo.c) : Tp.add(pp, op, Zp, uo(bp), No, (0, Yo.g)(bp))
```

#### 103. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1551` → after: `L1553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1553) · [Before (L1551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1551)

```diff
-         (null === fx || void 0 === fx ? void 0 : fx.id) === xx && fx.blocked === Bx && fx.toClear === ox && fx.waiting === cx && fx.refusals === Kx && fx.settled === Tx || this.ap({
+         (null === ap || void 0 === ap ? void 0 : ap.id) === pp && ap.blocked === Op && ap.toClear === Dp && ap.waiting === Bp && ap.refusals === Zp && ap.settled === Ip || this.Zl({
```

#### 104. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1561` → after: `L1563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1563) · [Before (L1561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1561)

```diff
-         this.view = xx, tx.l.ap(OE, xx, !0)
+         this.view = pp, Rp.e.Zl(Ko, pp, !0)
```

#### 105. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1579` → after: `L1581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1581) · [Before (L1579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1579)

```diff
-     var CE = Hx(6404);
+     var Zg = gp(6651);
```

#### 106. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1631` → after: `L1633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1633) · [Before (L1631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1631)

```diff
-       return null === (0, fx.j)(OE, Ex.getView()) ? null : (0, Vx.jsx)(HH, {
+       return null === (0, ap.h)(Ko, op.getView()) ? null : (0, mp.jsx)(Dg, {
```

#### 107. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1640` → after: `L1642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1642) · [Before (L1640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1640)

```diff
-       (0, CE.b)(!0, !0, xH);
+       (0, Zg.d)(!0, !0, zg);
```

#### 108. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1685` → after: `L1687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1687) · [Before (L1685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1685)

```diff
-       return (0, YE.n)().some((xx => xx !== YE.b && xx !== xH))
+       return (0, vo.w)().some((pp => pp !== vo.f && pp !== zg))
```

#### 109. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1699` → after: `L1701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1701) · [Before (L1699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1699)

```diff
-       } = (0, Tx.J)(), {
+       } = (0, Ip.D)(), {
```

#### 110. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1701` → after: `L1703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1703) · [Before (L1701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1701)

```diff
-       } = (0, ox.j)(["isTouchScreen"]), Px = (0, fx.j)(HE, Ex.getGuide()), Zx = (0, fx.j)(EE, Ex.getPlot()), jx = (0, fx.j)(Nx, Kx.get()), Yx = function(xx) {
+       } = (0, Dp.m)(["isTouchScreen"]), jp = (0, ap.h)(Zo, op.getGuide()), qp = (0, ap.h)(go, op.getPlot()), Cp = (0, ap.h)(Kp, Zp.get()), ip = function(pp) {
```

#### 111. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1706` → after: `L1706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1706) · [Before (L1706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1706)

```diff
-         } = (0, ox.j)(["openInGameMenuName", "openEverythingMenuName", "loadingOverlayVisible"]), rx = (0, SE.b)(), [Bx, cx] = (0, vx.useState)(rH);
+         } = (0, Dp.m)(["loadingOverlayVisible"]), gp = (0, ro.h)(), Zp = (0, So.c)(), [Tp, Op] = (0, zp.useState)(Bg);
```

#### 112. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1712-L1713` → after: `L1712-L1713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1712-L1713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1712-L1713) · [Before (L1712-L1713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1712-L1713)

```diff
-           const Ex = (0, YE.j)(xx),
-             Hx = (0, YE.i)(xx);
+           const op = (0, vo.u)(pp),
+             gp = (0, vo.r)(pp);
```

#### 113. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1718-L1719` → after: `L1718-L1719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1718-L1719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1718-L1719) · [Before (L1718-L1719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1718-L1719)

```diff
-         const Tx = (0, fx.j)(OE, xx.getView()),
-           px = "clientGame" === Ex;
+         const Bp = (0, ap.h)(Ko, pp.getView()),
+           Ip = "clientGame" === (0, Vo.r)(gp);
```

#### 114. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1723` → after: `L1723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1723) · [Before (L1723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1723)

```diff
-           covered: Bx || null !== Hx || null !== Ex && !px,
+           covered: Tp || gp.length > 0 && !Ip,
```

#### 115. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1730` → after: `L1730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1730) · [Before (L1730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1730)

```diff
-         return (0, fx.g)(KE, (() => {
+         return (0, ap.f)(To, (() => {
```

#### 116. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1763` → after: `L1763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1763) · [Before (L1763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1763)

```diff
-             key: (0, cx.l)(Ix)
+             key: (0, Bp.k)(Wp)
```

#### 117. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1772` → after: `L1772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1772) · [Before (L1772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1772)

```diff
-           target: hx ? Qx : Ax,
+           target: bp ? yp : Fp,
```

#### 118. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1785-L1786` → after: `L1785-L1786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1785-L1786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1785-L1786) · [Before (L1785-L1786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1785-L1786)

```diff
-     var oH = Hx(64284),
-       fH = Hx(64291);
+     var bg = gp(65455),
+       jg = gp(65461);
```

#### 119. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1800-L1801` → after: `L1800-L1801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1800-L1801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1800-L1801) · [Before (L1800-L1801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1800-L1801)

```diff
-         const Kx = (0, fH.c)(Ex, xx, this.api.getPositionView(this.localPlayerId), Hx, 1, 40);
-         null !== Kx && (0, oH.b)(Ex, Math.round(100 * Kx.x) / 100, Math.round(100 * Kx.y) / 100)
+         const Zp = (0, jg.e)(op, pp, this.api.getPositionView(this.localPlayerId), gp, 1, 40);
+         null !== Zp && (0, bg.c)(op, Math.round(100 * Zp.x) / 100, Math.round(100 * Zp.y) / 100)
```

#### 120. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1804-L1806` → after: `L1804-L1806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1804-L1806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1804-L1806) · [Before (L1804-L1806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1804-L1806)

```diff
-     var TH = Hx(1772),
-       pH = Hx(6412),
-       hH = Hx(1124);
+     var Cg = gp(1954),
+       ig = gp(6654),
+       Ug = gp(1205);
```
