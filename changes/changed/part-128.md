# Changed — Bundle Modifications Report (Part 128 / 140)

- **Updated at**: `2026-12-30T00:22 JST`
- **Part**: `128 / 140` (**372** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 127](part-127.md) · [Part 129 →](part-129.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (gzjsf9.ce86c1f8 → vzkonn.8dead62b · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (1276 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074)

#### 251. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2610-L2613` → after: `L2561-L2564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2561-L2564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2561-L2564) · [Before (L2610-L2613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2610-L2613)

```diff
-     var aC = Ck(44860),
-       qC = Ck(44767),
-       bC = Ck(42892),
-       rC = Ck(795);
+     var dB = Bh(44597),
+       IB = Bh(44510),
+       JB = Bh(42691),
+       SB = Bh(790);
```

#### 252. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2616-L2617` → after: `L2567-L2568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2567-L2568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2567-L2568) · [Before (L2616-L2617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2616-L2617)

```diff
-       return "any" === ek || "cores" === ek ? ek : null
-     }("undefined" === typeof window ? "" : window.location.search), LC = rC.c.wasm_fill_any_cores_v1, null !== jC ? "any" === jC : "any_cores" === LC);
+       return "any" === bh || "cores" === bh ? bh : null
+     }("undefined" === typeof window ? "" : window.location.search), gB = SB.d.wasm_fill_any_cores_v1, null !== NB ? "any" === NB : "any_cores" === gB);
```

#### 253. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2640` → after: `L2591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2591) · [Before (L2640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2640)

```diff
-               result: null !== wk && void 0 !== wk ? wk : "filling"
+               result: null !== Oh && void 0 !== Oh ? Oh : "filling"
```

#### 254. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2642` → after: `L2593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2593) · [Before (L2642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2642)

```diff
-             console.info(`${zC} wasm cache fill: downloading ${Sk} module(s) for the HTTP cache, ${Xk/1e3} s after playable`);
+             console.info(`${FB} wasm cache fill: downloading ${Vh} module(s) for the HTTP cache, ${xh/1e3} s after playable`);
```

#### 255. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2644` → after: `L2595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2595) · [Before (L2644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2644)

```diff
-             return void(0, qC.e)().then((ek => {
+             return void(0, IB.f)().then((bh => {
```

#### 256. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2659` → after: `L2610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2610) · [Before (L2659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2659)

```diff
-               }), console.info(`${zC} wasm cache fill ${wk}: ${Ck} downloaded, ${Xk} failed, ${Sk} still due, ${Tk} ms`)
+               }), console.info(`${FB} wasm cache fill ${Oh}: ${Bh} downloaded, ${xh} failed, ${Vh} still due, ${kh} ms`)
```

#### 257. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2663` → after: `L2614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2614) · [Before (L2663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2663)

```diff
-             Gk = `${zC} wasm cache fill skipped: ${wk}, ${Xk/1e3} s after playable, ${`${Sk} module(s) due, ${Tk} filled before`}${void 0===ik?"":"; checking again later"}`;
+             Zh = `${FB} wasm cache fill skipped: ${Oh}, ${xh/1e3} s after playable, ${`${Vh} module(s) due, ${kh} filled before`}${void 0===vh?"":"; checking again later"}`;
```

#### 258. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2669-L2670` → after: `L2620-L2621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2620-L2621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2620-L2621) · [Before (L2669-L2670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2669-L2670)

```diff
-     var IC = Ck(42533),
-       tC = Ck(1152);
+     var DB = Bh(42313),
+       jB = Bh(1093);
```

#### 259. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2676-L2677` → after: `L2627-L2628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2627-L2628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2627-L2628) · [Before (L2676-L2677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2676-L2677)

```diff
-     var HC = Ck(8602),
-       vC = Ck(44865);
+     var GB = Bh(8378),
+       yB = Bh(44604);
```

#### 260. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2683` → after: `L2634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2634) · [Before (L2683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2683)

```diff
-         (0, PC.J)()
+         (0, fB.E)()
```

#### 261. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2686` → after: `L2637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2637) · [Before (L2686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2686)

```diff
-         return (0, PC.X)()
+         return (0, fB.Q)()
```

#### 262. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2691` → after: `L2642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2642) · [Before (L2691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2691)

```diff
-           value: String((0, PC.B)())
+           value: String((0, fB.s)())
```

#### 263. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2698` → after: `L2649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2649) · [Before (L2698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2698)

```diff
-         (0, vC.i)(kk)
+         (0, yB.l)(hh)
```

#### 264. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2711` → after: `L2662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2662) · [Before (L2711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2711)

```diff
-             (0, HC.K)().leaveGame(kk)
+             (0, GB.B)().leaveGame(hh)
```

#### 265. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2728` → after: `L2679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2679) · [Before (L2728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2728)

```diff
-         return (0, HC.u)(kk)
+         return (0, GB.o)(hh)
```

#### 266. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2731` → after: `L2682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2682) · [Before (L2731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2731)

```diff
-         return (0, HC.t)(kk)
+         return (0, GB.n)(hh)
```

#### 267. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2734` → after: `L2685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2685) · [Before (L2734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2734)

```diff
-         return (0, HC.w)(kk)
+         return (0, GB.r)(hh)
```

#### 268. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2740-L2742` → after: `L2691-L2693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2691-L2693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2691-L2693) · [Before (L2740-L2742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2740-L2742)

```diff
-     var NC = Ck(42721),
-       BC = Ck(1817),
-       FC = Ck(44867);
+     var AB = Bh(42500),
+       MB = Bh(1757),
+       EB = Bh(44612);
```

#### 269. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2790-L2802` → after: `L2741-L2753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2741-L2753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2741-L2753) · [Before (L2790-L2802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2790-L2802)

```diff
-       return CX((await Ck.e(9).then((() => Ck(40385)))).averageColors)
-     }
-     var oX = Ck(8610),
-       TX = Ck(8612),
-       wX = Ck(42553),
-       iX = Ck(6869),
-       GX = Ck(42716),
-       VX = Ck(42517),
-       YX = Ck(428),
-       dX = Ck(10698),
-       uX = Ck(422),
-       KX = Ck(156),
-       QX = Ck(42441);
+       return bx((await Bh.e(9).then((() => Bh(40021)))).averageColors)
+     }
+     var Vx = Bh(8389),
+       kx = Bh(8393),
+       Ox = Bh(42340),
+       vx = Bh(6754),
+       Zx = Bh(42494),
+       Rx = Bh(42298),
+       nx = Bh(410),
+       ox = Bh(10426),
+       Wx = Bh(402),
+       Tx = Bh(133),
+       Hx = Bh(42221);
```

#### 270. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2806-L2808` → after: `L2757-L2759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2757-L2759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2757-L2759) · [Before (L2806-L2808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2806-L2808)

```diff
-       mobTypes: YX.k,
-       vehicleTypes: dX.b,
-       mobAiStates: YX.i,
+       mobTypes: nx.h,
+       vehicleTypes: ox.e,
+       mobAiStates: nx.g,
```

#### 271. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2811-L2814` → after: `L2762-L2765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2762-L2765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2762-L2765) · [Before (L2811-L2814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2811-L2814)

```diff
-     var cX = Ck(42435),
-       AX = Ck(42691),
-       yX = Ck(42450),
-       UX = Ck(42473);
+     var Kx = Bh(42209),
+       mx = Bh(42467),
+       wx = Bh(42224),
+       lx = Bh(42248);
```

#### 272. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2827` → after: `L2778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2778) · [Before (L2827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2827)

```diff
-         lossCause: void 0 === ek ? "none" : (0, AC.o)(!1, ek.message, "destroyed" === ek.reason),
+         lossCause: void 0 === bh ? "none" : (0, mB.q)(!1, bh.message, "destroyed" === bh.reason),
```

#### 273. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2836-L2838` → after: `L2787-L2789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2787-L2789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2787-L2789) · [Before (L2836-L2838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2836-L2838)

```diff
-     var pX = Ck(6623),
-       nX = Ck(42255),
-       fX = Ck(42654);
+     var Yx = Bh(6490),
+       Qx = Bh(41996),
+       Lx = Bh(42433);
```

#### 274. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2857` → after: `L2808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2808) · [Before (L2857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2857)

```diff
-       return null !== (ek = ZX[rX(kk) - 1]) && void 0 !== ek ? ek : 0
+       return null !== (bh = px[Sx(hh) - 1]) && void 0 !== bh ? bh : 0
```

#### 275. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2861` → after: `L2812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2812) · [Before (L2861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2861)

```diff
-       return Math.round(kk / nX.g)
+       return Math.round(hh / Qx.c)
```

#### 276. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2863-L2871` → after: `L2814-L2822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2814-L2822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2814-L2822) · [Before (L2863-L2871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2863-L2871)

```diff
-     var zX = Ck(42551),
-       hX = Ck(44871),
-       DX = Ck(1279),
-       EX = Ck(11347),
-       sX = Ck(852),
-       IX = Ck(44880),
-       tX = Ck(44883),
-       WX = Ck(3631),
-       HX = Ck(1627);
+     var Fx = Bh(42337),
+       sx = Bh(44616),
+       qx = Bh(1238),
+       zx = Bh(11067),
+       cx = Bh(845),
+       Dx = Bh(44623),
+       jx = Bh(44625),
+       ex = Bh(4088),
+       Gx = Bh(1578);
```

#### 277. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2879` → after: `L2830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2830) · [Before (L2879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2879)

```diff
-         }, this.controller = new WX.g(((ek, Ck) => kk.reconnect(ek, Ck)), {
+         }, this.controller = new ex.f(((bh, Bh) => hh.reconnect(bh, Bh)), {
```

#### 278. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2919` → after: `L2870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2870) · [Before (L2919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2919)

```diff
-         const ek = (0, WX.H)(kk);
+         const bh = (0, ex.G)(hh);
```

#### 279. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2922` → after: `L2873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2873) · [Before (L2922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2922)

```diff
-         Ck && !this.frozen ? (0, HX.o)(vX, {
+         Bh && !this.frozen ? (0, Gx.C)(yx, {
```

#### 280. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2924` → after: `L2875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2875) · [Before (L2924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2924)

```diff
-         }) : !Ck && this.frozen && (0, HX.n)(vX), this.frozen = Ck, this.setListening("connected" !== kk), Gk.k.Xd(WX.C, Ck ? "frozen" : kk)
+         }) : !Bh && this.frozen && (0, Gx.y)(yx), this.frozen = Bh, this.setListening("connected" !== hh), Zh.i.OW(ex.C, Bh ? "frozen" : hh)
```

#### 281. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2930-L2935` → after: `L2881-L2886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2881-L2886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2881-L2886) · [Before (L2930-L2935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2930-L2935)

```diff
-     var OX = Ck(8398),
-       gX = Ck(4728);
-     const NX = gX.x.KeysDisabled | gX.x.LookFrozen | gX.x.ClicksSuppressed,
-       BX = WX.h,
-       FX = 2 * WX.h;
-     var kS = (0, tX.b)("resumingConn");
+     var rx = Bh(8185),
+       Ux = Bh(4835);
+     const Ax = Ux.z.KeysDisabled | Ux.z.LookFrozen | Ux.z.ClicksSuppressed,
+       Mx = ex.i,
+       Ex = 2 * ex.i;
+     var ux = (0, jx.e)("resumingConn");
```

#### 282. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2952` → after: `L2903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2903) · [Before (L2952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2952)

```diff
-             kk.RD(ek), (0, OX.h)(NX, ek ? NX : 0, "reconnectFreeze")
+             hh.dN(bh), (0, rx.e)(Ax, bh ? Ax : 0, "reconnectFreeze")
```

#### 283. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2963` → after: `L2914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2914) · [Before (L2963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2963)

```diff
-         return (0, IX.d)(this, kS)[kS]
+         return (0, Dx.e)(this, ux)[ux]
```

#### 284. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2978` → after: `L2929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2929) · [Before (L2978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2978)

```diff
-         0 !== kk && (kk === (0, IX.d)(this, kS)[kS] ? ((0, IX.d)(this, kS)[kS] = 0, this.land()) : this.isResuming() && (this.completedEarlyConn = kk))
+         0 !== hh && (hh === (0, Dx.e)(this, ux)[ux] ? ((0, Dx.e)(this, ux)[ux] = 0, this.land()) : this.isResuming() && (this.completedEarlyConn = hh))
```

#### 285. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2984` → after: `L2935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2935) · [Before (L2984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2984)

```diff
-         this.drops++, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, (0, IX.d)(this, kS)[kS] = 0, this.session.onConnectionLost(kk)
+         this.drops++, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, (0, Dx.e)(this, ux)[ux] = 0, this.session.onConnectionLost(hh)
```

#### 286. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2990` → after: `L2941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2941) · [Before (L2990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2990)

```diff
-         this.abortAttempt(), this.landed = null, this.completedEarlyConn = 0, (0, IX.d)(this, kS)[kS] = 0, this.session.end()
+         this.abortAttempt(), this.landed = null, this.completedEarlyConn = 0, (0, Dx.e)(this, ux)[ux] = 0, this.session.end()
```

#### 287. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3003` → after: `L2954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2954) · [Before (L3003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3003)

```diff
-             Tk.attachedAt = this.now(), Tk.joinDeadlineMs = kk ? FX : BX
+             kh.attachedAt = this.now(), kh.joinDeadlineMs = hh ? Ex : Mx
```

#### 288. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3036` → after: `L2987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2987) · [Before (L3036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3036)

```diff
-         this.abortAttempt(new Xe.p), Ck || this.shell.releaseSeat(kk)
+         this.abortAttempt(new Bb.u), Bh || this.shell.releaseSeat(hh)
```

#### 289. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3043` → after: `L2994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R2994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L2994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L2994) · [Before (L3043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3043)

```diff
-           (0, IX.d)(this, kS)[kS] = kk.conn, this.session.onResuming()
+           (0, Dx.e)(this, ux)[ux] = hh.conn, this.session.onResuming()
```

#### 290. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3056` → after: `L3007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3007) · [Before (L3056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3056)

```diff
-           this.ranMs += Math.min(Sk, 2e3), this.missed ||= !Xk || !this.wasVisible || Sk > 5e3, this.lastCheckAt = ek, !Xk || Ck && this.wasVisible || (this.resumedAt = ek), this.wasVisible = Xk, Xk && null !== (kk = WC.serverSilenceExcused) && void 0 !== kk && kk.call(WC) ? this … [truncated]
+           this.ranMs += Math.min(Vh, 2e3), this.missed ||= !xh || !this.wasVisible || Vh > 5e3, this.lastCheckAt = bh, !xh || Bh && this.wasVisible || (this.resumedAt = bh), this.wasVisible = xh, xh && null !== (hh = eB.serverSilenceExcused) && void 0 !== hh && hh.call(eB) ? this … [truncated]
```

#### 291. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3073-L3080` → after: `L3024-L3031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3024-L3031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3024-L3031) · [Before (L3073-L3080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3073-L3080)

```diff
-     var XS = Ck(44892);
-     var SS = Ck(42493),
-       oS = Ck(42488),
-       TS = Ck(3209),
-       wS = Ck(2713),
-       iS = Ck(7391),
-       GS = Ck(42520),
-       VS = Ck(8875);
+     var BV = Bh(44633);
+     var xV = Bh(42270),
+       VV = Bh(42262),
+       kV = Bh(3065),
+       OV = Bh(2598),
+       vV = Bh(7205),
+       ZV = Bh(42302),
+       RV = Bh(8630);
```

#### 292. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3087` → after: `L3038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3038) · [Before (L3087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3087)

```diff
-       if (null !== Ck && "" !== Ck) return `game:${Ck}`;
+       if (null !== Bh && "" !== Bh) return `game:${Bh}`;
```

#### 293. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3093` → after: `L3044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3044) · [Before (L3093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3093)

```diff
-       if (Xk !== TS.s.CUSTOM) return `${Xk}@${Sk}`;
+       if (xh !== kV.n.CUSTOM) return `${xh}@${Vh}`;
```

#### 294. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3096-L3113` → after: `L3047-L3064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3047-L3064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3047-L3064) · [Before (L3096-L3113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3096-L3113)

```diff
-         for (const [kk, ek] of Object.entries(null !== wk && void 0 !== wk ? wk : {})) Tk.push(`${kk}:${ek.length}`);
-       return `${Xk}:${(0,wS.l)(Tk.join())}`
-     }
-     var dS = Ck(7655),
-       uS = Ck(6880),
-       KS = Ck(44899),
-       QS = Ck(1218),
-       JS = Ck(6888),
-       PS = Ck(116),
-       xS = Ck(6600),
-       cS = Ck(959),
-       AS = Ck(6544),
-       yS = Ck(6595),
-       US = Ck(6557),
-       RS = Ck(42894),
-       lS = Ck(7688),
- ... (2 more removed lines; see GitHub link above)
+         for (const [hh, bh] of Object.entries(null !== Oh && void 0 !== Oh ? Oh : {})) kh.push(`${hh}:${bh.length}`);
+       return `${xh}:${(0,OV.l)(kh.join())}`
+     }
+     var oV = Bh(7446),
+       WV = Bh(6768),
+       TV = Bh(44639),
+       HV = Bh(1181),
+       tV = Bh(6777),
+       fV = Bh(87),
+       XV = Bh(6463),
+       KV = Bh(944),
+       mV = Bh(6393),
+       wV = Bh(6452),
+       lV = Bh(6416),
+       CV = Bh(42699),
+       iV = Bh(7478),
+ ... (2 more added lines; see GitHub link above)
```

#### 295. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3115-L3120` → after: `L3066-L3071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3066-L3071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3066-L3071) · [Before (L3115-L3120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3115-L3120)

```diff
-         [oX.v.LabLow]: nS,
-         [oX.v.Default]: nS,
-         [oX.v.High]: nS,
-         [oX.v.LowPack]: oX.i.LowPack,
-         [oX.v.Phone]: oX.i.Phone,
-         [oX.v.PhoneLowPack]: oX.i.PhoneLowPack
+         [Vx.u.LabLow]: QV,
+         [Vx.u.Default]: QV,
+         [Vx.u.High]: QV,
+         [Vx.u.LowPack]: Vx.g.LowPack,
+         [Vx.u.Phone]: Vx.g.Phone,
+         [Vx.u.PhoneLowPack]: Vx.g.PhoneLowPack
```

#### 296. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3134` → after: `L3085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3085) · [Before (L3134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3134)

```diff
-       if (!(null !== Ck && void 0 !== Ck ? Ck : ek && !Xk)) return 0;
+       if (!(null !== Bh && void 0 !== Bh ? Bh : bh && !xh)) return 0;
```

#### 297. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3136` → after: `L3087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3087) · [Before (L3136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3136)

```diff
-           return kk ? "low" === ek ? oX.v.PhoneLowPack : oX.v.Phone : "low" === ek ? oX.v.LowPack : "high" === ek || "ultra" === ek ? oX.v.High : oX.v.Default
+           return hh ? "low" === bh ? Vx.u.PhoneLowPack : Vx.u.Phone : "low" === bh ? Vx.u.LowPack : "high" === bh || "ultra" === bh ? Vx.u.High : Vx.u.Default
```

#### 298. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3141` → after: `L3092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3092) · [Before (L3141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3141)

```diff
-         Vk = oX.v.LabLow, Yk = nS
+         Rh = Vx.u.LabLow, nh = QV
```

#### 299. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3143-L3144` → after: `L3094-L3095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3094-L3095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3094-L3095) · [Before (L3143-L3144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3143-L3144)

```diff
-       const dk = (wk ? oX.e : 0) | (Gk ? oX.b : 0);
-       return (Yk | Vk << oX.l | dk) >>> 0
+       const oh = (Oh ? Vx.f : 0) | (Zh ? Vx.c : 0);
+       return (nh | Rh << Vx.i | oh) >>> 0
```

#### 300. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3147-L3150` → after: `L3098-L3101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3098-L3101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3098-L3101) · [Before (L3147-L3150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3147-L3150)

```diff
-       low: oX.v.LabLow,
-       default: oX.v.Default,
-       high: oX.v.High,
-       phone: oX.v.Phone
+       low: Vx.u.LabLow,
+       default: Vx.u.Default,
+       high: Vx.u.High,
+       phone: Vx.u.Phone
```

#### 301. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3152-L3165` → after: `L3103-L3116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3103-L3116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3103-L3116) · [Before (L3152-L3165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3152-L3165)

```diff
-     var qS = Ck(40034),
-       bS = Ck(7403),
-       rS = Ck(42588),
-       MS = Ck(42585),
-       jS = Ck(42594);
-     const LS = TX.Eb.ChunkRequested | TX.Eb.ChunkStored | TX.Eb.MeshLanded | TX.Eb.PlayerChunk | TX.Eb.WorldgenQueued | TX.Eb.WorldgenGenerated | TX.Eb.PlaceWaitOut | TX.Eb.PlacedLateNear | TX.Eb.PlacedLateFar;
-     var zS = Ck(7089),
-       hS = Ck(43395),
-       DS = Ck(4737),
-       ES = Ck(2251),
-       sS = Ck(2372),
-       IS = Ck(1964),
-       tS = Ck(6025),
-       WS = Ck(769);
+     var IV = Bh(39667),
+       JV = Bh(7220),
+       SV = Bh(42381),
+       aV = Bh(42379),
+       NV = Bh(42383);
+     const gV = kx.jb.ChunkRequested | kx.jb.ChunkStored | kx.jb.MeshLanded | kx.jb.PlayerChunk | kx.jb.WorldgenQueued | kx.jb.WorldgenGenerated | kx.jb.PlaceWaitOut | kx.jb.PlacedLateNear | kx.jb.PlacedLateFar;
+     var FV = Bh(6935),
+       sV = Bh(43135),
+       qV = Bh(4843),
+       zV = Bh(2129),
+       cV = Bh(2226),
+       DV = Bh(1876),
+       jV = Bh(5993),
+       eV = Bh(757);
```

#### 302. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3183` → after: `L3134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3134) · [Before (L3183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3183)

```diff
-           return "visible" === document.visibilityState && !document.hasFocus() && Boolean(document.pointerLockElement) && BS === kk && !(0, uk.g)()
+           return "visible" === document.visibilityState && !document.hasFocus() && Boolean(document.pointerLockElement) && MV === hh && !(0, Wh.f)()
```

#### 303. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3187` → after: `L3138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3138) · [Before (L3187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3187)

```diff
-     var eo = Ck(7623);
+     var hk = Bh(7411);
```

#### 304. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3190` → after: `L3141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3141) · [Before (L3190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3190)

```diff
-       const ek = kk instanceof Element && kk !== document.body && kk !== document.documentElement && !(0, sS.p)(kk) && !kk.closest("#root");
+       const bh = hh instanceof Element && hh !== document.body && hh !== document.documentElement && !(0, cV.n)(hh) && !hh.closest("#root");
```

#### 305. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3192` → after: `L3143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3143) · [Before (L3192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3192)

```diff
-         editable: (0, eo.f)(kk),
+         editable: (0, hk.i)(hh),
```

#### 306. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3196-L3197` → after: `L3147-L3148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3147-L3148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3147-L3148) · [Before (L3196-L3197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3196-L3197)

```diff
-     var Xo = Ck(1239),
-       So = Ck(6668);
+     var Bk = Bh(1197),
+       xk = Bh(6550);
```

#### 307. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3200` → after: `L3151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3151) · [Before (L3200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3200)

```diff
-       return kk instanceof HTMLIFrameElement && null !== kk.closest(`[${So.e}]`)
+       return hh instanceof HTMLIFrameElement && null !== hh.closest(`[${xk.g}]`)
```

#### 308. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3202-L3205` → after: `L3153-L3156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3153-L3156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3153-L3156) · [Before (L3202-L3205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3202-L3205)

```diff
-     var To = Ck(4744),
-       wo = Ck(8623),
-       io = Ck(7096);
-     const Go = ["button:not(:disabled)", "a[href]", "input:not(:disabled)", "select:not(:disabled)", "textarea:not(:disabled)", "label", "summary", "[contenteditable='']", "[contenteditable='true']", ...["button", "link", "checkbox", "radio", "switch", "tab", "menuitem", "option" … [truncated]
+     var kk = Bh(4848),
+       Ok = Bh(8408),
+       vk = Bh(6939);
+     const Zk = ["button:not(:disabled)", "a[href]", "input:not(:disabled)", "select:not(:disabled)", "textarea:not(:disabled)", "label", "summary", "[contenteditable='']", "[contenteditable='true']", ...["button", "link", "checkbox", "radio", "switch", "tab", "menuitem", "option" … [truncated]
```

#### 309. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3209-L3210` → after: `L3160-L3161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3160-L3161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3160-L3161) · [Before (L3209-L3210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3209-L3210)

```diff
-           (0, PC.x)() && "mouse" === kk.pointerType && ("pointercancel" === kk.type ? this.end(!1) : "pointerup" !== kk.type && 0 !== kk.buttons || this.end(!0))
-         }, this.releaseAsk = new io.b(kk)
+           (0, fB.r)() && "mouse" === hh.pointerType && ("pointercancel" === hh.type ? this.end(!1) : "pointerup" !== hh.type && 0 !== hh.buttons || this.end(!0))
+         }, this.releaseAsk = new vk.e(hh)
```

#### 310. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3217` → after: `L3168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3168) · [Before (L3217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3217)

```diff
-         return ek && (0, PC.R)(!0), ek
+         return bh && (0, fB.K)(!0), bh
```

#### 311. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3220` → after: `L3171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3171) · [Before (L3220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3220)

```diff
-         this.releaseAsk.cancel(), (0, PC.x)() && ((0, PC.R)(!1), kk && this.releaseAsk.start())
+         this.releaseAsk.cancel(), (0, fB.r)() && ((0, fB.K)(!1), hh && this.releaseAsk.start())
```

#### 312. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3223-L3226` → after: `L3174-L3177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3174-L3177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3174-L3177) · [Before (L3223-L3226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3223-L3226)

```diff
-     var Yo = Ck(2417),
-       uo = Ck(44913),
-       Ko = Ck(6561),
-       Qo = Ck(7871);
+     var nk = Bh(2275),
+       Wk = Bh(44654),
+       Tk = Bh(6422),
+       Hk = Bh(7644);
```

#### 313. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3243` → after: `L3194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3194) · [Before (L3243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3243)

```diff
-         const Tk = Sk > Qo.d,
+         const kh = Vh > Hk.c,
```

#### 314. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3272` → after: `L3223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3223) · [Before (L3272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3272)

```diff
-       return null !== (ek = Ck[Ck.length >> 1]) && void 0 !== ek ? ek : Number.NaN
+       return null !== (bh = Bh[Bh.length >> 1]) && void 0 !== bh ? bh : Number.NaN
```

#### 315. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3283` → after: `L3234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3234) · [Before (L3283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3283)

```diff
-       Ao && (0, Ko.e)(kk, ek)
+       mk && (0, Tk.d)(hh, bh)
```

#### 316. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3323-L3324` → after: `L3274-L3275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3274-L3275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3274-L3275) · [Before (L3323-L3324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3323-L3324)

```diff
-       } = (0, US.k)();
-       "mid_frames" === ek && Tk && console.info(`[mid frames] parts ${[...Sk].join(",")||"none"}${Sk.has("transfer")?"":": no transfer"}`);
+       } = (0, lV.i)();
+       "mid_frames" === bh && kh && console.info(`[mid frames] parts ${[...Vh].join(",")||"none"}${Vh.has("transfer")?"":": no transfer"}`);
```

#### 317. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3331` → after: `L3282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3282) · [Before (L3331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3331)

```diff
-       return null !== wk ? (console.info(`[mid frames] none this session: ${wk}`), {
+       return null !== Oh ? (console.info(`[mid frames] none this session: ${Oh}`), {
```

#### 318. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3385` → after: `L3336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3336) · [Before (L3385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3385)

```diff
-         this.host = Ck, this.intervals = [], this.lastRafMs = null, this.midCostMs = 0, this.timer = null, this.hold = new ro, this.since = void 0, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagSamples = (0, Yo.n)("midframes") ? {
+         this.host = Bh, this.intervals = [], this.lastRafMs = null, this.midCostMs = 0, this.timer = null, this.hold = new Jk, this.since = void 0, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagSamples = (0, nk.m)("midframes") ? {
```

#### 319. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3388` → after: `L3339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3339) · [Before (L3388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3388)

```diff
-         } : null, this.lagRaf = new Mo(null === (Xk = this.lagSamples) || void 0 === Xk ? void 0 : Xk.raf), this.lagMid = new Mo(null === (Sk = this.lagSamples) || void 0 === Sk ? void 0 : Sk.mid), this.parts = void 0, this.partsOverridden = void 0, this.fallBackWatch = new Po, t … [truncated]
+         } : null, this.lagRaf = new Sk(null === (xh = this.lagSamples) || void 0 === xh ? void 0 : xh.raf), this.lagMid = new Sk(null === (Vh = this.lagSamples) || void 0 === Vh ? void 0 : Vh.mid), this.parts = void 0, this.partsOverridden = void 0, this.fallBackWatch = new fk, t … [truncated]
```

#### 320. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3397` → after: `L3348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3348) · [Before (L3397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3397)

```diff
-         } = (0, US.k)();
+         } = (0, lV.i)();
```

#### 321. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3414` → after: `L3365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3365) · [Before (L3414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3414)

```diff
-             page: (0, Ko.h)()
+             page: (0, Tk.i)()
```

#### 322. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3434` → after: `L3385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3385) · [Before (L3434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3434)

```diff
-         return (this.partsOverridden ? "mid_frames" === this.arm && !this.fellBack : this.drawsMids) && this.parts.has("hold") && kk && !(0, uo.g)(no, ek)
+         return (this.partsOverridden ? "mid_frames" === this.arm && !this.fellBack : this.drawsMids) && this.parts.has("hold") && hh && !(0, Wk.f)(Yk, bh)
```

#### 323. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3464` → after: `L3415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3415) · [Before (L3464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3464)

```diff
-             }), (0, Jk.R)({
+             }), (0, th.W)({
```

#### 324. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3476` → after: `L3427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3427) · [Before (L3476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3476)

```diff
-         return kk ? document.hidden ? "hidden" : (0, uo.g)(no, Sk) ? "projected" : ek >= Jo && ek <= 20 ? "paced" === Ck ? "gpu_paced" : Math.max(Xk, this.midCostMs) > ek / 2 ? (this.midCostMs = 0, "frame_cost") : null : "raf_rate" : "not_in_game"
+         return hh ? document.hidden ? "hidden" : (0, Wk.f)(Yk, Vh) ? "projected" : bh >= tk && bh <= 20 ? "paced" === Bh ? "gpu_paced" : Math.max(xh, this.midCostMs) > bh / 2 ? (this.midCostMs = 0, "frame_cost") : null : "raf_rate" : "not_in_game"
```

#### 325. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3480` → after: `L3431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3431) · [Before (L3480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3480)

```diff
-         if ((0, uo.g)(no, performance.now())) return void this.skip("projected");
+         if ((0, Wk.f)(Yk, performance.now())) return void this.skip("projected");
```

#### 326. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3485` → after: `L3436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3436) · [Before (L3485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3485)

```diff
-           case oX.pc.Drawn:
+           case Vx.bc.Drawn:
```

#### 327. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3488` → after: `L3439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3439) · [Before (L3488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3488)

```diff
-           case oX.pc.Paced:
+           case Vx.bc.Paced:
```

#### 328. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3491` → after: `L3442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3442) · [Before (L3491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3491)

```diff
-           case oX.pc.NotDrawn:
+           case Vx.bc.NotDrawn:
```

#### 329. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3494` → after: `L3445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3445) · [Before (L3494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3494)

```diff
-           case oX.pc.Refused:
+           case Vx.bc.Refused:
```

#### 330. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3503` → after: `L3454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3454) · [Before (L3503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3503)

```diff
-         this.skips.set(kk, (null !== (ek = this.skips.get(kk)) && void 0 !== ek ? ek : 0) + 1);
+         this.skips.set(hh, (null !== (bh = this.skips.get(hh)) && void 0 !== bh ? bh : 0) + 1);
```

#### 331. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3505` → after: `L3456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3456) · [Before (L3505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3505)

```diff
-         null !== Ck && Uo(Ck), null !== this.lagSamples && this.count(`skip_${kk}`)
+         null !== Bh && lk(Bh), null !== this.lagSamples && this.count(`skip_${hh}`)
```

#### 332. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3511` → after: `L3462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3462) · [Before (L3511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3511)

```diff
-         for (let Ck = 0; Ck < 32; Ck++) ek & 1 << Ck && this.count(`refused_bit_${Ck}`)
+         for (let Bh = 0; Bh < 32; Bh++) bh & 1 << Bh && this.count(`refused_bit_${Bh}`)
```

#### 333. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3515` → after: `L3466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3466) · [Before (L3515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3515)

```diff
-         null !== this.lagSamples && null !== Zo && (Zo[kk] = (null !== (ek = Zo[kk]) && void 0 !== ek ? ek : 0) + 1)
+         null !== this.lagSamples && null !== Lk && (Lk[hh] = (null !== (bh = Lk[hh]) && void 0 !== bh ? bh : 0) + 1)
```

#### 334. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3539` → after: `L3490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3490) · [Before (L3539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3539)

```diff
-         for (const [wk, ik] of this.skips) Tk[`skip_${wk}`] = ik;
+         for (const [Oh, vh] of this.skips) kh[`skip_${Oh}`] = vh;
```

#### 335. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3548` → after: `L3499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3499) · [Before (L3548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3548)

```diff
-           return 0 === ek.length ? null : null !== (Ck = ek[Math.min(ek.length - 1, Math.ceil(kk * ek.length) - 1)]) && void 0 !== Ck ? Ck : null
+           return 0 === bh.length ? null : null !== (Bh = bh[Math.min(bh.length - 1, Math.ceil(hh * bh.length) - 1)]) && void 0 !== Bh ? Bh : null
```

#### 336. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3557` → after: `L3508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3508) · [Before (L3557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3557)

```diff
-     const zo = new Set([oX.Wb.KeyDown, oX.Wb.MouseMove, oX.Wb.MouseDown, oX.Wb.Wheel, oX.Wb.TouchStart, oX.Wb.TouchMove]);
+     const gk = new Set([Vx.Kb.KeyDown, Vx.Kb.MouseMove, Vx.Kb.MouseDown, Vx.Kb.Wheel, Vx.Kb.TouchStart, Vx.Kb.TouchMove]);
```

#### 337. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3560` → after: `L3511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3511) · [Before (L3560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3560)

```diff
-       return (kk.shiftKey ? oX.qc.Shift : 0) | (kk.ctrlKey ? oX.qc.Ctrl : 0) | (kk.altKey ? oX.qc.Alt : 0) | (kk.metaKey ? oX.qc.Meta : 0) | ("repeat" in kk && kk.repeat ? oX.qc.Repeat : 0) | (kk.isTrusted ? 0 : oX.qc.Untrusted | function(kk) {
+       return (hh.shiftKey ? Vx.ec.Shift : 0) | (hh.ctrlKey ? Vx.ec.Ctrl : 0) | (hh.altKey ? Vx.ec.Alt : 0) | (hh.metaKey ? Vx.ec.Meta : 0) | ("repeat" in hh && hh.repeat ? Vx.ec.Repeat : 0) | (hh.isTrusted ? 0 : Vx.ec.Untrusted | function(hh) {
```

#### 338. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3566` → after: `L3517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3517) · [Before (L3566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3566)

```diff
-           return (ek ? oX.qc.UntrustedEditable : 0) | (Ck ? oX.qc.UntrustedOutsideView : 0)
+           return (bh ? Vx.ec.UntrustedEditable : 0) | (Bh ? Vx.ec.UntrustedOutsideView : 0)
```

#### 339. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3574` → after: `L3525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3525) · [Before (L3574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3574)

```diff
-       return "touchOnly" !== (0, WS.c)() && "function" === typeof kk.requestPointerLock && !(0, IS.i)(navigator.userAgent)
+       return "touchOnly" !== (0, eV.b)() && "function" === typeof hh.requestPointerLock && !(0, DV.g)(navigator.userAgent)
```

#### 340. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3578` → after: `L3529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3529) · [Before (L3578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3578)

```diff
-       return 0 === kk.button ? kk.altKey ? wo.q["Alt+Left Click"] : wo.q.Mouse1 : 1 === kk.button ? wo.q.Mouse2 : wo.q.Mouse3
+       return 0 === hh.button ? hh.altKey ? Ok.k["Alt+Left Click"] : Ok.k.Mouse1 : 1 === hh.button ? Ok.k.Mouse2 : Ok.k.Mouse3
```

#### 341. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3621` → after: `L3572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3572) · [Before (L3621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3621)

```diff
-           for (const ik of So.b) window.addEventListener(ik, wk, ek);
+           for (const vh of xk.e) window.addEventListener(vh, Oh, bh);
```

#### 342. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3626` → after: `L3577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3577) · [Before (L3626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3626)

```diff
-               ek = (null === kk || void 0 === kk ? void 0 : kk.isActive) && performance.now() - Xk > So.g;
+               bh = (null === hh || void 0 === hh ? void 0 : hh.isActive) && performance.now() - xh > xk.h;
```

#### 343. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3641` → after: `L3592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3592) · [Before (L3641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3641)

```diff
-             (0, sS.w)(kk) || Ck(kk)
+             (0, cV.r)(hh) || Bh(hh)
```

#### 344. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3648-L3649` → after: `L3599-L3600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3599-L3600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3599-L3600) · [Before (L3648-L3649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3648-L3649)

```diff
-           Sk.push((0, Xo.e)(kk, (kk => {
-             (0, sS.w)(kk) || ek(kk)
+           Vh.push((0, Bk.d)(hh, (hh => {
+             (0, cV.r)(hh) || bh(hh)
```

#### 345. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3656` → after: `L3607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3607) · [Before (L3656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3656)

```diff
-         Gk = (kk, Ck, Xk, Sk, Tk) => (!(0, To.c)() || !zo.has(kk)) && (ek(kk, Ck, Xk, Sk, Tk), !0),
+         Zh = (hh, Bh, xh, Vh, kh) => (!(0, kk.d)() || !gk.has(hh)) && (bh(hh, Bh, xh, Vh, kh), !0),
```

#### 346. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3658` → after: `L3609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3609) · [Before (L3658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3658)

```diff
-         Yk = (0, sX.f)(),
+         nh = (0, cx.c)(),
```

#### 347. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3660` → after: `L3611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3611) · [Before (L3660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3660)

```diff
-           kk.ctrlKey && Ck.ctrlCombosAreGames() && !(0, OX.f)(kk.target) && !(0, tS.h)(kk) && kk.preventDefault()
+           hh.ctrlKey && Bh.ctrlCombosAreGames() && !(0, rx.c)(hh.target) && !(0, jV.f)(hh) && hh.preventDefault()
```

#### 348. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3663` → after: `L3614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3614) · [Before (L3663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3663)

```diff
-           Ck.inspect(kk, Xk, !1), ek(oX.Wb.KeyUp, Xk, 0, 0, (0, DS.n)(Sk, kk.timeStamp)), Ck.keyReleased(Xk)
+           Bh.inspect(hh, xh, !1), bh(Vx.Kb.KeyUp, xh, 0, 0, (0, qV.o)(Vh, hh.timeStamp)), Bh.keyReleased(xh)
```

#### 349. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3673` → after: `L3624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3624) · [Before (L3673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3673)

```diff
-             for (const [ek, Ck] of Jk) Jk.delete(ek), Qk(kk, ek, Ck) || (Kk.delete(ek), uk(kk, wo.q[ek], ho(kk)))
+             for (const [bh, Bh] of th) th.delete(bh), Hh(hh, bh, Bh) || (Th.delete(bh), Wh(hh, Ok.k[bh], Fk(hh)))
```

#### 350. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3683` → after: `L3634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3634) · [Before (L3683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3683)

```diff
-         Rk = Uk && (0, IS.i)(navigator.userAgent);
+         Ch = lh && (0, DV.g)(navigator.userAgent);
```

#### 351. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3688` → after: `L3639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3639) · [Before (L3688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3688)

```diff
-           Gk(oX.Wb.MouseMove, oX.uc.Point, ek, Ck, Xk)
+           Zh(Vx.Kb.MouseMove, Vx.hc.Point, bh, Bh, xh)
```

#### 352. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3691` → after: `L3642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3642) · [Before (L3691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3691)

```diff
-           Ck.viewShown() && (0, PC.ab)()
+           Bh.viewShown() && (0, fB.S)()
```

#### 353. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3696` → after: `L3647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3647) · [Before (L3696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3696)

```diff
-         Zk && (Zk = !1, Ck.viewShown() && (0, PC._)())
+         ph && (ph = !1, Bh.viewShown() && (0, fB.R)())
```

#### 354. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3701` → after: `L3652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3652) · [Before (L3701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3701)

```diff
-         "Escape" === kk.key ? (0, PC.m)() : kk.repeat || (0, OX.f)(kk.target) || (Zk = !0, clearTimeout(ak), ak = window.setTimeout(qk, 0))
+         "Escape" === hh.key ? (0, fB.h)() : hh.repeat || (0, rx.c)(hh.target) || (ph = !0, clearTimeout(dh), dh = window.setTimeout(Ih, 0))
```

#### 355. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3704` → after: `L3655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3655) · [Before (L3704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3704)

```diff
-         const ek = wo.q[kk.code];
+         const bh = Ok.k[hh.code];
```

#### 356. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3706-L3707` → after: `L3657-L3658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3657-L3658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3657-L3658) · [Before (L3706-L3707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3706-L3707)

```diff
-         const Xk = (0, OX.f)(kk.target);
-         Xk || !Ck.prevents(ek) && !Io.has(kk.code) || kk.preventDefault(), kk.repeat || Ck.inspect(kk, ek, !0), Gk(oX.Wb.KeyDown, ek, 0, 0, (0, DS.n)(ho(kk), kk.timeStamp)) && Kk.set(kk.code, ek), Xk || Ck.keyPressed(ek)
+         const xh = (0, rx.c)(hh.target);
+         xh || !Bh.prevents(bh) && !ck.has(hh.code) || hh.preventDefault(), hh.repeat || Bh.inspect(hh, bh, !0), Zh(Vx.Kb.KeyDown, bh, 0, 0, (0, qV.o)(Fk(hh), hh.timeStamp)) && Th.set(hh.code, bh), xh || Bh.keyPressed(bh)
```

#### 357. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3712-L3713` → after: `L3663-L3664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3663-L3664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3663-L3664) · [Before (L3712-L3713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3712-L3713)

```diff
-         "Escape" === kk.key && (0, PC.o)(), dk(kk), Kk.delete(kk.code), Jk.delete(kk.code), xk(kk);
-         const ek = wo.q[kk.code];
+         "Escape" === hh.key && (0, fB.i)(), oh(hh), Th.delete(hh.code), th.delete(hh.code), Xh(hh);
+         const bh = Ok.k[hh.code];
```

#### 358. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3719` → after: `L3670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3670) · [Before (L3719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3719)

```diff
-         document.fullscreenElement && (0, PC.B)() && !Vk() && Ue(kk), (0, PC.s)()
+         document.fullscreenElement && (0, fB.s)() && !Rh() && lb(hh), (0, fB.o)()
```

#### 359. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3724` → after: `L3675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3675) · [Before (L3724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3724)

```diff
-         "mouse" === lk && pk() ? nk(kk, kk.movementX, kk.movementY) : Vk() ? (qo(kk.timeStamp, !0), Gk(oX.Wb.MouseMove, oX.uc.Stamped, kk.movementX, kk.movementY, (0, DS.n)(0, kk.timeStamp))) : Gk(oX.Wb.MouseMove, 0, kk.movementX, kk.movementY, 0)
+         "mouse" === ih && Yh() ? Qh(hh, hh.movementX, hh.movementY) : Rh() ? (dk(hh.timeStamp, !0), Zh(Vx.Kb.MouseMove, Vx.hc.Stamped, hh.movementX, hh.movementY, (0, qV.o)(0, hh.timeStamp))) : Zh(Vx.Kb.MouseMove, 0, hh.movementX, hh.movementY, 0)
```

#### 360. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3758-L3759` → after: `L3709-L3710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3709-L3710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3709-L3710) · [Before (L3758-L3759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3758-L3759)

```diff
-           const Tk = Xk <= 2 ? null !== (Sk = Wk[Xk]) && void 0 !== Sk ? Sk : Eo(kk) : void 0;
-           void 0 !== Tk && Ck.inspect(kk, Tk, !1), ek(oX.Wb.MouseUp, Xk, kk.clientX, kk.clientY, (0, DS.n)(ho(kk), kk.timeStamp)), void 0 !== Tk && Ck.keyReleased(Tk)
+           const kh = xh <= 2 ? null !== (Vh = eh[xh]) && void 0 !== Vh ? Vh : qk(hh) : void 0;
+           void 0 !== kh && Bh.inspect(hh, kh, !1), bh(Vx.Kb.MouseUp, xh, hh.clientX, hh.clientY, (0, qV.o)(Fk(hh), hh.timeStamp)), void 0 !== kh && Bh.keyReleased(kh)
```

#### 361. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3763` → after: `L3714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3714) · [Before (L3763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3763)

```diff
-           if (Ck && (Hk = Xk && 0 !== (kk.buttons & so(ek)) ? Hk | 1 << ek : Hk & ~(1 << ek)), !Xk) return; - 1 === ek && 0 !== kk.buttons && (vk = !0);
+           if (Bh && (Gh = xh && 0 !== (hh.buttons & zk(bh)) ? Gh | 1 << bh : Gh & ~(1 << bh)), !xh) return; - 1 === bh && 0 !== hh.buttons && (yh = !0);
```

#### 362. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3774` → after: `L3725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3725) · [Before (L3774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3774)

```diff
-           if ((0, To.c)()) return;
+           if ((0, kk.d)()) return;
```

#### 363. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3777` → after: `L3728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3728) · [Before (L3777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3777)

```diff
-           if (!Vk() && (0, PC.V)() && (0, PC.c)() && (Nk = !0, !gk)) return void(Ik |= Xk);
+           if (!Rh() && (0, fB.O)() && (0, fB.e)() && (Ah = !0, !Uh)) return void(Dh |= xh);
```

#### 364. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3780` → after: `L3731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3731) · [Before (L3780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3780)

```diff
-           void 0 !== Sk && (Wk[kk.button] = Sk, Ck.inspect(kk, Sk, !0)), pk() && nk(kk, 0, 0), ek(oX.Wb.MouseDown, kk.button, kk.clientX, kk.clientY, (0, DS.n)(ho(kk), kk.timeStamp)), tk |= Xk, void 0 !== Sk && Ck.keyPressed(Sk)
+           void 0 !== Vh && (eh[hh.button] = Vh, Bh.inspect(hh, Vh, !0)), Yh() && Qh(hh, 0, 0), bh(Vx.Kb.MouseDown, hh.button, hh.clientX, hh.clientY, (0, qV.o)(Fk(hh), hh.timeStamp)), jh |= xh, void 0 !== Vh && Bh.keyPressed(Vh)
```

#### 365. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3798` → after: `L3749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3749) · [Before (L3798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3798)

```diff
-         (Vk() || (0, PC.w)() && (0, HX.q)()) && (kk.ctrlKey || Yk && !document.fullscreenElement) && kk.preventDefault()
+         (Rh() || (0, fB.q)() && (0, Gx.E)()) && (hh.ctrlKey || nh && !document.fullscreenElement) && hh.preventDefault()
```

#### 366. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3801` → after: `L3752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3752) · [Before (L3801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3801)

```diff
-         ke(kk), xk(kk), Ok(kk, -1, !1), Gk(oX.Wb.Wheel, kk.deltaMode, kk.deltaX, kk.deltaY, 0)
+         uh(hh), Xh(hh), rh(hh, -1, !1), Zh(Vx.Kb.Wheel, hh.deltaMode, hh.deltaX, hh.deltaY, 0)
```

#### 367. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3813` → after: `L3764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3764) · [Before (L3813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3813)

```diff
-       Ce((0, PC.w)()), Sk.push((0, PC.F)(Ce)), Sk.push((() => {
+       bb((0, fB.q)()), Vh.push((0, fB.y)(bb)), Vh.push((() => {
```

#### 368. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3827-L3829` → after: `L3778-L3780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3778-L3780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3778-L3780) · [Before (L3827-L3829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3827-L3829)

```diff
-           qo(Ck.timeStamp, kk === oX.Wb.TouchMove);
-           const Xk = (0, DS.n)(ho(Ck), Ck.timeStamp);
-           kk !== oX.Wb.TouchStart && kk !== oX.Wb.TouchMove || ((kk, Ck) => {
+           dk(Bh.timeStamp, hh === Vx.Kb.TouchMove);
+           const xh = (0, qV.o)(Fk(Bh), Bh.timeStamp);
+           hh !== Vx.Kb.TouchStart && hh !== Vx.Kb.TouchMove || ((hh, Bh) => {
```

#### 369. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3835` → after: `L3786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3786) · [Before (L3835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3835)

```diff
-                 kk || (we.delete(Sk), ek(oX.Wb.TouchCancel, Sk, 0, 0, Ck))
+                 hh || (Ob.delete(Vh), bh(Vx.Kb.TouchCancel, Vh, 0, 0, Bh))
```

#### 370. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3842-L3843` → after: `L3793-L3794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3793-L3794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3793-L3794) · [Before (L3842-L3843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3842-L3843)

```diff
-             if (kk === oX.Wb.TouchStart && oe(Ck) && Se.add(Ck.identifier), Se.has(Ck.identifier)) {
-               kk !== oX.Wb.TouchEnd && kk !== oX.Wb.TouchCancel || Se.delete(Ck.identifier), Tk = !0;
+             if (hh === Vx.Kb.TouchStart && Vb(Bh) && xb.add(Bh.identifier), xb.has(Bh.identifier)) {
+               hh !== Vx.Kb.TouchEnd && hh !== Vx.Kb.TouchCancel || xb.delete(Bh.identifier), kh = !0;
```

#### 371. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3848` → after: `L3799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3799) · [Before (L3848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3848)

```diff
-             Tk ||= ik, kk === oX.Wb.TouchStart ? ik && we.add(wk) : kk !== oX.Wb.TouchMove && we.delete(wk)
+             kh ||= vh, hh === Vx.Kb.TouchStart ? vh && Ob.add(Oh) : hh !== Vx.Kb.TouchMove && Ob.delete(Oh)
```

#### 372. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3851` → after: `L3802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3802) · [Before (L3851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3851)

```diff
-             kk === oX.Wb.TouchStart ? Uo("mfn_touch_game") : kk === oX.Wb.TouchMove && Uo("mfn_drag_game")
+             hh === Vx.Kb.TouchStart ? lk("mfn_touch_game") : hh === Vx.Kb.TouchMove && lk("mfn_drag_game")
```

#### 373. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3854` → after: `L3805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3805) · [Before (L3854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3854)

```diff
-         Ge = ie(oX.Wb.TouchStart);
+         Zb = vb(Vx.Kb.TouchStart);
```

#### 374. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3856` → after: `L3807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3807) · [Before (L3856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3856)

```diff
-         kk.preventDefault(), (0, To.c)() || (Ck.touchStarting(), Ge(kk))
+         hh.preventDefault(), (0, kk.d)() || (Bh.touchStarting(), Zb(hh))
```

#### 375. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3859` → after: `L3810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3810) · [Before (L3859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3859)

```diff
-       }), Tk(kk, "touchmove", ie(oX.Wb.TouchMove), ik), Tk(kk, "touchend", ie(oX.Wb.TouchEnd), ik), Tk(kk, "touchcancel", ie(oX.Wb.TouchCancel), ik);
+       }), kh(hh, "touchmove", vb(Vx.Kb.TouchMove), vh), kh(hh, "touchend", vb(Vx.Kb.TouchEnd), vh), kh(hh, "touchcancel", vb(Vx.Kb.TouchCancel), vh);
```

#### 376. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3862` → after: `L3813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3813) · [Before (L3862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3862)

```diff
-           Gk(kk, Ve(ek.pointerId), ek.clientX - ck, ek.clientY - Ak, (0, DS.n)(ho(ek), ek.timeStamp))
+           Zh(hh, Rb(bh.pointerId), bh.clientX - Kh, bh.clientY - mh, (0, qV.o)(Fk(bh), bh.timeStamp))
```

#### 377. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3870` → after: `L3821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3821) · [Before (L3870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3870)

```diff
-         "pen" === kk.pointerType && 0 === kk.button && (0, PC.w)() && (0, HX.q)() ? (kk.preventDefault(), (0, To.c)() || (Xe.set(kk.pointerId, {
+         "pen" === hh.pointerType && 0 === hh.button && (0, fB.q)() && (0, Gx.E)() ? (hh.preventDefault(), (0, kk.d)() || (Bb.set(hh.pointerId, {
```

#### 378. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3874` → after: `L3825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3825) · [Before (L3874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3874)

```diff
-         }), Ck.touchStarting(), Ye(oX.Wb.TouchStart, kk))) : sk(kk) && (Ek("mousedown", kk), Bk(kk))
+         }), Bh.touchStarting(), nb(Vx.Kb.TouchStart, hh))) : ch(hh) && (zh("mousedown", hh), Mh(hh))
```

#### 379. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3878` → after: `L3829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3829) · [Before (L3878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3878)

```diff
-         if (ek.isTrusted && (zk = null), de.onPointer(ek), lk = (kk => Rk && "touch" === kk.pointerType && 0 === kk.buttons)(ek) ? "mouse" : ek.pointerType, Xe.has(ek.pointerId) && Ye(oX.Wb.TouchMove, ek), "mouse" !== lk && pk() && nk(ek, 0, 0), "mouse" !== ek.pointerType) return … [truncated]
+         if (bh.isTrusted && (Fh = null), ob.onPointer(bh), ih = (hh => Ch && "touch" === hh.pointerType && 0 === hh.buttons)(bh) ? "mouse" : bh.pointerType, Bb.has(bh.pointerId) && nb(Vx.Kb.TouchMove, bh), "mouse" !== ih && Yh() && Qh(bh, 0, 0), "mouse" !== bh.pointerType) return … [truncated]
```

#### 380. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3892` → after: `L3843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3843) · [Before (L3892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3892)

```diff
-         kk.isTrusted && (zk = null), de.onPointer(kk), "mouse" === kk.pointerType && Dk(kk), Xe.delete(kk.pointerId) ? Ye(oX.Wb.TouchEnd, kk) : sk(kk) && (Ek("mouseup", kk), Fk(kk))
+         hh.isTrusted && (Fh = null), ob.onPointer(hh), "mouse" === hh.pointerType && qh(hh), Bb.delete(hh.pointerId) ? nb(Vx.Kb.TouchEnd, hh) : ch(hh) && (zh("mouseup", hh), Eh(hh))
```

#### 381. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3894` → after: `L3845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3845) · [Before (L3894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3894)

```diff
-         de.onPointer(kk), Xe.delete(kk.pointerId) && Ye(oX.Wb.TouchCancel, kk)
+         ob.onPointer(hh), Bb.delete(hh.pointerId) && nb(Vx.Kb.TouchCancel, hh)
```

#### 382. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3904` → after: `L3855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3855) · [Before (L3904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3904)

```diff
-           null !== kk && (Ke = !0, ek(oX.Wb.Resize, 0, kk.cssWidth, kk.cssHeight, (0, DS.h)(kk.renderScale))), yk(), Ck.resized(), 0 === ue && (ue = requestAnimationFrame(Qe))
+           null !== hh && (Tb = !0, bh(Vx.Kb.Resize, 0, hh.cssWidth, hh.cssHeight, (0, qV.j)(hh.renderScale))), wh(), Bh.resized(), 0 === Wb && (Wb = requestAnimationFrame(Hb))
```

#### 383. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3909` → after: `L3860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3860) · [Before (L3909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3909)

```diff
-         kk.isTrusted && (ek(oX.Wb.Focus, 0, 0, 0, 0), Ck.viewShown() && (0, PC.ab)())
+         hh.isTrusted && (bh(Vx.Kb.Focus, 0, 0, 0, 0), Bh.viewShown() && (0, fB.S)())
```

#### 384. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3914` → after: `L3865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3865) · [Before (L3914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3914)

```diff
-           (0, PC.p)(), de.end(!1), Ik = 0
+           (0, fB.k)(), ob.end(!1), Dh = 0
```

#### 385. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3922` → after: `L3873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3873) · [Before (L3922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3922)

```diff
-         Pe(), (0, PC.j)();
+         fb(), (0, fB.g)();
```

#### 386. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3928` → after: `L3879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3879) · [Before (L3928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3928)

```diff
-           for (const [Ck, Xk] of Xe) ek(oX.Wb.TouchCancel, Ve(Ck), Xk.x, Xk.y, (0, DS.n)(0, kk));
+           for (const [Bh, xh] of Bb) bh(Vx.Kb.TouchCancel, Rb(Bh), xh.x, xh.y, (0, qV.o)(0, hh));
```

#### 387. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3930` → after: `L3881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3881) · [Before (L3930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3930)

```diff
-         })(Xk.timeStamp), ek(oX.Wb.Blur, oX.K.KeepTouches, 0, 0, 0)), Yk && Xk.isTrusted && (ko((() => (0, HX.q)() && Ck.viewShown()), (() => {
+         })(xh.timeStamp), bh(Vx.Kb.Blur, Vx.C.KeepTouches, 0, 0, 0)), nh && xh.isTrusted && (uV((() => (0, Gx.E)() && Bh.viewShown()), (() => {
```

#### 388. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3940` → after: `L3891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3891) · [Before (L3940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3940)

```diff
-           document.activeElement instanceof HTMLIFrameElement && (0, HX.q)() && Ck.viewShown() && kk.focus({
+           document.activeElement instanceof HTMLIFrameElement && (0, Gx.E)() && Bh.viewShown() && hh.focus({
```

#### 389. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3946-L3947` → after: `L3897-L3898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3897-L3898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3897-L3898) · [Before (L3946-L3947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3946-L3947)

```diff
-       }), Sk.push((0, HX.j)((() => {
-         Xk.tookItself() && (0, HX.q)() && Ck.viewShown() && kk.focus({
+       }), Vh.push((0, Gx.n)((() => {
+         xh.tookItself() && (0, Gx.E)() && Bh.viewShown() && hh.focus({
```

#### 390. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3953` → after: `L3904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3904) · [Before (L3953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3953)

```diff
-         ek.isTrusted && !document.hasFocus() && (0, HX.q)() && Ck.viewShown() && (window.focus(), kk.focus({
+         bh.isTrusted && !document.hasFocus() && (0, Gx.E)() && Bh.viewShown() && (window.focus(), hh.focus({
```

#### 391. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3957` → after: `L3908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3908) · [Before (L3957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3957)

```diff
-         document.hidden ? (ek(oX.Wb.Blur, 0, 0, 0, 0), xe()) : document.hasFocus() && ek(oX.Wb.Focus, 0, 0, 0, 0)
+         document.hidden ? (bh(Vx.Kb.Blur, 0, 0, 0, 0), Xb()) : document.hasFocus() && bh(Vx.Kb.Focus, 0, 0, 0, 0)
```

#### 392. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3961` → after: `L3912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3912) · [Before (L3961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3961)

```diff
-         Pe(), ek(oX.Wb.Blur, oX.K.Release, 0, 0, 0), Ck.keysReleased(), Pk(), tk = 0, xe(), ek(oX.Wb.Joystick, 0, 0, 0, 0), document.hasFocus() && ek(oX.Wb.Focus, 0, 0, 0, 0)
+         fb(), bh(Vx.Kb.Blur, Vx.C.Release, 0, 0, 0), Bh.keysReleased(), fh(), jh = 0, Xb(), bh(Vx.Kb.Joystick, 0, 0, 0, 0), document.hasFocus() && bh(Vx.Kb.Focus, 0, 0, 0, 0)
```

#### 393. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3963` → after: `L3914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3914) · [Before (L3963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3963)

```diff
-       const ye = () => Uk && !(0, PC.w)() ? oX.Uc.Lockless : oX.Uc.Released,
+       const wb = () => lh && !(0, fB.q)() ? Vx.Ec.Lockless : Vx.Ec.Released,
```

#### 394. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3965` → after: `L3916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3916) · [Before (L3965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3965)

```diff
-           Vk() && (gk = !1, Nk = !1), ek(oX.Wb.PointerLock, Vk() ? oX.Uc.Locked : ye(), 0, 0, 0), (0, PC.U)(Vk(), null === kk || void 0 === kk ? void 0 : kk.timeStamp)
+           Rh() && (Uh = !1, Ah = !1), bh(Vx.Kb.PointerLock, Rh() ? Vx.Ec.Locked : wb(), 0, 0, 0), (0, fB.N)(Rh(), null === hh || void 0 === hh ? void 0 : hh.timeStamp)
```

#### 395. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3970` → after: `L3921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3921) · [Before (L3970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3970)

```diff
-         gk ||= Nk, Nk = !1, (0, PC.E)()
+         Uh ||= Ah, Ah = !1, (0, fB.w)()
```

#### 396. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3973-L3975` → after: `L3924-L3926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3924-L3926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3924-L3926) · [Before (L3973-L3975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3973-L3975)

```diff
-       }), Uk && Sk.push((0, PC.F)((() => {
-         ek(oX.Wb.PointerLock, ye(), 0, 0, 0)
-       }))), Je(), ek(document.hasFocus() ? oX.Wb.Focus : oX.Wb.Blur, 0, 0, 0, 0), Ue(), () => {
+       }), lh && Vh.push((0, fB.y)((() => {
+         bh(Vx.Kb.PointerLock, wb(), 0, 0, 0)
+       }))), tb(), bh(document.hasFocus() ? Vx.Kb.Focus : Vx.Kb.Blur, 0, 0, 0, 0), lb(), () => {
```

#### 397. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3979-L3983` → after: `L3930-L3934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3930-L3934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3930-L3934) · [Before (L3979-L3983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3979-L3983)

```diff
-     var go = Ck(6717),
-       No = Ck(7630),
-       Bo = Ck(40011),
-       Fo = Ck(50);
-     const kT = new Map(wo.e.map(((kk, ek) => [kk, ek]))),
+     var rk = Bh(6600),
+       Uk = Bh(7420),
+       Ak = Bh(39642),
+       Mk = Bh(47);
+     const Ek = new Map(Ok.b.map(((hh, bh) => [hh, bh]))),
```

#### 398. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3988` → after: `L3939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3939) · [Before (L3988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3988)

```diff
-       return `${Fo.c}${kk}`
+       return `${Mk.b}${hh}`
```

#### 399. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3995` → after: `L3946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3946) · [Before (L3995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3995)

```diff
-         const kk = "string" === typeof Ck ? wo.q[Ck] : void 0;
+         const hh = "string" === typeof Bh ? Ok.k[Bh] : void 0;
```

#### 400. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4003` → after: `L3954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3954) · [Before (L4003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4003)

```diff
-         for (const [kk, ek] of Object.entries(wo.i)) this.keys.set(kk, ek);
+         for (const [hh, bh] of Object.entries(Ok.e)) this.keys.set(hh, bh);
```

#### 401. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4018` → after: `L3969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3969) · [Before (L4018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4018)

```diff
-             Tk = Array.isArray(Sk) ? oT(Sk) : wo.i[Ck];
+             kh = Array.isArray(Vh) ? xO(Vh) : Ok.e[Bh];
```

#### 402. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4025-L4026` → after: `L3976-L3977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3976-L3977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3976-L3977) · [Before (L4025-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4025-L4026)

```diff
-           Ck(oX.Wb.Binding, 0, 0, 0, Xk | oX.G.Clear << 8);
-           for (const Tk of [...ek, ...null !== (Sk = wo.m[kk]) && void 0 !== Sk ? Sk : []]) {
+           Bh(Vx.Kb.Binding, 0, 0, 0, xh | Vx.z.Clear << 8);
+           for (const kh of [...bh, ...null !== (Vh = Ok.h[hh]) && void 0 !== Vh ? Vh : []]) {
```

#### 403. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4028` → after: `L3979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3979) · [Before (L4028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4028)

```diff
-             Ck(oX.Wb.Binding, Tk, 0, 0, Xk | oX.G.Add << 8)
+             Bh(Vx.Kb.Binding, kh, 0, 0, xh | Vx.z.Add << 8)
```

#### 404. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4035-L4036` → after: `L3986-L3987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3986-L3987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3986-L3987) · [Before (L4035-L4036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4035-L4036)

```diff
-         for (const Xk of wo.r)
-           for (const ek of null !== (kk = this.keys.get(wo.e[Xk])) && void 0 !== kk ? kk : []) {
+         for (const xh of Ok.m)
+           for (const bh of null !== (hh = this.keys.get(Ok.b[xh])) && void 0 !== hh ? hh : []) {
```

#### 405. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4042` → after: `L3993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3993) · [Before (L4042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4042)

```diff
-           for (const kk of null !== (ek = this.keys.get(Xk)) && void 0 !== ek ? ek : []) {
+           for (const hh of null !== (bh = this.keys.get(xh)) && void 0 !== bh ? bh : []) {
```

#### 406. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4052` → after: `L4003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4003) · [Before (L4052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4052)

```diff
-             for (const ek of null !== (Ck = this.keys.get(kk)) && void 0 !== Ck ? Ck : []) {
+             for (const bh of null !== (Bh = this.keys.get(hh)) && void 0 !== Bh ? Bh : []) {
```

#### 407. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4059-L4060` → after: `L4010-L4011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4010-L4011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4010-L4011) · [Before (L4059-L4060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4059-L4060)

```diff
-     var wT = Ck(8620),
-       iT = Ck(43048);
+     var kO = Bh(8399),
+       OO = Bh(42815);
```

#### 408. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4068` → after: `L4019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4019) · [Before (L4068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4068)

```diff
-         return Ck ? `${kk} ${Ck}` : String(kk)
+         return Bh ? `${hh} ${Bh}` : String(hh)
```

#### 409. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4074` → after: `L4025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4025) · [Before (L4074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4074)

```diff
-       kk === oX.sb.InputAction && Xk === oX.Tb && dT.push(ek.getUint32(Ck, !0))
+       hh === Vx.lb.InputAction && xh === Vx.Gb && nO.push(bh.getUint32(Bh, !0))
```

#### 410. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4076-L4077` → after: `L4027-L4028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4027-L4028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4027-L4028) · [Before (L4076-L4077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4076-L4077)

```diff
-     var KT = Ck(44917),
-       QT = Ck(42510);
+     var WO = Bh(44657),
+       TO = Bh(42294);
```

#### 411. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4080-L4084` → after: `L4031-L4035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4031-L4035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4031-L4035) · [Before (L4080-L4084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4080-L4084)

```diff
-     var xT = Ck(7231);
-     var cT = Ck(42640),
-       AT = Ck(42571),
-       yT = Ck(42573),
-       UT = Ck(44922),
+     var fO = Bh(7075);
+     var XO = Bh(42419),
+       KO = Bh(42358),
+       mO = Bh(42364),
+       wO = Bh(44665),
```

#### 412. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4090` → after: `L4041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4041) · [Before (L4090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4090)

```diff
-         let Ck = ek >= 0 ? 2 * ek : 2 * -ek - 1;
+         let Bh = bh >= 0 ? 2 * bh : 2 * -bh - 1;
```

#### 413. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4098-L4102` → after: `L4049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4049) · [Before (L4098-L4102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4098-L4102)

```diff
-       const kk = ["length", 0, 1, 33554432, 2, 67108864, 3, "a", "b", 141, 4, "d", "f", 8, 16, "c", "S1Cyk0", "u", 512, 117, "012345", 204, 223, 15, 29, 138, 226, 69, 5, 6, 152, 159, 1023, 63, 128, 12, 218, 43, 255, 217, 32, 24, 7, 18, 10, 19, 64, 130, 65535, 177, "w", "e", "g",  … [truncated]
- 
-       function ek(...ek) {
-         if (ek[kk[0]] = kk[6], ek[kk[1]] === kk[16] + kk[17]) return ek[kk[2]] + ek[kk[4]]
-       }
+       const hh = ["length", 0, "a", 7, 174, 178, "c", 4, 1, "h", 13, "r", !1, 164, 2, 5, "d", 3, 9, 161, !0, "resolv", "e", "then", "postCo", "okies", 33554432, 67108864, "f", void 0, "b", "=", ";", " ", 142, 40, "No redacted path provided", "--version", "-v", " (stan", "dalone", … [truncated]
```

#### 414. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4105-L4128` → after: `L4052-L4056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4052-L4056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4052-L4056) · [Before (L4105-L4128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4105-L4128)

```diff
-       "R35GU9V" in Xk && function(...ek) {
-         function Ck(...ek) {
-           return ek[kk[0]] = kk[2], ek[kk[1]][kk[2]] * kk[5] + (ek[kk[1]][kk[1]] < kk[1] ? kk[3] | ek[kk[1]][kk[1]] : ek[kk[1]][kk[1]])
-         }
- 
-         function Xk(...ek) {
-           switch (ek[kk[0]] = kk[2], ((ek[kk[1]] & kk[3]) !== kk[1]) * kk[2] + (ek[kk[1]] < kk[1]) * kk[4]) {
-             case kk[1]:
-               return [ek[kk[1]] % kk[3], Math.trunc(ek[kk[1]] / kk[5])];
-             case kk[2]:
-               return [ek[kk[1]] % kk[3] - kk[3], Math.trunc(ek[kk[1]] / kk[5]) + kk[2]];
-             case kk[4]:
-               return [((ek[kk[1]] + kk[3]) % kk[3] + kk[3]) % kk[3], Math.round(ek[kk[1]] / kk[5])];
-             case kk[6]:
-               return [ek[kk[1]] % kk[3], Math.trunc(ek[kk[1]] / kk[5])]
-           }
- ... (8 more removed lines; see GitHub link above)
+       const xh = (0, lO[hh[11]])("aGFyZHdhcmVDb25jdXJyZW5jeQ=="),
+         Vh = (0, lO[hh[11]])("QkFCWUxPTg=="),
+         kh = (0, lO[hh[11]])("QW5kZXNpdGU="),
+         Oh = (0, lO[hh[11]])("U21vb3RoIEdyYW5pdGU="),
+         vh = (0, lO[hh[11]])("RGlvcml0ZQ=="),
```

#### 415. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4134-L4139` → after: `L4072-L4079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4072-L4079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4072-L4079) · [Before (L4134-L4139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4134-L4139)

```diff
-             ["postJsonWithMetricsCookiesAndCustomRespons" + kk[51]]: Vk
-           }] = await Promise.all([Promise[kk[56] + kk[51]]()[kk[57]](((...ek) => (ek[kk[0]] = kk[1], "thIQfG" in Xk && function(...ek) {
-             dk(ek[kk[0]] = kk[1], ek[kk[7]] = function(...ek) {
-               for (dk(ek[kk[0]] = kk[2], ek[kk[2]] = kk[1], ek[-kk[53]] = {}, ek[kk[27]] = kk[1], ek[kk[54]] = kk[1], ek[kk[28]] = kk[1], ek[kk[12]] = ek[kk[1]].length), ek[kk[52]] = kk[1]; ek[kk[52]] < ek[kk[12]]; ek[kk[52]]++) {
-                 for (dk(ek[-kk[53]] = {}, ek[kk[27]] = kk[1], ek[kk[54]] = kk[2]), ek[kk[55]] = ek[kk[52]] + kk[2]; ek[kk[55]] < ek[kk[12]]; ek[kk[55]]++) ek[kk[1]][ek[kk[52]]].x !== ek[kk[1]][ek[kk[55]]].x || ek[kk[1]][ek[kk[52]]].y !== ek[kk[1]][ek[kk[55]]].y ? (ek[kk[1]][ek[kk … [truncated]
-                 dk(ek[kk[27]] += ek[kk[54]], ek[kk[2]] = Math.max(ek[kk[2]], ek[kk[27]]))
+             postJsonWithMetricsCookiesAndCustomResponse: Rh
+           }] = await Promise.all([Promise[hh[21] + hh[22]]()[hh[23]](((...xh) => (xh[hh[0]] = hh[1], "ttpAQn" in bh && function(...bh) {
+             nh(bh[hh[0]] = hh[1], bh[hh[2]] = function(...Bh) {
+               return nh(Bh[hh[0]] = hh[8], Bh[hh[2]] = []), (Bh[hh[1]] === hh[8] || Bh[hh[1]] >= hh[7]) && bh[hh[8]](Bh[hh[2]], [], Bh[hh[1]], hh[1]), Bh[hh[2]]
+             }, bh[hh[8]] = function(...Bh) {
+               for (Bh[hh[0]] = hh[7], Bh[hh[13]] = Bh[hh[17]]; Bh[hh[13]] < Bh[hh[14]]; Bh[hh[13]]++) {
+                 if (Bh[hh[8]].length !== Bh[hh[13]]) return;
+                 for (Bh[hh[15]] = hh[1]; Bh[hh[15]] < Bh[hh[14]]; Bh[hh[15]]++) bh[hh[6]](Bh[hh[8]], [Bh[hh[13]], Bh[hh[15]]]) && (nh(Bh[hh[8]].push([Bh[hh[13]], Bh[hh[15]]]), bh[hh[8]](Bh[hh[1]], Bh[hh[8]], Bh[hh[14]], Bh[hh[13]] + hh[8])), Bh[hh[8]].length === Bh[hh[14]] && Bh[ … [truncated]
```

#### 416. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4141-L4143` → after: `L4081-L4093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4081-L4093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4081-L4093) · [Before (L4141-L4143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4141-L4143)

```diff
-               return ek[kk[2]]
-             }, console.log(ek[kk[7]]))
-           }(), Ck(1522)))), Promise[kk[56] + kk[51]]()[kk[57]]((() => Ck(1420)))]), Yk = ik.getHttpUrlFromWebSocketUrl(ek.endpoint), uk = ek[kk[59] + kk[60]] === kk[194] ? kk[58] : await ek[kk[59] + kk[60]]();
+             }, bh[hh[16]] = function(...bh) {
+               for (nh(bh[hh[0]] = hh[8], bh[hh[8]] = [], bh[hh[18]] = bh[hh[1]].length), bh[hh[17]] = hh[1]; bh[hh[17]] < bh[hh[18]]; bh[hh[17]]++)
+                 for (bh[hh[8]][bh[hh[17]]] = "", bh[hh[19]] = hh[1]; bh[hh[19]] < bh[hh[18]]; bh[hh[19]]++) bh[hh[8]][bh[hh[17]]] += bh[hh[1]][bh[hh[17]]][hh[8]] === bh[hh[19]] ? "Q" : ".";
+               return bh[hh[8]]
+             }, bh[hh[6]] = function(bh, Bh) {
+               var xh, Vh = bh.length;
+               for (xh = hh[1]; xh < Vh; xh++) {
+                 if (bh[xh][hh[1]] === Bh[hh[1]] || bh[xh][hh[8]] === Bh[hh[8]]) return hh[12];
+                 if (Math.abs((bh[xh][hh[1]] - Bh[hh[1]]) / (bh[xh][hh[8]] - Bh[hh[8]])) === hh[8]) return hh[12]
+               }
+               return hh[20]
+             }, console.log(bh[hh[2]]))
+           }(), Bh(1473)))), Promise[hh[21] + hh[22]]()[hh[23]]((() => Bh(1391)))]), oh = vh.getHttpUrlFromWebSocketUrl(xh.endpoint), Wh = null === xh[hh[24] + hh[25]] ? hh[29] : await xh[hh[24] + hh[25]]();
```

#### 417. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4149-L4154` → after: `L4099-L4116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4099-L4116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4099-L4116) · [Before (L4149-L4154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4149-L4154)

```diff
-         "oB2Yo3" in Xk && function(...ek) {
-           dk(ek[kk[0]] = kk[1], ek[kk[2]] = function(...ek) {
-             for (dk(ek[kk[0]] = kk[2], ek[kk[7]] = ek[kk[1]].length, ek[kk[4]] = [], ek[kk[15]] = kk[1]), ek[-kk[61]] = kk[1]; ek[-kk[61]] < ek[kk[7]]; ek[-kk[61]]++) ek[kk[4]].push(ek[-kk[61]] !== kk[1] && ek[kk[1]][ek[-kk[61]]] > ek[kk[1]][ek[-kk[61]] - kk[2]] ? ek[kk[4]][ek[-k … [truncated]
-             for (ek[kk[51]] = ek[kk[7]] - kk[2]; ek[kk[51]] >= kk[1]; ek[kk[51]]--) ek[kk[51]] !== ek[kk[7]] - kk[2] && ek[kk[1]][ek[kk[51]]] > ek[kk[1]][ek[kk[51]] + kk[2]] && (ek[kk[4]][ek[kk[51]]] = Math.max(ek[kk[4]][ek[kk[51]]], ek[kk[4]][ek[kk[51]] + kk[2]] + kk[2])), ek[kk … [truncated]
-             return ek[kk[15]]
-           }, console.log(ek[kk[2]]))
+         "BDLoTjB" in bh && function(...bh) {
+           function Bh(...bh) {
+             return bh[hh[0]] = hh[8], bh[hh[1]][hh[8]] * hh[27] + (bh[hh[1]][hh[1]] < hh[1] ? hh[26] | bh[hh[1]][hh[1]] : bh[hh[1]][hh[1]])
+           }
+ 
+           function xh(...bh) {
+             switch (bh[hh[0]] = hh[8], ((bh[hh[1]] & hh[26]) !== hh[1]) * hh[8] + (bh[hh[1]] < hh[1]) * hh[14]) {
+               case hh[1]:
+                 return [bh[hh[1]] % hh[26], Math.trunc(bh[hh[1]] / hh[27])];
+               case hh[8]:
+                 return [bh[hh[1]] % hh[26] - hh[26], Math.trunc(bh[hh[1]] / hh[27]) + hh[8]];
+               case hh[14]:
+                 return [((bh[hh[1]] + hh[26]) % hh[26] + hh[26]) % hh[26], Math.round(bh[hh[1]] / hh[27])];
+               case hh[17]:
+                 return [bh[hh[1]] % hh[26], Math.trunc(bh[hh[1]] / hh[27])]
+             }
+ ... (2 more added lines; see GitHub link above)
```

#### 418. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4163-L4217` → after: `L4125-L4126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4125-L4126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4125-L4126) · [Before (L4163-L4217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4163-L4217)

```diff
-           function Tk() {
-             ! function(...ek) {
-               function Ck(...ek) {
-                 for (dk(ek[kk[0]] = kk[2], ek[kk[7]] = [], ek[kk[4]] = kk[1], ek[-kk[62]] = ek[kk[1]].length, ek[kk[10]] = kk[58], ek[kk[51]] = kk[58]); ek[kk[4]] < ek[-kk[62]];) dk(ek[kk[10]] = ek[kk[1]].charCodeAt(ek[kk[4]]++), ek[kk[10]] >= kk[63] && ek[kk[10]] <= kk[64] && ek … [truncated]
-                 return ek[kk[7]]
-               }
- 
-               function Xk(...ek) {
-                 if (ek[kk[0]] = kk[2], ek[kk[1]] >= kk[63] && ek[kk[1]] <= kk[67]) throw Error("Lone surrogate U+" + ek[kk[1]].toString(kk[14]).toUpperCase() + " is not a scalar value")
-               }
- 
-               function Sk(...Ck) {
-                 return Ck[kk[0]] = kk[4], ek[kk[2]](Ck[kk[1]] >> Ck[kk[2]] & kk[33] | kk[34])
-               }
- 
-               function Tk(...Ck) {
- ... (39 more removed lines; see GitHub link above)
+           await Zh(Bh, "/persisted/keep-alive", {
+             type: "vW",
```

#### 419. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4219` → after: `L4128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4128) · [Before (L4219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4219)

```diff
-           }, kk[6])
+           }, hh[17])
```

#### 420. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4224` → after: `L4133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4133) · [Before (L4224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4224)

```diff
-       const Yk = (...ek) => (ek[kk[0]] = kk[4], Object.getOwnPropertyDescriptor(ek[kk[1]], ek[kk[2]]));
+       const Rh = (...bh) => (bh[hh[0]] = hh[14], Object.getOwnPropertyDescriptor(bh[hh[1]], bh[hh[8]]));
```

#### 421. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4229-L4273` → after: `L4138-L4140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4138-L4140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4138-L4140) · [Before (L4229-L4273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4229-L4273)

```diff
-       nT = (...ek) => {
-         if (ek[kk[0]] = kk[1], "godoI9m" in Xk && function(...ek) {
-             ek[kk[0]] = kk[1]
-           }(), (kk[1], RT.M)(), Yk(navigator, Sk) !== kk[58]) {
-           function Ck(...ek) {
-             dk(ek[kk[0]] = kk[1], ek[kk[7]] = function(...ek) {
-               for (dk(ek[kk[0]] = kk[2], ek[-kk[77]] = kk[1], ek[-kk[76]] = {}, ek[kk[6]] = kk[1], ek[kk[10]] = kk[1], ek[kk[51]] = kk[1], ek[kk[12]] = ek[kk[1]].length), ek[kk[42]] = kk[1]; ek[kk[42]] < ek[kk[12]]; ek[kk[42]]++) {
-                 for (dk(ek[-kk[76]] = {}, ek[kk[6]] = kk[1], ek[kk[10]] = kk[2]), ek[kk[13]] = ek[kk[42]] + kk[2]; ek[kk[13]] < ek[kk[12]]; ek[kk[13]]++) ek[kk[1]][ek[kk[42]]].x !== ek[kk[1]][ek[kk[13]]].x || ek[kk[1]][ek[kk[42]]].y !== ek[kk[1]][ek[kk[13]]].y ? (ek[kk[1]][ek[kk[ … [truncated]
-                 dk(ek[kk[6]] += ek[kk[10]], ek[-kk[77]] = Math.max(ek[-kk[77]], ek[kk[6]]))
-               }
-               return ek[-kk[77]]
-             }, console.log(ek[kk[7]]))
-           }
-           return "G7BMZu" in Xk && Ck(), wk
-         }
-         if (Yk(window, Tk) === kk[58]) {
- ... (29 more removed lines; see GitHub link above)
+       YO = () => ((0, lO.M)(), Rh(navigator, xh) !== hh[29] ? kh : Rh(window, Vh) === hh[29] ? Oh : vh), QO = async xh => {
+         "Fl9k8z" in bh && function(...bh) {
+           bh[hh[0]] = hh[1]
```

#### 422. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4279` → after: `L4146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4146) · [Before (L4279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4279)

```diff
-           "bsHZjr" in Xk && Tk();
+           "lPPmjI" in bh && Vh();
```

#### 423. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4283-L4421` → after: `L4150-L4166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4150-L4166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4150-L4166) · [Before (L4283-L4421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4283-L4421)

```diff
-             } = await Promise[kk[56] + kk[51]]()[kk[57]](((...Sk) => (Sk[kk[0]] = kk[1], "WVk2qu" in Xk && function(...Ck) {
-               dk(Ck[kk[0]] = kk[1], Ck[kk[7]] = function(...Ck) {
-                 function Xk(...ek) {
-                   return ek[kk[0]] = kk[2], Vk(ik(Kk(ek[kk[1]])))
-                 }
- 
-                 function Sk(...ek) {
-                   return ek[kk[0]] = kk[4], Vk(Gk(Kk(ek[kk[1]]), Kk(ek[kk[2]])))
-                 }
- 
-                 function Tk(...ek) {
-                   return ek[kk[0]] = kk[4], Yk(Gk(Kk(ek[kk[1]]), Kk(ek[kk[2]])))
-                 }
- 
-                 function wk(...ek) {
-                   return ek[kk[0]] = kk[6], uk(Gk(Kk(ek[kk[1]]), Kk(ek[kk[2]])), ek[kk[4]])
- ... (123 more removed lines; see GitHub link above)
+             } = await Promise[hh[21] + hh[22]]()[hh[23]](((...xh) => (xh[hh[0]] = hh[1], "YktF6X9" in bh && function(...bh) {
+               nh(bh[hh[0]] = hh[1], bh[hh[2]] = function(...bh) {
+                 for (nh(bh[hh[0]] = hh[8], bh[hh[2]] = bh[hh[1]].length, bh[hh[14]] = [], bh[-hh[35]] = hh[1]), bh[hh[7]] = hh[1]; bh[hh[7]] < bh[hh[2]]; bh[hh[7]]++) bh[hh[14]].push(bh[hh[7]] !== hh[1] && bh[hh[1]][bh[hh[7]]] > bh[hh[1]][bh[hh[7]] - hh[8]] ? bh[hh[14]][bh[hh[7]] … [truncated]
+                 for (bh[hh[34]] = bh[hh[2]] - hh[8]; bh[hh[34]] >= hh[1]; bh[hh[34]]--) bh[hh[34]] !== bh[hh[2]] - hh[8] && bh[hh[1]][bh[hh[34]]] > bh[hh[1]][bh[hh[34]] + hh[8]] && (bh[hh[14]][bh[hh[34]]] = Math.max(bh[hh[14]][bh[hh[34]]], bh[hh[14]][bh[hh[34]] + hh[8]] + hh[8])) … [truncated]
+                 return bh[-hh[35]]
+               }, console.log(bh[hh[2]]))
+             }(), Bh(2410))));
+           await Oh(hh[44] + hh[45] + "post", ((...Bh) => (Bh[hh[0]] = hh[1], "UUqNAY" in bh && (module.exports = async (bh = () => {
+             throw new Error(hh[36])
+           }) => {
+             const Bh = new Set(process.argv.slice(hh[14]));
+             if (!Bh.has(hh[37])) {
+               if (Bh.size !== hh[8]) return hh[12];
+               if (!Bh.has(hh[38])) return hh[12]
+             }
+             return await (async () => void 0 === await bh() ? hh[42] + hh[43] : "")(), hh[20]
+ ... (1 more added lines; see GitHub link above)
```

#### 424. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4425-L4432` → after: `L4170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4170) · [Before (L4425-L4432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4425-L4432)

```diff
-           function uk(...ek) {
-             dk(ek[kk[0]] = kk[1], ek[kk[7]] = function(...Ck) {
-               return dk(Ck[kk[0]] = kk[6], Ck[kk[7]] = {}), Ck[kk[4]].length !== Ck[kk[1]].length + Ck[kk[2]].length ? kk[75] : ek[kk[8]](Ck[kk[1]], Ck[kk[2]], Ck[kk[4]], kk[1], kk[1], kk[1], Ck[kk[7]])
-             }, ek[kk[8]] = function(...Ck) {
-               return dk(Ck[kk[0]] = kk[42], Ck[kk[7]] = kk[75]), Ck[kk[28]] >= Ck[kk[4]].length || (Ck[kk[29]]["" + Ck[kk[6]] + Ck[kk[10]] + Ck[kk[28]]] !== kk[58] ? Ck[kk[29]]["" + Ck[kk[6]] + Ck[kk[10]] + Ck[kk[28]]] : (Ck[kk[4]][Ck[kk[28]]] === Ck[kk[1]][Ck[kk[6]]] && Ck[kk[4] … [truncated]
-             }, console.log(ek[kk[7]]))
-           }
-           "B82PUj" in Xk && uk(), console.error(kk[195] + kk[196] + "post failed:", ik)
+           console.error(hh[44] + hh[45] + "post failed:", vh)
```

#### 425. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4436` → after: `L4174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4174) · [Before (L4436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4436)

```diff
-     var ZT = Ck(44829);
+     var LO = Bh(44567);
```

#### 426. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4442-L4444` → after: `L4180-L4182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4180-L4182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4180-L4182) · [Before (L4442-L4444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4442-L4444)

```diff
-         this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.answer = null, this.use = "un … [truncated]
-         const wk = null !== (Sk = Tk.fetch) && void 0 !== Sk ? Sk : fetch;
-         this.seat = (0, XS.l)(kk.endpoint, kk.roomName, kk.joinOptions, {
+         this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.answer = null, this.use = "un … [truncated]
+         const Oh = null !== (Vh = kh.fetch) && void 0 !== Vh ? Vh : fetch;
+         this.seat = (0, BV.k)(hh.endpoint, hh.roomName, hh.joinOptions, {
```

#### 427. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4468` → after: `L4206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4206) · [Before (L4468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4468)

```diff
-         (0, TC.x)(kk);
+         (0, kB.w)(hh);
```

#### 428. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4471` → after: `L4209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4209) · [Before (L4471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4471)

```diff
-             this.abort((0, TC.h)(kk))
+             this.abort((0, kB.i)(hh))
```

#### 429. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4480` → after: `L4218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4218) · [Before (L4480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4480)

```diff
-           if ((0, TC.x)(kk), !ek) throw Sk;
+           if ((0, kB.w)(hh), !bh) throw Vh;
```

#### 430. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4485` → after: `L4223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4223) · [Before (L4485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4485)

```diff
-         if ((0, TC.x)(kk), !(this.ageMs() > aT)) return this.use = "taken", Xk;
+         if ((0, kB.w)(hh), !(this.ageMs() > pO)) return this.use = "taken", xh;
```

#### 431. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4493` → after: `L4231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4231) · [Before (L4493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4493)

```diff
-           if (!(Ck instanceof Xe.j) || Ck.code !== Xk.e.duplicateLobbyNameError.code || 0 === Sk) throw Ck;
+           if (!(Bh instanceof Bb.r) || Bh.code !== xh.e.duplicateLobbyNameError.code || 0 === Vh) throw Bh;
```

#### 432. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4505` → after: `L4243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4243) · [Before (L4505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4505)

```diff
-           vy: Math.round(this.ageMs())
+           fC: Math.round(this.ageMs())
```

#### 433. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4514` → after: `L4252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4252) · [Before (L4514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4514)

```diff
-         const ek = null !== (kk = this.answeredAt) && void 0 !== kk ? kk : {
+         const bh = null !== (hh = this.answeredAt) && void 0 !== hh ? hh : {
```

#### 434. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4525` → after: `L4263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4263) · [Before (L4525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4525)

```diff
-         (0, TC.p)(this.follow.controller, kk)
+         (0, kB.m)(this.follow.controller, hh)
```

#### 435. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4528-L4529` → after: `L4266-L4267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4266-L4267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4266-L4267) · [Before (L4528-L4529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4528-L4529)

```diff
-     var bT = Ck(42258),
-       rT = Ck(44929);
+     var IO = Bh(42001),
+       JO = Bh(44670);
```

#### 436. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4561` → after: `L4299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4299) · [Before (L4561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4561)

```diff
-         if (kk === oX.Oe.Retire) return void(Xk && !Xk.gone && (this.endWorker(ek), Xk.started = !1, this.giveUp(ek, "had its tables trap twice", "every meshing worker's tables trapped twice")));
+         if (hh === Vx.ee.Retire) return void(xh && !xh.gone && (this.endWorker(bh), xh.started = !1, this.giveUp(bh, "had its tables trap twice", "every meshing worker's tables trapped twice")));
```

#### 437. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4566` → after: `L4304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4304) · [Before (L4566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4566)

```diff
-         kk === oX.Oe.Mesh && Xk.heapRetries > 0 && (Xk.heapRetries--, wk = this.pooled(Tk, !0)), wk ??= this.buffer(Tk), new Uint8Array(wk, 0, Tk).set(Ck), Sk.postMessage({
+         hh === Vx.ee.Mesh && xh.heapRetries > 0 && (xh.heapRetries--, Oh = this.pooled(kh, !0)), Oh ??= this.buffer(kh), new Uint8Array(Oh, 0, kh).set(Bh), Vh.postMessage({
```

#### 438. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4610` → after: `L4348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4348) · [Before (L4610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4610)

```diff
-         if (ek.startsWithoutResult >= jT) return void this.giveUp(kk, `failed to start ${jT} times in a row`, "no meshing worker would start");
+         if (bh.startsWithoutResult >= aO) return void this.giveUp(hh, `failed to start ${aO} times in a row`, "no meshing worker would start");
```

#### 439. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4616` → after: `L4354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4354) · [Before (L4616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4616)

```diff
-           return console.warn(`[bloxd-wasm-client] meshing worker ${kk} did not start`, Tk), void this.failStart(kk, `it did not start: ${(0,bT.h)(Tk)}`)
+           return console.warn(`[bloxd-wasm-client] meshing worker ${hh} did not start`, kh), void this.failStart(hh, `it did not start: ${(0,IO.e)(kh)}`)
```

#### 440. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4635` → after: `L4373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4373) · [Before (L4635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4635)

```diff
-           return console.warn(`[bloxd-wasm-client] meshing worker ${kk} could not be sent the module`, Tk), Sk.terminate(), ek.worker = null, void this.failStart(kk, `it could not be sent the module: ${(0,bT.h)(Tk)}`)
+           return console.warn(`[bloxd-wasm-client] meshing worker ${hh} could not be sent the module`, kh), Vh.terminate(), bh.worker = null, void this.failStart(hh, `it could not be sent the module: ${(0,IO.e)(kh)}`)
```

#### 441. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4637-L4638` → after: `L4375-L4376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4375-L4376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4375-L4376) · [Before (L4637-L4638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4637-L4638)

```diff
-         ek.watch = new rT.g(rT.c, (ek => {
-           this.lose(kk, (0, rT.i)(ek), (() => {
+         bh.watch = new JO.h(JO.b, (bh => {
+           this.lose(hh, (0, JO.k)(bh), (() => {
```

#### 442. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4647` → after: `L4385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4385) · [Before (L4647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4647)

```diff
-             hT(Ck), Ck.started = !0, this.options.write(0, oX.Ke.WorkerStarted, 0, kk, 0, LT);
+             FO(Bh), Bh.started = !0, this.options.write(0, Vx.be.WorkerStarted, 0, hh, 0, NO);
```

#### 443. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4657` → after: `L4395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4395) · [Before (L4657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4657)

```diff
-             const Xk = ek.status === oX.Zb.Trapped;
+             const xh = bh.status === Vx.Ob.Trapped;
```

#### 444. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4660` → after: `L4398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4398) · [Before (L4660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4660)

```diff
-               else if (Ck.startsWithoutResult = 0, Ck.trapsWithoutResult = 0, ek.status === oX.Zb.Refused) {
+               else if (Bh.startsWithoutResult = 0, Bh.trapsWithoutResult = 0, bh.status === Vx.Ob.Refused) {
```

#### 445. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4667` → after: `L4405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4405) · [Before (L4667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4667)

```diff
-                 this.countFailedJob(GX.d.test(Ck), "light_refused_input", Ck), this.logRefusal(kk, Ck)
+                 this.countFailedJob(Zx.c.test(Bh), "light_refused_input", Bh), this.logRefusal(hh, Bh)
```

#### 446. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4669` → after: `L4407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4407) · [Before (L4669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4669)

```diff
-               ek.status === oX.Zb.HeapRefused && (Ck.heapRetries = Math.min(Ck.heapRetries + 1, 4), this.logHeapRefusal(kk))
+               bh.status === Vx.Ob.HeapRefused && (Bh.heapRetries = Math.min(Bh.heapRetries + 1, 4), this.logHeapRefusal(hh))
```

#### 447. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4671` → after: `L4409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4409) · [Before (L4671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4671)

```diff
-             if (this.options.write(ek.jobId, oX.Ke.JobResult, ek.status, kk, ek.workerUs, new Uint8Array(ek.bytes, 0, ek.len)), this.recycle(ek.bytes), ek.spare && this.recycle(ek.spare), !Xk) break;
+             if (this.options.write(bh.jobId, Vx.be.JobResult, bh.status, hh, bh.workerUs, new Uint8Array(bh.bytes, 0, bh.len)), this.recycle(bh.bytes), bh.spare && this.recycle(bh.spare), !xh) break;
```

#### 448. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4673` → after: `L4411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4411) · [Before (L4673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4673)

```diff
-               this.lose(kk, `the tables trapped its wasm: ${ek.trap}`);
+               this.lose(hh, `the tables trapped its wasm: ${bh.trap}`);
```

#### 449. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4678` → after: `L4416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4416) · [Before (L4678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4678)

```diff
-             Ck.gone ||= Sk, this.lose(kk, `a job trapped its wasm: ${ek.trap}`), Sk && this.giveUp(kk, `trapped ${Ck.trapsWithoutResult} jobs in a row`, "every meshing worker kept trapping");
+             Bh.gone ||= Vh, this.lose(hh, `a job trapped its wasm: ${bh.trap}`), Vh && this.giveUp(hh, `trapped ${Bh.trapsWithoutResult} jobs in a row`, "every meshing worker kept trapping");
```

#### 450. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4693-L4694` → after: `L4431-L4432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4431-L4432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4431-L4432) · [Before (L4693-L4694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4693-L4694)

```diff
-         const Xk = (null !== (Ck = this.refusals.get(ek)) && void 0 !== Ck ? Ck : 0) + 1;
-         this.refusals.set(ek, Xk), (0, wS.n)(Xk) && console.warn(`[bloxd-wasm-client] meshing worker ${kk} refused a chunk (${Xk} so far for this reason): ${ek}`)
+         const xh = (null !== (Bh = this.refusals.get(bh)) && void 0 !== Bh ? Bh : 0) + 1;
+         this.refusals.set(bh, xh), (0, OV.n)(xh) && console.warn(`[bloxd-wasm-client] meshing worker ${hh} refused a chunk (${xh} so far for this reason): ${bh}`)
```

#### 451. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4697` → after: `L4435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4435) · [Before (L4697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4697)

```diff
-         this.heapRefusals++, (0, wS.n)(this.heapRefusals) && console.warn(`[bloxd-wasm-client] meshing worker ${kk} was refused memory for a chunk's mesh (${this.heapRefusals} so far)`)
+         this.heapRefusals++, (0, OV.n)(this.heapRefusals) && console.warn(`[bloxd-wasm-client] meshing worker ${hh} was refused memory for a chunk's mesh (${this.heapRefusals} so far)`)
```

#### 452. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4704` → after: `L4442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4442) · [Before (L4704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4704)

```diff
-           }, console.warn(`[bloxd-wasm-client] meshing worker ${kk} ${ek}: giving up on it`), this.slots.every((kk => kk.gone))) {
+           }, console.warn(`[bloxd-wasm-client] meshing worker ${hh} ${bh}: giving up on it`), this.slots.every((hh => hh.gone))) {
```

#### 453. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4712` → after: `L4450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4450) · [Before (L4712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4712)

```diff
-               return `worker ${ek} ${null!==(Ck=null===(Xk=kk.goneFor)||void 0===Xk?void 0:Xk.why)&&void 0!==Ck?Ck:"went"}`
+               return `worker ${bh} ${null!==(Bh=null===(xh=hh.goneFor)||void 0===xh?void 0:xh.why)&&void 0!==Bh?Bh:"went"}`
```

#### 454. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4714-L4715` → after: `L4452-L4453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4452-L4453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4452-L4453) · [Before (L4714-L4715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4714-L4715)

```diff
-             Sk = 1 === kk.size ? Ck : `no meshing worker is left (${ek.join(", ")})`;
-           this.options.fail(null === Xk.lastLoss ? Sk : `${Sk} (last loss: ${Xk.lastLoss})`)
+             Vh = 1 === hh.size ? Bh : `no meshing worker is left (${bh.join(", ")})`;
+           this.options.fail(null === xh.lastLoss ? Vh : `${Vh} (last loss: ${xh.lastLoss})`)
```

#### 455. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4719` → after: `L4457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4457) · [Before (L4719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4719)

```diff
-         console.warn(`[bloxd-wasm-client] meshing worker ${kk} was lost: ${ek}`), this.endWorker(kk), this.slots[kk].lastLoss = ek, this.stopped || (Ck ? Ck() : this.options.onWorkerLost(ek), this.tellLost(kk), this.restart(kk))
+         console.warn(`[bloxd-wasm-client] meshing worker ${hh} was lost: ${bh}`), this.endWorker(hh), this.slots[hh].lastLoss = bh, this.stopped || (Bh ? Bh() : this.options.onWorkerLost(bh), this.tellLost(hh), this.restart(hh))
```

#### 456. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4739` → after: `L4477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4477) · [Before (L4739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4739)

```diff
-         ek.started && (ek.started = !1, this.options.write(0, oX.Ke.WorkerLost, 0, kk, 0, LT))
+         bh.started && (bh.started = !1, this.options.write(0, Vx.be.WorkerLost, 0, hh, 0, NO))
```

#### 457. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4743` → after: `L4481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4481) · [Before (L4743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4743)

```diff
-         return null !== (ek = this.pooled(kk)) && void 0 !== ek ? ek : new ArrayBuffer(Math.max(16384, kk))
+         return null !== (bh = this.pooled(hh)) && void 0 !== bh ? bh : new ArrayBuffer(Math.max(16384, hh))
```

#### 458. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4769-L4775` → after: `L4507-L4513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4507-L4513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4507-L4513) · [Before (L4769-L4775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4769-L4775)

```diff
-     var ET = Ck(42508),
-       sT = Ck(42527),
-       IT = Ck(44934),
-       tT = Ck(44943),
-       WT = (Ck(42562), Ck(42283)),
-       HT = Ck(44948),
-       vT = Ck(42676);
+     var qO = Bh(42285),
+       zO = Bh(42306),
+       cO = Bh(44672),
+       DO = Bh(44679),
+       jO = (Bh(42348), Bh(42027)),
+       eO = Bh(44682),
+       GO = Bh(42454);
```

#### 459. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4783` → after: `L4521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4521) · [Before (L4783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4783)

```diff
-       const ek = await (0, HT.f)(kk);
+       const bh = await (0, eO.l)(hh);
```

#### 460. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4789` → after: `L4527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4527) · [Before (L4789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4789)

```diff
-         } = (0, vT.s)(ek);
+         } = (0, GO.u)(bh);
```

#### 461. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4802` → after: `L4540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4540) · [Before (L4802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4802)

```diff
-         this.session = kk, this.sources = ek, this.warn = Ck, this.load = Xk, this.nextPoll = 0, this.pK = !1, this.warned = new Set
+         this.session = hh, this.sources = bh, this.warn = Bh, this.load = xh, this.nextPoll = 0, this.UH = !1, this.warned = new Set
```

#### 462. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4813` → after: `L4551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4551) · [Before (L4813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4813)

```diff
-         this.pK = !0
+         this.UH = !0
```

#### 463. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4819` → after: `L4557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4557) · [Before (L4819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4819)

```diff
-           if (Gk = await this.sources.blockImageUrl(kk), null === Gk) throw new Error(`block image ${kk} has no URL`);
+           if (Zh = await this.sources.blockImageUrl(hh), null === Zh) throw new Error(`block image ${hh} has no URL`);
```

#### 464. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4823-L4840` → after: `L4561-L4578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4561-L4578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4561-L4578) · [Before (L4823-L4840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4823-L4840)

```diff
-           const ek = null !== (Vk = Gk) && void 0 !== Vk ? Vk : `block image ${kk}`;
-           this.warned.has(ek) || (this.warned.add(ek), this.warn(`sun shadow plane texture ${ek} didn't load: its blocks cast no shadow`, Yk))
-         }
-         this.pK || this.session.setSunShadowTexture(kk, ek, null !== (Ck = null === (Xk = ik) || void 0 === Xk ? void 0 : Xk.width) && void 0 !== Ck ? Ck : 0, null !== (Sk = null === (Tk = ik) || void 0 === Tk ? void 0 : Tk.height) && void 0 !== Sk ? Sk : 0, null === (wk = ik) || … [truncated]
-       }
-     }
-     var NT = Ck(42402),
-       BT = Ck(42656),
-       FT = Ck(45016),
-       kw = Ck(45022),
-       ew = Ck(42544),
-       Cw = Ck(42663),
-       Xw = Ck(42661),
-       Sw = Ck(45035),
-       ow = Ck(42671),
-       Tw = Ck(40195),
- ... (2 more removed lines; see GitHub link above)
+           const bh = null !== (Rh = Zh) && void 0 !== Rh ? Rh : `block image ${hh}`;
+           this.warned.has(bh) || (this.warned.add(bh), this.warn(`sun shadow plane texture ${bh} didn't load: its blocks cast no shadow`, nh))
+         }
+         this.UH || this.session.setSunShadowTexture(hh, bh, null !== (Bh = null === (xh = vh) || void 0 === xh ? void 0 : xh.width) && void 0 !== Bh ? Bh : 0, null !== (Vh = null === (kh = vh) || void 0 === kh ? void 0 : kh.height) && void 0 !== Vh ? Vh : 0, null === (Oh = vh) || … [truncated]
+       }
+     }
+     var UO = Bh(42170),
+       AO = Bh(42435),
+       MO = Bh(44737),
+       EO = Bh(44743),
+       uO = Bh(42335),
+       hv = Bh(42446),
+       bv = Bh(42437),
+       Bv = Bh(44756),
+       xv = Bh(42448),
+       Vv = Bh(39872),
+ ... (2 more added lines; see GitHub link above)
```

#### 465. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4852` → after: `L4590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4590) · [Before (L4852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4852)

```diff
-       return kk.yd() ? Yw ? Promise.reject(new Error("A screenshot is already being taken")) : (Yw = !0, new Promise(((Xk, ik) => {
+       return hh.iW() ? Rv ? Promise.reject(new Error("A screenshot is already being taken")) : (Rv = !0, new Promise(((xh, vh) => {
```

#### 466. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4928` → after: `L4666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4666) · [Before (L4928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4928)

```diff
-               (0, iw.c)(Xk.blob, `bloxd-screenshot-${Xk.width}x${Xk.height}-${Date.now()}.png`)
+               (0, Ov.e)(xh.blob, `bloxd-screenshot-${xh.width}x${xh.height}-${Date.now()}.png`)
```

#### 467. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4937` → after: `L4675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4675) · [Before (L4937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4937)

```diff
-           return kk.yd() ? new Promise(((ek, Ck) => {
+           return hh.iW() ? new Promise(((bh, Bh) => {
```

#### 468. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4949-L4951` → after: `L4687-L4689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4687-L4689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4687-L4689) · [Before (L4949-L4951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4949-L4951)

```diff
-     var Pw = Ck(45039),
-       xw = Ck(42433),
-       Aw = Ck(44776);
+     var tv = Bh(44761),
+       fv = Bh(42200),
+       Xv = Bh(44519);
```

#### 469. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4954-L4956` → after: `L4692-L4694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4692-L4694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4692-L4694) · [Before (L4954-L4956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4954-L4956)

```diff
-     var Rw = Ck(42700),
-       lw = Ck(782),
-       pw = Ck(872);
+     var wv = Bh(42476),
+       lv = Bh(777),
+       Cv = Bh(865);
```

#### 470. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4959` → after: `L4697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4697) · [Before (L4959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4959)

```diff
-       const kk = (0, lw.x)();
+       const hh = (0, lv.A)();
```

#### 471. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4961` → after: `L4699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4699) · [Before (L4961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4961)

```diff
-       const ek = (0, pw.d)(kk);
+       const bh = (0, Cv.e)(hh);
```

#### 472. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4964-L4967` → after: `L4702-L4705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4702-L4705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4702-L4705) · [Before (L4964-L4967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4964-L4967)

```diff
-     var fw = Ck(42485),
-       Zw = Ck(946),
-       aw = Ck(7486),
-       qw = Ck(3288);
+     var Yv = Bh(42258),
+       Qv = Bh(933),
+       Lv = Bh(7279),
+       pv = Bh(3166);
```

#### 473. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4970-L4972` → after: `L4708-L4710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4708-L4710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4708-L4710) · [Before (L4970-L4972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4970-L4972)

```diff
-       const kk = (0, aw.g)(Date.now()),
-         ek = (0, qw.r)();
-       return `${null===kk?"none":`${kk}d`}:${null===ek?"none":(0,Zw.H)(ek)}`
+       const hh = (0, Lv.f)(Date.now()),
+         bh = (0, pv.s)();
+       return `${null===hh?"none":`${hh}d`}:${null===bh?"none":(0,Qv.F)(bh)}`
```

#### 474. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4974` → after: `L4712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4712) · [Before (L4974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4974)

```diff
-     var rw = Ck(45047);
+     var Iv = Bh(44768);
```

#### 475. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4980` → after: `L4718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4718) · [Before (L4980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4980)

```diff
-         aux: oX.Hc.AdStart | (kk ? oX.Hc.PreventMovement : 0),
+         aux: Vx.wc.AdStart | (hh ? Vx.wc.PreventMovement : 0),
```

#### 476. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4984-L4986` → after: `L4722-L4724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4722-L4724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4722-L4724) · [Before (L4984-L4986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4984-L4986)

```diff
-     var zw = Ck(45049),
-       hw = Ck(963),
-       Dw = Ck(6897);
+     var Nv = Bh(44775),
+       gv = Bh(946),
+       Fv = Bh(6785);
```

#### 477. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4989` → after: `L4727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4727) · [Before (L4989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4989)

```diff
-         this.joinEndpoint = kk, this.loadJoin = ek, this.base = void 0, this.current = void 0, this.xK = !1, this.choice = null, this.askAgainFor = null, this.switchedAt = null, this.aliasUnanswered = !1, this.drop = null, this.unproven = null, this.base = kk, this.current = kk
+         this.joinEndpoint = hh, this.loadJoin = bh, this.base = void 0, this.current = void 0, this.zH = !1, this.choice = null, this.askAgainFor = null, this.switchedAt = null, this.aliasUnanswered = !1, this.drop = null, this.unproven = null, this.base = hh, this.current = hh
```

#### 478. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5041` → after: `L4779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4779) · [Before (L5041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5041)

```diff
-         if (this.askAgainFor = null, !(kk <= 1e4) && (this.unproven = null, !this.xK && (this.xK = !0, null !== this.switchedAt))) {
+         if (this.askAgainFor = null, !(hh <= 1e4) && (this.unproven = null, !this.zH && (this.zH = !0, null !== this.switchedAt))) {
```

#### 479. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5052` → after: `L4790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4790) · [Before (L5052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5052)

```diff
-         if (this.xK || !kk.sawSilence()) return;
+         if (this.zH || !hh.sawSilence()) return;
```

#### 480. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5057` → after: `L4795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4795) · [Before (L5057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5057)

```diff
-           this.askAgainFor = "unanswered" === kk ? ek : null
+           this.askAgainFor = "unanswered" === hh ? bh : null
```

#### 481. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5086` → after: `L4824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4824) · [Before (L5086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5086)

```diff
-         return (0, TC.x)(ek), void 0 === Sk || "off" === Sk ? Ck : (kk.asked = !0, "unanswered" === Sk ? (kk.ownUnanswered = !0, {
+         return (0, kB.w)(bh), void 0 === Vh || "off" === Vh ? Bh : (hh.asked = !0, "unanswered" === Vh ? (hh.ownUnanswered = !0, {
```

#### 482. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5115` → after: `L4853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4853) · [Before (L5115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5115)

```diff
-           return this.aliasUnanswered = "unanswered" === Xk, null !== Xk && "unanswered" !== Xk && (console.warn(`[bloxd-wasm-client] silent ${Math.round(kk)} ms after its first word: reconnecting through ${Xk}`), this.base = Xk, this.current = Xk, this.switchedAt = performance.n … [truncated]
+           return this.aliasUnanswered = "unanswered" === xh, null !== xh && "unanswered" !== xh && (console.warn(`[bloxd-wasm-client] silent ${Math.round(hh)} ms after its first word: reconnecting through ${xh}`), this.base = xh, this.current = xh, this.switchedAt = performance.n … [truncated]
```

#### 483. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5122` → after: `L4860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4860) · [Before (L5122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5122)

```diff
-           return void console.warn(`[bloxd-wasm-client] the reconnect's route couldn't ${kk}`, Ck)
+           return void console.warn(`[bloxd-wasm-client] the reconnect's route couldn't ${hh}`, Bh)
```

#### 484. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5126` → after: `L4864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4864) · [Before (L5126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5126)

```diff
-     var sw = Ck(6607);
+     var qv = Bh(6471);
```

#### 485. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5139-L5143` → after: `L4877-L4881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4877-L4881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4877-L4881) · [Before (L5139-L5143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5139-L5143)

```diff
-     var Ww = Ck(44980),
-       Hw = Ck(6452),
-       vw = Ck(6471),
-       mw = Ck(42478),
-       Ow = Ck(6421);
+     var Dv = Bh(44712),
+       jv = Bh(6290),
+       ev = Bh(6306),
+       Gv = Bh(42254),
+       yv = Bh(6256);
```

#### 486. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5146` → after: `L4884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4884) · [Before (L5146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5146)

```diff
-     var Bw = Ck(2050);
+     var Uv = Bh(1952);
```

#### 487. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5150` → after: `L4888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4888) · [Before (L5150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5150)

```diff
-       return null !== (0, iC.h)() || "android" === (0, PS.getOperatingSystem)() && "mali_bifrost" === (0, Zw.A)() ? new ei(kk, ek) : null
+       return null !== (0, vB.g)() || "android" === (0, fV.getOperatingSystem)() && "mali_bifrost" === (0, Qv.x)() ? new Ev(hh, bh) : null
```

#### 488. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5158` → after: `L4896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4896) · [Before (L5158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5158)

```diff
-         }, this.from = [NaN, NaN, NaN], this.at = [NaN, NaN, NaN], this.location = (0, Bw.b)(), this.distance = null, this.polledAtMs = void 0, this.quietSinceMs = null, this.filledMs = null, this.meshed = "mesh10_cut", this.moved = !1, this.over = !1, this.onVisibility = () => {
+         }, this.from = [NaN, NaN, NaN], this.at = [NaN, NaN, NaN], this.location = (0, Uv.c)(), this.distance = null, this.polledAtMs = void 0, this.quietSinceMs = null, this.filledMs = null, this.meshed = "mesh10_cut", this.moved = !1, this.over = !1, this.onVisibility = () => {
```

#### 489. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5189` → after: `L4927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4927) · [Before (L5189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5189)

```diff
-         this.distance = null !== (kk = this.deps.renderDistance()) && void 0 !== kk ? kk : this.distance
+         this.distance = null !== (hh = this.deps.renderDistance()) && void 0 !== hh ? hh : this.distance
```

#### 490. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5203` → after: `L4941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4941) · [Before (L5203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5203)

```diff
-         }), null === this.filledMs && this.readDistance(), (0, Jk.V)({
+         }), null === this.filledMs && this.readDistance(), (0, th.cb)({
```

#### 491. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5206` → after: `L4944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4944) · [Before (L5206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5206)

```diff
-           value: `${kk}:${this.moved?"fill_moved":"fill_stayed"}:${Ci(this.distance)}:${this.meshed}`,
+           value: `${hh}:${this.moved?"fill_moved":"fill_stayed"}:${uv(this.distance)}:${this.meshed}`,
```

#### 492. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5215` → after: `L4953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4953) · [Before (L5215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5215)

```diff
-     var Xi = Ck(45052);
+     var hZ = Bh(44781);
```

#### 493. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5234-L5235` → after: `L4972-L4973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4972-L4973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4972-L4973) · [Before (L5234-L5235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5234-L5235)

```diff
-           own: kk.includes(uS.b),
-           oneShot: kk.includes(uS.f)
+           own: hh.includes(WV.d),
+           oneShot: hh.includes(WV.h)
```

#### 494. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5245` → after: `L4983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4983) · [Before (L5245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5245)

```diff
-         })), this.channel = (null !== (ek = kk.openChannel) && void 0 !== ek ? ek : uS.t)(), null !== this.channel && (this.channel.onmessage = () => {
+         })), this.channel = (null !== (bh = hh.openChannel) && void 0 !== bh ? bh : WV.z)(), null !== this.channel && (this.channel.onmessage = () => {
```

#### 495. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5257` → after: `L4995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4995) · [Before (L5257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5257)

```diff
-           })).catch((kk => (null !== ek && (0, uS.p)(ek), Ck(kk), null)))
+           })).catch((hh => (null !== bh && (0, WV.s)(bh), Bh(hh), null)))
```

#### 496. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5266` → after: `L5004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5004) · [Before (L5266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5266)

```diff
-           return null !== (kk = this.requested) && void 0 !== kk ? kk : null
+           return null !== (hh = this.requested) && void 0 !== hh ? hh : null
```

#### 497. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5274-L5279` → after: `L5012-L5017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5012-L5017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5012-L5017) · [Before (L5274-L5279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5274-L5279)

```diff
-     var oi = Ck(42309),
-       Ti = Ck(42502);
-     var wi = Ck(7677),
-       ii = Ck(42794),
-       Gi = Ck(8325),
-       Vi = Ck(13772);
+     var BZ = Bh(42065),
+       xZ = Bh(42279);
+     var VZ = Bh(7463),
+       kZ = Bh(42580),
+       OZ = Bh(8110),
+       vZ = Bh(13590);
```

#### 498. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5292` → after: `L5030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5030) · [Before (L5292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5292)

```diff
-       return kk === TX.Bc.Waiting ? 3e4 : 5e3
+       return hh === kx.ic.Waiting ? 3e4 : 5e3
```

#### 499. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5360` → after: `L5098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5098) · [Before (L5360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5360)

```diff
-         return "shown" === (null === Xk || void 0 === Xk ? void 0 : Xk.end) && Xk.endedAt >= ek.since ? (this.staleChunks.delete(kk), void this.staleLine(`stale mesh (${kk}) fixed after ${di(Ck-ek.since)} s: job ${Xk.jobId} shown`)) : ek.emptiedAt > 0 ? (this.staleChunks.delete(k … [truncated]
+         return "shown" === (null === xh || void 0 === xh ? void 0 : xh.end) && xh.endedAt >= bh.since ? (this.staleChunks.delete(hh), void this.staleLine(`stale mesh (${hh}) fixed after ${RZ(Bh-bh.since)} s: job ${xh.jobId} shown`)) : bh.emptiedAt > 0 ? (this.staleChunks.delete(h … [truncated]
```

#### 500. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5381` → after: `L5119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5119) · [Before (L5381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5381)

```diff
-         return ` | audit: ${ek.stale} stale, ${ek.due} due of ${ek.checked} chunks${Ck>0?`, ${Ck} stale unlisted`:""}${Xk}`
+         return ` | audit: ${bh.stale} stale, ${bh.due} due of ${bh.checked} chunks${Bh>0?`, ${Bh} stale unlisted`:""}${xh}`
```

#### 501. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5384-L5385` → after: `L5122-L5123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5122-L5123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5122-L5123) · [Before (L5384-L5385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5384-L5385)

```diff
-         const Xk = Object.keys(Yi).filter((kk => 0 !== (ek.flags & TX.Bc[kk]))).map((kk => `, ${Yi[kk]}`)),
-           Sk = ek.shown < 0 ? "no mesh on screen" : `mesh on screen v${ek.shown}`,
+         const xh = Object.keys(ZZ).filter((hh => 0 !== (bh.flags & kx.ic[hh]))).map((hh => `, ${ZZ[hh]}`)),
+           Vh = bh.shown < 0 ? "no mesh on screen" : `mesh on screen v${bh.shown}`,
```

#### 502. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5387-L5389` → after: `L5125-L5127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5125-L5127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5125-L5127) · [Before (L5387-L5389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5387-L5389)

```diff
-           wk = kk => `${di(Ck-kk)} s ago`,
-           ik = void 0 === Tk ? "no job seen" : `last job ${Tk.jobId} sent ${wk(Tk.sentAt)}` + (Tk.receivedAt > 0 ? `, back ${wk(Tk.receivedAt)}` : ", not back") + (null !== Tk.end ? `, ${Tk.end} ${wk(Tk.endedAt)}` : "");
-         return `stale mesh (${kk}) for ${di(Ck-ek.since)} s: voxels v${ek.version}, ${Sk}${Xk.join("")} | ${ik}`
+           Oh = hh => `${RZ(Bh-hh)} s ago`,
+           vh = void 0 === kh ? "no job seen" : `last job ${kh.jobId} sent ${Oh(kh.sentAt)}` + (kh.receivedAt > 0 ? `, back ${Oh(kh.receivedAt)}` : ", not back") + (null !== kh.end ? `, ${kh.end} ${Oh(kh.endedAt)}` : "");
+         return `stale mesh (${hh}) for ${RZ(Bh-bh.since)} s: voxels v${bh.version}, ${Vh}${xh.join("")} | ${vh}`
```

#### 503. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5402` → after: `L5140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5140) · [Before (L5402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5402)

```diff
-         this.remote = (0, Yo.r)(), this.summaryMs = this.remote ? 6e4 : 1e3, this.outlierMs = this.remote ? 1e3 : 100, this.staleMeshes = new Ki((kk => {
+         this.remote = (0, nk.o)(), this.summaryMs = this.remote ? 6e4 : 1e3, this.outlierMs = this.remote ? 1e3 : 100, this.staleMeshes = new oZ((hh => {
```

#### 504. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5408` → after: `L5146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5146) · [Before (L5408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5408)

```diff
-         const Xk = null !== (Ck = this.pending.get(kk)) && void 0 !== Ck ? Ck : [];
+         const xh = null !== (Bh = this.pending.get(hh)) && void 0 !== Bh ? Bh : [];
```

#### 505. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5427` → after: `L5165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5165) · [Before (L5427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5427)

```diff
-         for (const Gk of null !== (ik = this.pending.get(kk)) && void 0 !== ik ? ik : []) {
+         for (const Zh of null !== (vh = this.pending.get(hh)) && void 0 !== vh ? vh : []) {
```

#### 506. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5442` → after: `L5180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5180) · [Before (L5442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5442)

```diff
-         for (const Tk of null !== (Sk = this.pending.get(kk)) && void 0 !== Sk ? Sk : []) {
+         for (const kh of null !== (Vh = this.pending.get(hh)) && void 0 !== Vh ? Vh : []) {
```

#### 507. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5472` → after: `L5210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5210) · [Before (L5472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5472)

```diff
-         this.staleMeshes.recordsLost(), this.line(`${kk} core records lost to a full log`)
+         this.staleMeshes.recordsLost(), this.line(`${hh} core records lost to a full log`)
```

#### 508. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5476` → after: `L5214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5214) · [Before (L5476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5476)

```diff
-           if (200 === Pi && (Pi++, (0, Yo.i)("remesh", "line cap (200) reached: no more remesh lines this page")), Pi > 200) return;
+           if (200 === HZ && (HZ++, (0, nk.h)("remesh", "line cap (200) reached: no more remesh lines this page")), HZ > 200) return;
```

#### 509. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5478` → after: `L5216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5216) · [Before (L5478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5478)

```diff
-         }(0, Yo.i)("remesh", kk)
+         }(0, nk.h)("remesh", hh)
```

#### 510. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5502` → after: `L5240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5240) · [Before (L5502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5502)

```diff
-         this.line(`slow edit (${kk}) shown in ${Tk(Sk.totalMs)} ms: slot ${Tk(Sk.slotMs)}, worker ${Tk(Sk.workerMs)} (${Sk.ahead} ahead, ${Sk.inFlight}/${Sk.capacity} in flight; job ${Tk(Sk.jobMs)}), apply ${Tk(Sk.applyMs)}`)
+         this.line(`slow edit (${hh}) shown in ${kh(Vh.totalMs)} ms: slot ${kh(Vh.slotMs)}, worker ${kh(Vh.workerMs)} (${Vh.ahead} ahead, ${Vh.inFlight}/${Vh.capacity} in flight; job ${kh(Vh.jobMs)}), apply ${kh(Vh.applyMs)}`)
```

#### 511. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5515` → after: `L5253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5253) · [Before (L5515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5515)

```diff
-           this.line(`${Math.round(this.frames/ek)} fps (longest ${Math.round(this.maxFrameMs)} ms) | ${this.jobsSent} jobs sent, up to ${this.maxAhead} ahead on a worker, capacity ${this.maxCapacity} | round trip p50 ${Math.round((0,Vi.d)(Ck,.5))} max ${Math.round((0,Vi.d)(Ck,1)) … [truncated]
+           this.line(`${Math.round(this.frames/bh)} fps (longest ${Math.round(this.maxFrameMs)} ms) | ${this.jobsSent} jobs sent, up to ${this.maxAhead} ahead on a worker, capacity ${this.maxCapacity} | round trip p50 ${Math.round((0,vZ.d)(Bh,.5))} max ${Math.round((0,vZ.d)(Bh,1)) … [truncated]
```

#### 512. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5522` → after: `L5260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5260) · [Before (L5522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5522)

```diff
-           return `${kk}: p50 ${Math.round((0,Vi.d)(ek,.5))} p90 ${Math.round((0,Vi.d)(ek,.9))} max ${Math.round((0,Vi.d)(ek,1))}`
+           return `${hh}: p50 ${Math.round((0,vZ.d)(bh,.5))} p90 ${Math.round((0,vZ.d)(bh,.9))} max ${Math.round((0,vZ.d)(bh,1))}`
```

#### 513. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5540` → after: `L5278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5278) · [Before (L5540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5540)

```diff
-     const ni = TX.Ub + 1,
+     const CZ = kx.yb + 1,
```

#### 514. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5548-L5550` → after: `L5286-L5288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5286-L5288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5286-L5288) · [Before (L5548-L5550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5548-L5550)

```diff
-         for (let Sk = TX.Qb; Sk + TX.Ub <= Ck.length; Sk += TX.Ub) this.hold(Ck, Sk, kk);
-         if (Ck.length >= TX.Qb && Ck[0] > 0) {
-           const ek = new Array(TX.Ub).fill(0);
+         for (let Vh = kx.vb; Vh + kx.yb <= Bh.length; Vh += kx.yb) this.hold(Bh, Vh, hh);
+         if (Bh.length >= kx.vb && Bh[0] > 0) {
+           const bh = new Array(kx.yb).fill(0);
```

#### 515. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5560` → after: `L5298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5298) · [Before (L5560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5560)

```diff
-         for (let Xk = ek; Xk < ek + TX.Ub; Xk++) this.held.push(kk[Xk]);
+         for (let xh = bh; xh < bh + kx.yb; xh++) this.held.push(hh[xh]);
```

#### 516. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5566` → after: `L5304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5304) · [Before (L5566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5566)

```diff
-           Sk = (Tk = Xk[kk + 1], wk = Xk[kk + 2], ik = Xk[kk + 3], `${Tk},${wk},${ik}`);
+           Vh = (kh = xh[hh + 1], Oh = xh[hh + 2], vh = xh[hh + 3], `${kh},${Oh},${vh}`);
```

#### 517. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5569` → after: `L5307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5307) · [Before (L5569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5569)

```diff
-           Vk = Xk[kk + TX.Ub],
+           Rh = xh[hh + kx.yb],
```

#### 518. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5572` → after: `L5310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5310) · [Before (L5572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5572)

```diff
-           case TX.xc.Edit:
+           case kx.ec.Edit:
```

#### 519. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5575-L5576` → after: `L5313-L5314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5313-L5314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5313-L5314) · [Before (L5575-L5576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5575-L5576)

```diff
-           case TX.xc.Sent:
-             this.latest.set(Sk, Gk), this.log.sent(Sk, Gk, Yk, dk, uk, null !== (Ck = this.unshown.get(Sk)) && void 0 !== Ck ? Ck : ci, Vk);
+           case kx.ec.Sent:
+             this.latest.set(Vh, Zh), this.log.sent(Vh, Zh, nh, oh, Wh, null !== (Bh = this.unshown.get(Vh)) && void 0 !== Bh ? Bh : fZ, Rh);
```

#### 520. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5578` → after: `L5316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5316) · [Before (L5578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5578)

```diff
-           case TX.xc.Done: {
+           case kx.ec.Done: {
```

#### 521. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5584` → after: `L5322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5322) · [Before (L5584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5584)

```diff
-           case TX.xc.Failed: {
+           case kx.ec.Failed: {
```

#### 522. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5589` → after: `L5327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5327) · [Before (L5589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5589)

```diff
-           case TX.xc.Shown:
+           case kx.ec.Shown:
```

#### 523. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5592` → after: `L5330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5330) · [Before (L5592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5592)

```diff
-           case TX.xc.Replaced:
+           case kx.ec.Replaced:
```

#### 524. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5595` → after: `L5333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5333) · [Before (L5595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5595)

```diff
-           case TX.xc.Emptied: {
+           case kx.ec.Emptied: {
```

#### 525. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5603` → after: `L5341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5341) · [Before (L5603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5603)

```diff
-           case TX.xc.Stale:
+           case kx.ec.Stale:
```

#### 526. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5606` → after: `L5344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5344) · [Before (L5606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5606)

```diff
-           case TX.xc.Audit:
+           case kx.ec.Audit:
```

#### 527. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5610` → after: `L5348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5348) · [Before (L5610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5610)

```diff
-             console.warn(`[debug:remesh] unknown core record kind ${Xk[kk]}`)
+             console.warn(`[debug:remesh] unknown core record kind ${xh[hh]}`)
```

#### 528. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5626` → after: `L5364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5364) · [Before (L5626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5626)

```diff
-         return yi = kk, (0, Yo.r)() || ((0, Yo.g)("remesh", (() => kk.dump())), (0, Yo.c)("remeshStats", (() => {
+         return KZ = hh, (0, nk.o)() || ((0, nk.f)("remesh", (() => hh.dump())), (0, nk.b)("remeshStats", (() => {
```

#### 529. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5633` → after: `L5371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5371) · [Before (L5633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5633)

```diff
-     var bi = Ck(6489);
+     var pZ = Bh(6334);
```

#### 530. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5642` → after: `L5380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5380) · [Before (L5642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5642)

```diff
-         return ek.length > 0 && (0, Jk._)({
+         return bh.length > 0 && (0, th.jb)({
```

#### 531. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5653` → after: `L5391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5391) · [Before (L5653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5653)

```diff
-           value: "held_n" === ek || "held_none" === ek ? `${ek}:${(0,bi.f)()}` : ek,
+           value: "held_n" === bh || "held_none" === bh ? `${bh}:${(0,pZ.g)()}` : bh,
```

#### 532. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5658` → after: `L5396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5396) · [Before (L5658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5658)

```diff
-     var ji = Ck(6867);
+     var JZ = Bh(6751);
```

#### 533. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5661` → after: `L5399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5399) · [Before (L5661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5661)

```diff
-     var Di = Ck(6497);
+     var NZ = Bh(6349);
```

#### 534. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5667` → after: `L5405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5405) · [Before (L5667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5667)

```diff
-         this.options = kk, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.held = [], this.unanswered = 0, this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this … [truncated]
+         this.options = hh, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.held = [], this.unanswered = 0, this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this … [truncated]
```

#### 535. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5671` → after: `L5409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5409) · [Before (L5671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5671)

```diff
-           if (kk === oX.Oe.WorldgenSeed) {
+           if (hh === Vx.ee.WorldgenSeed) {
```

#### 536. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5682` → after: `L5420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5420) · [Before (L5682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5682)

```diff
-           } else if (kk === oX.Oe.Generate) {
+           } else if (hh === Vx.ee.Generate) {
```

#### 537. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5684-L5685` → after: `L5422-L5423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5422-L5423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5422-L5423) · [Before (L5684-L5685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5684-L5685)

```diff
-           const kk = new DataView(ek.buffer, ek.byteOffset, oX.Fe),
-             Xk = null !== (Ck = this.pool.pop()) && void 0 !== Ck ? Ck : new ArrayBuffer(8192);
+           const hh = new DataView(bh.buffer, bh.byteOffset, Vx.Yd),
+             xh = null !== (Bh = this.pool.pop()) && void 0 !== Bh ? Bh : new ArrayBuffer(8192);
```

#### 538. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5700` → after: `L5438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5438) · [Before (L5700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5700)

```diff
-         this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, oX.Ke.WorldgenStarted, 0, 0, Ii)))
+         this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, Vx.be.WorldgenStarted, 0, 0, sZ)))
```

#### 539. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5708` → after: `L5446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5446) · [Before (L5708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5708)

```diff
-         return (null !== (kk = this.held) && void 0 !== kk ? kk : []).filter((kk => {
+         return (null !== (hh = this.held) && void 0 !== hh ? hh : []).filter((hh => {
```

#### 540. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5756` → after: `L5494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5494) · [Before (L5756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5756)

```diff
-           return console.warn("[bloxd-wasm-client] the world-gen worker did not start", Sk), this.lastLoss = `it did not start (${String(Sk)})`, void this.start()
+           return console.warn("[bloxd-wasm-client] the world-gen worker did not start", Vh), this.lastLoss = `it did not start (${String(Vh)})`, void this.start()
```

#### 541. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5770` → after: `L5508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5508) · [Before (L5770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5770)

```diff
-             Jd: Xk.k.Jd
+             KW: xh.l.KW
```

#### 542. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5773` → after: `L5511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5511) · [Before (L5773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5773)

```diff
-           return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", Sk), this.lastLoss = `it could not be sent the module (${String(Sk)})`, Ck.terminate(), this.worker = null, void this.start()
+           return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", Vh), this.lastLoss = `it could not be sent the module (${String(Vh)})`, Bh.terminate(), this.worker = null, void this.start()
```

#### 543. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5775-L5776` → after: `L5513-L5514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5513-L5514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5513-L5514) · [Before (L5775-L5776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5775-L5776)

```diff
-         this.watch = new rT.g(rT.f, (kk => {
-           this.lose((0, rT.i)(kk), (() => {
+         this.watch = new JO.h(JO.e, (hh => {
+           this.lose((0, JO.k)(hh), (() => {
```

#### 544. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5787` → after: `L5525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5525) · [Before (L5787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5787)

```diff
-               this.coreWaits = !1, this.options.write(0, oX.Ke.WorldgenStarted, 0, 0, Ii);
+               this.coreWaits = !1, this.options.write(0, Vx.be.WorldgenStarted, 0, 0, sZ);
```

#### 545. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5806` → after: `L5544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5544) · [Before (L5806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5806)

```diff
-             if (this.generated = !0, this.unanswered--, ek.status === oX.Zb.Trapped) {
+             if (this.generated = !0, this.unanswered--, bh.status === Vx.Ob.Trapped) {
```

#### 546. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5810` → after: `L5548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5548) · [Before (L5810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5810)

```diff
-             this.startsWithoutResult = 0, this.options.write(ek.ticket, oX.Ke.WorldgenResult, ek.status, ek.workerUs, new Uint8Array(ek.bytes, 0, ek.len)), this.recycle(ek.bytes), ek.spare && this.recycle(ek.spare)
+             this.startsWithoutResult = 0, this.options.write(bh.ticket, Vx.be.WorldgenResult, bh.status, bh.workerUs, new Uint8Array(bh.bytes, 0, bh.len)), this.recycle(bh.bytes), bh.spare && this.recycle(bh.spare)
```

#### 547. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5817` → after: `L5555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5555) · [Before (L5817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5817)

```diff
-         })) : (console.warn(`[bloxd-wasm-client] the world-gen worker trapped ${ek} times: chunks come whole`), this.endWorker(), this.giveUp(), this.options.onWorkerTrapped(kk, ek, !1))
+         })) : (console.warn(`[bloxd-wasm-client] the world-gen worker trapped ${bh} times: chunks come whole`), this.endWorker(), this.giveUp(), this.options.onWorkerTrapped(hh, bh, !1))
```

#### 548. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5820` → after: `L5558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5558) · [Before (L5820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5820)

```diff
-         console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${kk}`), this.lastLoss = kk, this.endWorker(), this.gone || (ek ? ek() : this.options.onWorkerLost(kk, this.generated), this.dropHeld(), this.held = null, this.coreWaits = !0, this.options.write(0, oX.Ke.Wor … [truncated]
+         console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${hh}`), this.lastLoss = hh, this.endWorker(), this.gone || (bh ? bh() : this.options.onWorkerLost(hh, this.generated), this.dropHeld(), this.held = null, this.coreWaits = !0, this.options.write(0, Vx.be.Wor … [truncated]
```

#### 549. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5823` → after: `L5561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5561) · [Before (L5823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5823)

```diff
-         this.gone = !0, this.dropHeld(), this.options.write(0, oX.Ke.WorldgenLost, oX.Pe.Gone, 0, Ii)
+         this.gone = !0, this.dropHeld(), this.options.write(0, Vx.be.WorldgenLost, Vx.ie.Gone, 0, sZ)
```

#### 550. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5934-L5938` → after: `L5672-L5676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5672-L5676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5672-L5676) · [Before (L5934-L5938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5934-L5938)

```diff
-     var YG = Ck(47),
-       dG = Ck(3604),
-       uG = Ck(44717),
-       KG = Ck(45056),
-       QG = Ck(42579);
+     var OR = Bh(45),
+       vR = Bh(4057),
+       ZR = Bh(44458),
+       RR = Bh(44788),
+       nR = Bh(42372);
```

#### 551. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5955` → after: `L5693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5693) · [Before (L5955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5955)

```diff
-       return -1 === ek ? kk : "abcdefghijklmnopqrstuvwxyz" [ek]
+       return -1 === bh ? hh : "abcdefghijklmnopqrstuvwxyz" [bh]
```

#### 552. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5987` → after: `L5725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5725) · [Before (L5987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5987)

```diff
-       return UG(Xk, 0, Xk.length, PG) ? Sk + Tk : Sk + (wk ? function(kk) {
+       return XR(xh, 0, xh.length, WR) ? Vh + kh : Vh + (Oh ? function(hh) {
```

#### 553. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5999` → after: `L5737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5737) · [Before (L5999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5999)

```diff
-         for (let ik = ek - Ck === 2 && UG(kk, Xk, Ck - 1, AG) && -1 !== Sk ? Sk : Xk; ik < ek; ik++) wk += kk[ik];
+         for (let vh = bh - Bh === 2 && XR(hh, xh, Bh - 1, tR) && -1 !== Vh ? Vh : xh; vh < bh; vh++) Oh += hh[vh];
```

#### 554. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6040` → after: `L5778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5778) · [Before (L6040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6040)

```diff
-       return 0 === JG(ek[0], YG.b) ? function(kk, ek) {
+       return 0 === oR(bh[0], OR.d) ? function(hh, bh) {
```

#### 555. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6047-L6049` → after: `L5785-L5787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5785-L5787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5785-L5787) · [Before (L6047-L6049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6047-L6049)

```diff
-           }(kk, ek)) return "blob:" + YG.b;
-         const Ck = (0, RT.o)(RT.ab, bG, [rG(kk, ek)]);
-         return YG.b + (null === Ck ? "" : Ck[1])
+           }(hh, bh)) return "blob:" + OR.d;
+         const Bh = (0, lO.j)(lO._, LR, [pR(hh, bh)]);
+         return OR.d + (null === Bh ? "" : Bh[1])
```

#### 556. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6057` → after: `L5795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5795) · [Before (L6057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6057)

```diff
-       const Xk = (0, RT.o)(RT.ab, aG, [rG(kk, ek)]),
+       const xh = (0, lO.j)(lO._, YR, [pR(hh, bh)]),
```

#### 557. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6075` → after: `L5813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5813) · [Before (L6075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6075)

```diff
-       const Xk = (0, YG.c)(kk);
+       const xh = (0, OR.h)(hh);
```

#### 558. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6089` → after: `L5827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5827) · [Before (L6089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6089)

```diff
-         Gk = (0, RT.o)(RT.ab, Xk, [kk]);
+         Zh = (0, lO.j)(lO._, xh, [hh]);
```

#### 559. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6091` → after: `L5829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5829) · [Before (L6091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6091)

```diff
-         const Ck = (0, RT.o)(RT.ab, Sk, [Gk[0]]),
+         const Bh = (0, lO.j)(lO._, Vh, [Zh[0]]),
```

#### 560. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6096-L6098` → after: `L5834-L5836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5834-L5836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5834-L5836) · [Before (L6096-L6098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6096-L6098)

```diff
-             ek = (0, RT.o)(RT.ab, lG, [Gk[0]]),
-             Xk = null !== (0, RT.o)(RT.ab, pG, [kk]) ? kk : null === ek ? null : ek[1],
-             Sk = null === Xk ? null : (0, RT.o)(RT.ab, Tk, [Xk]);
+             bh = (0, lO.j)(lO._, mR, [Zh[0]]),
+             xh = null !== (0, lO.j)(lO._, wR, [hh]) ? hh : null === bh ? null : bh[1],
+             Vh = null === xh ? null : (0, lO.j)(lO._, kh, [xh]);
```

#### 561. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6101` → after: `L5839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5839) · [Before (L6101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6101)

```diff
-         null !== Ck && (null === wk ? wk = Ck[0] : null === ik && Ck[0] !== wk && (ik = MG(Gk[0], Ck))), Gk = (0, RT.o)(RT.ab, Xk, [kk])
+         null !== Bh && (null === Oh ? Oh = Bh[0] : null === vh && Bh[0] !== Oh && (vh = dR(Zh[0], Bh))), Zh = (0, lO.j)(lO._, xh, [hh])
```

#### 562. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6103` → after: `L5841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5841) · [Before (L6103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6103)

```diff
-       return null !== (Ck = ik) && void 0 !== Ck ? Ck : null === wk ? "none" : "own"
+       return null !== (Bh = vh) && void 0 !== Bh ? Bh : null === Oh ? "none" : "own"
```

#### 563. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6108-L6109` → after: `L5846-L5847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5846-L5847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5846-L5847) · [Before (L6108-L6109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6108-L6109)

```diff
-       const Ck = (0, RT.o)(RT.ab, hG, [ek]);
-       return null === Ck ? kk : kk + ":" + Ck[1] + ":" + Ck[2]
+       const Bh = (0, lO.j)(lO._, aR, [bh]);
+       return null === Bh ? hh : hh + ":" + Bh[1] + ":" + Bh[2]
```

#### 564. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6118` → after: `L5856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5856) · [Before (L6118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6118)

```diff
-         wk = (0, RT.o)(RT.ab, ek, [kk]);
+         Oh = (0, lO.j)(lO._, bh, [hh]);
```

#### 565. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6120-L6122` → after: `L5858-L5860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5858-L5860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5858-L5860) · [Before (L6120-L6122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6120-L6122)

```diff
-         const ik = (0, RT.o)(RT.ab, Ck, [wk[0]]),
-           Gk = null === ik ? (0, RT.o)(RT.ab, lG, [wk[0]]) : null,
-           Vk = null !== Gk && null !== (0, RT.o)(RT.ab, pG, [Gk[1]]) && 0 !== JG(Gk[1], "wasm:") ? Gk[1] : null;
+         const vh = (0, lO.j)(lO._, Bh, [Oh[0]]),
+           Zh = null === vh ? (0, lO.j)(lO._, mR, [Oh[0]]) : null,
+           Rh = null !== Zh && null !== (0, lO.j)(lO._, wR, [Zh[1]]) && 0 !== oR(Zh[1], "wasm:") ? Zh[1] : null;
```

#### 566. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6149` → after: `L5887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5887) · [Before (L6149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6149)

```diff
-         wk = (0, RT.o)(RT.ab, ek, [kk])
+         Oh = (0, lO.j)(lO._, bh, [hh])
```

#### 567. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6177` → after: `L5915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5915) · [Before (L6177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6177)

```diff
-           if (1 === Ck && null !== (0, RT.o)(RT.ab, tG, [Tk])) {
+           if (1 === Bh && null !== (0, lO.j)(lO._, qR, [kh])) {
```

#### 568. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6200` → after: `L5938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5938) · [Before (L6200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6200)

```diff
-       for (let Sk = 0; Sk <= Ck; Sk++) ek ^= Sk === Ck ? kk.length : (0, RT.o)(RT.ib, kk, [Sk]), ek = ek + (ek << 1) + (ek << 4) + (ek << 7) + (ek << 8) + (ek << 24) >>> 0;
+       for (let Vh = 0; Vh <= Bh; Vh++) bh ^= Vh === Bh ? hh.length : (0, lO.j)(lO.hb, hh, [Vh]), bh = bh + (bh << 1) + (bh << 4) + (bh << 7) + (bh << 8) + (bh << 24) >>> 0;
```

#### 569. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6228` → after: `L5966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5966) · [Before (L6228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6228)

```diff
-                 case oX.Xc.StackCheck:
+                 case Vx.Gc.StackCheck:
```

#### 570. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6230` → after: `L5968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5968) · [Before (L6230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6230)

```diff
-                 case oX.Xc.ConfirmMesh:
+                 case Vx.Gc.ConfirmMesh:
```

#### 571. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6232` → after: `L5970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5970) · [Before (L6232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6232)

```diff
-                 case oX.Xc.IndexPassReplaced:
+                 case Vx.Gc.IndexPassReplaced:
```

#### 572. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6234` → after: `L5972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5972) · [Before (L6234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6234)

```diff
-                 case oX.Xc.ProductSubChanged:
+                 case Vx.Gc.ProductSubChanged:
```

#### 573. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6236-L6238` → after: `L5974-L5976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5974-L5976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5974-L5976) · [Before (L6236-L6238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6236-L6238)

```diff
-                 case oX.Xc.RenderStatus:
-                   return ek.bw();
-                 case oX.Xc.Held:
+                 case Vx.Gc.RenderStatus:
+                   return bh.wv();
+                 case Vx.Gc.Held:
```

#### 574. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6240` → after: `L5978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5978) · [Before (L6240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6240)

```diff
-                 case oX.Xc.PlayerKilledSubs:
+                 case Vx.Gc.PlayerKilledSubs:
```

#### 575. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6242` → after: `L5980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5980) · [Before (L6242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6242)

```diff
-                 case oX.Fb: {
+                 case Vx.wb: {
```

#### 576. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6244` → after: `L5982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5982) · [Before (L6244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6244)

```diff
-                   return null === Ck ? 0 : (0, RT.o)(RT.z, RT.mb, [Ck, new RT.d((0, RT.K)(kk()), Xk, Sk)]).written
+                   return null === Bh ? 0 : (0, lO.j)(lO.z, lO.mb, [Bh, new lO.b((0, lO.K)(hh()), xh, Vh)]).written
```

#### 577. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6251` → after: `L5989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5989) · [Before (L6251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6251)

```diff
-             return oX.Mc
+             return Vx.Ac
```

#### 578. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6258` → after: `L5996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5996) · [Before (L6258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6258)

```diff
-         this.write = kk, this.flagsWritten = 0, this.written = (0, RT.u)(null)
+         this.write = hh, this.flagsWritten = 0, this.written = (0, lO.p)(null)
```

#### 579. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6273` → after: `L6011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6011) · [Before (L6273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6273)

```diff
-         0 !== ek && this.write(oX.y.Flags, ek, ek) && (this.flagsWritten |= ek)
+         0 !== bh && this.write(Vx.w.Flags, bh, bh) && (this.flagsWritten |= bh)
```

#### 580. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6276` → after: `L6014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6014) · [Before (L6276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6276)

```diff
-         return this.write(oX.y.Flags, oX.p.OriginStackHit, oX.p.OriginStackHit)
+         return this.write(Vx.w.Flags, Vx.p.OriginStackHit, Vx.p.OriginStackHit)
```

#### 581. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6293` → after: `L6031-L6147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6031-L6147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6031-L6147) · [Before (L6293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6293)

```diff
-     const SV = ["length", 0, 2, 1, 150, 3, 4, void 0, 5, !1, "d", !0, 167, null, "w", "c3RhY2", "cw==", "a", 8, 16, "c", "cBKy1z", 512, "012345", 207, 59, 15, 192, 205, "f", "e", 6, 33, 129, 237, 226, 1023, 157, 63, 128, 12, 30, 255, "b", 19, 32, 24, 7, 18, 10, 64, 65535, 232, 1e … [truncated]
+     const uR = ["length", 0, 1, null, 2, "a", 3, 183, 8, 16, 64, 109, "XVAiyA", 512, "b", "012345", void 0, "d", 163, 15, 197, 6, 4, 125, 5, "c", 159, "e", 104, 1023, 63, 128, 12, 173, 255, 32, 24, 7, 18, 10, 19, 65535, "r", "c3RhY2", "cw==", 25, 204, 198, 1e5, 60, "s=", "/", 96, … [truncated]
+ 
+     function hn(...hh) {
+       if (hh[uR[0]] = uR[6], hh[uR[1]] === uR[12]) return hh[uR[2]] + hh[uR[4]]
+     }
+ 
+     function bn() {}
+ 
+     function Bn() {
+       Bn = function() {}
+     }
+     ER = function(hh) {
+       let bh = arguments[uR[0]] > uR[2] && arguments[uR[2]] !== uR[16] ? arguments[uR[2]] : (...hh) => (hh[uR[0]] = uR[1], "cMolioV" in bn && function() {
+           var hh = function(...hh) {
+             function bh(...hh) {
+               return hh[uR[0]] = uR[2], vh(kh(nh(hh[uR[1]])))
+ ... (101 more added lines; see GitHub link above)
```

#### 582. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6295` → after: `L6149-L6151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6149-L6151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6149-L6151) · [Before (L6295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6295)

```diff
-     function oV() {}
+             function mh(hh) {
+               return Th(hh, uR[37]) ^ Th(hh, uR[38]) ^ Hh(hh, uR[6])
+             }
```

#### 583. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6297-L6315` → after: `L6153-L6161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6153-L6161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6153-L6161) · [Before (L6297-L6315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6297-L6315)

```diff
-     function TV() {
-       TV = function() {}
-     }
-     XV = function(kk) {
-       let ek = arguments[SV[0]] > SV[3] && arguments[SV[3]] !== SV[7] ? arguments[SV[3]] : () => SV[13],
-         Ck = arguments[SV[0]] > SV[2] && arguments[SV[2]] !== SV[7] ? arguments[SV[2]] : SV[13],
-         Xk = arguments[SV[0]] > SV[5] && arguments[SV[5]] !== SV[7] ? arguments[SV[5]] : "";
-       const Sk = window,
-         Tk = (SV[1], RT[SV[14]])("RXJyb3" + SV[122]),
-         wk = (SV[1], RT[SV[14]])(SV[15] + "s="),
-         ik = RT[SV[114]],
-         Vk = (SV[1], RT[SV[14]])(SV[15] + "tUcmFjZUxpbWl0"),
-         Yk = (SV[1], RT[SV[14]])("bmF0aXZl"),
-         dk = [(SV[1], RT[SV[14]])("bWFpbi5qcw=="), (SV[1], RT[SV[14]])("aW5kZXguanM="), (SV[1], RT[SV[14]])("dXNlcnNjcmlwdA=="), (SV[1], RT[SV[14]])("Y29udGVudC5q" + SV[16]), (SV[1], RT[SV[14]])("b3B0aW9ucy5q" + SV[16]), (SV[1], RT[SV[14]])("cG9wdXAuanM="), (SV[1], RT[SV[14]])("L … [truncated]
-         uk = function(kk) {
-           "WPN3sy" in oV && function(...kk) {
- ... (3 more removed lines; see GitHub link above)
+             function wh(...hh) {
+               return hh[uR[0]] = uR[2], Th(hh[uR[1]], uR[102]) ^ Th(hh[uR[1]], uR[40]) ^ Hh(hh[uR[1]], uR[39])
+             }
+ 
+             function lh(...bh) {
+               var Bh, xh, Vh, kh, Oh, vh, Zh, Rh, nh, oh, Wh, Th;
+               for (Bn(bh[uR[0]] = uR[4], bh[uR[5]] = new Array(uR[173], -uR[174], uR[175], -uR[176], uR[177], -uR[178], uR[179], uR[180]), bh[uR[6]] = new Array(uR[10])), Bn(bh[uR[1]][bh[uR[2]] >> uR[24]] |= uR[31] << uR[36] - bh[uR[2]] % uR[35], bh[uR[1]][(bh[uR[2]] + uR[10] >>  … [truncated]
+                 for (Bn(Bh = bh[uR[5]][uR[1]], xh = bh[uR[5]][uR[2]], Vh = bh[uR[5]][uR[4]], kh = bh[uR[5]][uR[6]], Oh = bh[uR[5]][uR[22]], vh = bh[uR[5]][uR[24]], Zh = bh[uR[5]][uR[21]], Rh = bh[uR[5]][uR[37]]), oh = uR[1]; oh < uR[10]; oh++) Bn(bh[uR[6]][oh] = oh < uR[9] ? bh[u … [truncated]
+                 Bn(bh[uR[5]][uR[1]] = Ch(Bh, bh[uR[5]][uR[1]]), bh[uR[5]][uR[2]] = Ch(xh, bh[uR[5]][uR[2]]), bh[uR[5]][uR[4]] = Ch(Vh, bh[uR[5]][uR[4]]), bh[uR[5]][uR[6]] = Ch(kh, bh[uR[5]][uR[6]]), bh[uR[5]][uR[22]] = Ch(Oh, bh[uR[5]][uR[22]]), bh[uR[5]][uR[24]] = Ch(vh, bh[uR[5 … [truncated]
```

#### 584. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6319` → after: `L6229-L6243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6229-L6243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6229-L6243) · [Before (L6319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6319)

```diff
-                 return kk[SV[0]] = SV[2], ik(wk(Yk(kk[SV[1]]), Yk(kk[SV[3]])))
+                 hh[uR[0]] = uR[1];
+                 const bh = require("path"),
+                   {
+                     version: Bh
+                   } = require("../../package"),
+                   {
+                     version: xh
+                   } = require("@redacted/enterprise-plugin/package"),
+                   {
+                     version: Vh
+                   } = require("@redacted/components/package"),
+                   {
+                     sdkVersion: kh
+                   } = require("@redacted/enterprise-plugin");
+                 require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), bh.resolve(__dirname, uR[65] + uR[66] + uR[67])
```

#### 585. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6321` → after: `L6245-L6259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6245-L6259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6245-L6259) · [Before (L6321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6321)

```diff
- 
+               "wiGKZc" + uR[230] in bn && wh(), (0, lO[uR[198]])(mh, Bh, [Kh])
+             }
+             nh = Kh[Oh]
+           }
+           if (bh) {
+             function lh(...hh) {
+               Bn(hh[uR[0]] = uR[1], hh[uR[58]] = function(...hh) {
+                 for (Bn(hh[uR[0]] = uR[2], hh[uR[57]] = uR[1], hh[uR[4]] = {}, hh[uR[6]] = uR[1], hh[uR[22]] = uR[1], hh[uR[24]] = uR[1], hh[uR[28]] = hh[uR[1]].length), hh[uR[37]] = uR[1]; hh[uR[37]] < hh[uR[28]]; hh[uR[37]]++) {
+                   for (Bn(hh[uR[4]] = {}, hh[uR[6]] = uR[1], hh[uR[22]] = uR[2]), hh[uR[8]] = hh[uR[37]] + uR[2]; hh[uR[8]] < hh[uR[28]]; hh[uR[8]]++) hh[uR[1]][hh[uR[37]]].x !== hh[uR[1]][hh[uR[8]]].x || hh[uR[1]][hh[uR[37]]].y !== hh[uR[1]][hh[uR[8]]].y ? (hh[uR[1]][hh[uR[37]]] … [truncated]
+                   Bn(hh[uR[6]] += hh[uR[22]], hh[uR[57]] = Math.max(hh[uR[57]], hh[uR[6]]))
+                 }
+                 return hh[uR[57]]
+               }, console.log(hh[uR[58]]))
+             }
+             if ("rA87m_" + uR[192] in bn && lh(), Wh = (0, OR[uR[60]])(Wh), typeof nh === uR[61]) {
```

#### 586. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6323` → after: `L6261-L6273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6261-L6273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6261-L6273) · [Before (L6323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6323)

```diff
-                 return kk[SV[0]] = SV[2], Gk(wk(Yk(kk[SV[1]]), Yk(kk[SV[3]])))
+                 var bh;
+                 Bn(hh[uR[0]] = uR[1], bh = function(...hh) {
+                   Bn(hh[uR[0]] = uR[2], this.capacity = hh[uR[1]], this.length = uR[1], this.map = {}, this.head = uR[3], this.tail = uR[3])
+                 }, bh.prototype.get = function(...hh) {
+                   var bh;
+                   return Bn(hh[uR[0]] = uR[2], bh = this.map[hh[uR[1]]]), bh ? (this.remove(bh), this.insert(bh.key, bh.val), bh.val) : -uR[2]
+                 }, bh.prototype.put = function(...hh) {
+                   Bn(hh[uR[0]] = uR[4], this.map[hh[uR[1]]] ? (this.remove(this.map[hh[uR[1]]]), this.insert(hh[uR[1]], hh[uR[2]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(hh[uR[1]], hh[uR[2]])) : (this.insert(hh[uR[1]], hh[uR[2]]), this.length++))
+                 }, bh.prototype.remove = function(...hh) {
+                   Bn(hh[uR[0]] = uR[2], hh[uR[2]] = hh[uR[1]].prev, hh[uR[59]] = hh[uR[1]].next), hh[uR[59]] && (hh[uR[59]].prev = hh[uR[2]]), hh[uR[2]] && (hh[uR[2]].next = hh[uR[59]]), this.head === hh[uR[1]] && (this.head = hh[uR[59]]), this.tail === hh[uR[1]] && (this.tail =  … [truncated]
+                 }, bh.prototype.insert = function(...hh) {
+                   Bn(hh[uR[0]] = uR[4], hh[uR[4]] = new List(hh[uR[1]], hh[uR[2]]), this.tail ? (this.tail.next = hh[uR[4]], hh[uR[4]].prev = this.tail, this.tail = hh[uR[4]]) : (this.tail = hh[uR[4]], this.head = hh[uR[4]]), this.map[hh[uR[1]]] = hh[uR[4]])
+                 }, console.log(bh))
```

#### 587. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6325` → after: `L6275-L6341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6275-L6341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6275-L6341) · [Before (L6325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6325)

```diff
- 
+               "MqmasH" + uR[64] in bn && Ch(), nh = (0, OR[uR[60]])(nh)
+             }
+           }
+           const Hh = hh ? oh[uR[0]] : oh[uR[0]] - uR[2];
+           for (let ih = uR[1]; ih < Hh; ih++) {
+             if (eR(Wh, oh[ih])) return {
+               [uR[62]]: Wh,
+               [uR[63]]: oh[ih]
+             };
+             if (typeof nh === uR[61] && eR(nh, oh[ih])) return {
+               [uR[62]]: nh,
+               [uR[63]]: oh[ih]
+             }
+           }
+           return uR[3]
+         },
+ ... (51 more added lines; see GitHub link above)
```

#### 588. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6327` → after: `L6343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6343) · [Before (L6327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6327)

```diff
-                 return kk[SV[0]] = SV[5], Vk(wk(Yk(kk[SV[1]]), Yk(kk[SV[3]])), kk[SV[2]])
+                 return hh[uR[0]] = uR[4], Oh(Vh(vh(hh[uR[1]]), vh(hh[uR[2]])))
```

#### 589. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6331` → after: `L6347-L6358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6347-L6358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6347-L6358) · [Before (L6331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6331)

```diff
-                 return kk[SV[0]] = SV[3], uk(Uk(dk(kk[SV[1]]), kk[SV[1]].length * SV[18]))
+                 return hh[uR[0]] = uR[6],
+                   function(...hh) {
+                     var bh, Bh, xh, Vh;
+                     for (Bn(hh[uR[0]] = uR[4], hh[uR[84]] = hh[uR[2]].length, hh[uR[6]] = Array()), hh[uR[83]] = Array(Math.ceil(hh[uR[1]].length / uR[4])), bh = uR[1]; bh < hh[uR[83]].length; bh++) hh[uR[83]][bh] = hh[uR[1]].charCodeAt(bh * uR[4]) << uR[8] | hh[uR[1]].charCodeAt … [truncated]
+                     for (; hh[uR[83]].length > uR[1];) {
+                       for (Bn(Vh = Array(), xh = uR[1]), bh = uR[1]; bh < hh[uR[83]].length; bh++) Bn(xh = (xh << uR[9]) + hh[uR[83]][bh], Bh = Math.floor(xh / hh[uR[84]]), xh -= Bh * hh[uR[84]]), (Vh.length > uR[1] || Bh > uR[1]) && (Vh[Vh.length] = Bh);
+                       Bn(hh[uR[6]][hh[uR[6]].length] = xh, hh[uR[83]] = Vh)
+                     }
+                     for (hh[uR[85]] = "", bh = hh[uR[6]].length - uR[2]; bh >= uR[1]; bh--) hh[uR[85]] += hh[uR[2]].charAt(hh[uR[6]][bh]);
+                     for (hh[uR[27]] = Math.ceil(hh[uR[1]].length * uR[8] / (Math.log(hh[uR[2]].length) / Math.log(uR[4]))), bh = hh[uR[85]].length; bh < hh[uR[27]]; bh++) hh[uR[85]] = hh[uR[2]][uR[1]] + hh[uR[85]];
+                     return hh[uR[85]]
+                   }(Vh(vh(hh[uR[1]]), vh(hh[uR[2]])), hh[uR[4]])
```

#### 590. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6335-L6341` → after: `L6362-L6366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6362-L6366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6362-L6366) · [Before (L6335-L6341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6335-L6341)

```diff
-                 TV(kk[SV[0]] = SV[2], kk[SV[17]] = dk(kk[SV[1]])), kk[SV[17]].length > SV[19] && (kk[SV[17]] = Uk(kk[SV[17]], kk[SV[1]].length * SV[18]));
-                 var ek = Array(SV[19]),
-                   Ck = Array(SV[19]);
-                 for (kk[SV[5]] = SV[1]; kk[SV[5]] < SV[19]; kk[SV[5]]++) TV(ek[kk[SV[5]]] = 909522486 ^ kk[SV[17]][kk[SV[5]]], Ck[kk[SV[5]]] = 1549556828 ^ kk[SV[17]][kk[SV[5]]]);
-                 return kk[SV[20]] = Uk(ek.concat(dk(kk[SV[3]])), SV[22] + kk[SV[3]].length * SV[18]), uk(Uk(Ck.concat(kk[SV[20]]), function(...kk) {
-                   if (kk[SV[0]] = SV[5], kk[SV[1]] === SV[21]) return kk[SV[3]] + kk[SV[2]]
-                 }(SV[21], SV[22], SV[89])))
+                 Bn(hh[uR[0]] = uR[4], hh[uR[5]] = Zh(hh[uR[1]])), hh[uR[5]].length > uR[9] && (hh[uR[5]] = Kh(hh[uR[5]], hh[uR[1]].length * uR[8]));
+                 var bh = Array(uR[9]),
+                   Bh = Array(uR[9]);
+                 for (hh[uR[72]] = uR[1]; hh[uR[72]] < uR[9]; hh[uR[72]]++) Bn(bh[hh[uR[72]]] = hh[uR[5]][hh[uR[72]]] ^ uR[73], Bh[hh[uR[72]]] = hh[uR[5]][hh[uR[72]]] ^ uR[74]);
+                 return hh[-uR[75]] = Kh(bh.concat(Zh(hh[uR[2]])), uR[13] + hh[uR[2]].length * uR[8]), Rh(Kh(Bh.concat(hh[-uR[75]]), hn(uR[12], uR[13], uR[76])))
```

#### 591. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6344-L6345` → after: `L6369-L6370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6369-L6370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6369-L6370) · [Before (L6344-L6345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6344-L6345)

```diff
-               function ik(...ek) {
-                 ek[SV[0]] = SV[3];
+               function kh(bh) {
+                 var Bh, xh, kh, Oh;
```

#### 592. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6347` → after: `L6372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6372) · [Before (L6347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6347)

```diff
-                   kk[SV[17]]
+                   hh[uR[5]]
```

#### 593. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6349` → after: `L6374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6374) · [Before (L6349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6349)

```diff
-                   kk[SV[17]] = SV[1]
+                   hh[uR[5]] = uR[1]
```

#### 594. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6351-L6352` → after: `L6376-L6377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6376-L6377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6376-L6377) · [Before (L6351-L6352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6351-L6352)

```diff
-                 for (TV(ek[-SV[25]] = kk[SV[17]] ? SV[23] + "6789ABCDEF" : SV[23] + "6789abcdef", ek[SV[2]] = "", ek[-SV[24]] = SV[7]), ek[SV[10]] = SV[1]; ek[SV[10]] < ek[SV[1]].length; ek[SV[10]]++) TV(ek[-SV[24]] = ek[SV[1]].charCodeAt(ek[SV[10]]), ek[SV[2]] += ek[-SV[25]].cha … [truncated]
-                 return ek[SV[2]]
+                 for (Bn(Bh = hh[uR[5]] ? uR[15] + uR[77] + uR[78] : uR[15] + uR[79] + uR[80], xh = "", kh = void 0), Oh = uR[1]; Oh < bh.length; Oh++) Bn(kh = bh.charCodeAt(Oh), xh += Bh.charAt(kh >>> uR[22] & uR[19]) + Bh.charAt(kh & uR[19]));
+                 return xh
```

#### 595. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6356` → after: `L6381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6381) · [Before (L6356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6356)

```diff
-                 ek[SV[0]] = SV[3];
+                 bh[uR[0]] = uR[2];
```

#### 596. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6358` → after: `L6383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6383) · [Before (L6358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6358)

```diff
-                   kk[SV[27]]
+                   hh[uR[2]]
```

#### 597. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6360-L6372` → after: `L6385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6385) · [Before (L6360-L6372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6360-L6372)

```diff
-                   kk[SV[27]] = ""
-                 }
-                 for (TV(ek[SV[17]] = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", ek[SV[2]] = "", ek[SV[5]] = ek[SV[1]].length), ek[SV[28]] = SV[1]; ek[SV[28]] < ek[SV[5]]; ek[SV[28]] += SV[5])
-                   for (ek[SV[30]] = ek[SV[1]].charCodeAt(ek[SV[28]]) << SV[19] | (ek[SV[28]] + SV[3] < ek[SV[5]] ? ek[SV[1]].charCodeAt(ek[SV[28]] + SV[3]) << SV[18] : SV[1]) | (ek[SV[28]] + SV[2] < ek[SV[5]] ? ek[SV[1]].charCodeAt(ek[SV[28]] + SV[2]) : SV[1]), ek[SV[29]] = SV[1] … [truncated]
-                 return ek[SV[2]]
-               }
- 
-               function Vk(...kk) {
-                 var ek, Ck, Xk, Sk;
-                 for (TV(kk[SV[0]] = SV[2], kk[SV[2]] = kk[SV[3]].length, kk[-SV[32]] = Array()), kk[SV[20]] = Array(Math.ceil(kk[SV[1]].length / SV[2])), ek = SV[1]; ek < kk[SV[20]].length; ek++) kk[SV[20]][ek] = kk[SV[1]].charCodeAt(ek * SV[2]) << SV[18] | kk[SV[1]].charCodeAt(e … [truncated]
-                 for (; kk[SV[20]].length > SV[1];) {
-                   for (TV(Sk = Array(), Xk = SV[1]), ek = SV[1]; ek < kk[SV[20]].length; ek++) TV(Xk = (Xk << SV[19]) + kk[SV[20]][ek], Ck = Math.floor(Xk / kk[SV[2]]), Xk -= Ck * kk[SV[2]]), (Sk.length > SV[1] || Ck > SV[1]) && (Sk[Sk.length] = Ck);
-                   TV(kk[-SV[32]][kk[-SV[32]].length] = Xk, kk[SV[20]] = Sk)
+                   hh[uR[2]] = ""
```

#### 598. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6374-L6376` → after: `L6387-L6389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6387-L6389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6387-L6389) · [Before (L6374-L6376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6374-L6376)

```diff
-                 for (kk[SV[33]] = "", ek = kk[-SV[32]].length - SV[3]; ek >= SV[1]; ek--) kk[SV[33]] += kk[SV[3]].charAt(kk[-SV[32]][ek]);
-                 for (kk[-SV[34]] = Math.ceil(kk[SV[1]].length * SV[18] / (Math.log(kk[SV[3]].length) / Math.log(SV[2]))), ek = kk[SV[33]].length; ek < kk[-SV[34]]; ek++) kk[SV[33]] = kk[SV[3]][SV[1]] + kk[SV[33]];
-                 return kk[SV[33]]
+                 for (Bn(bh[uR[5]] = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", bh[uR[4]] = "", bh[-uR[81]] = bh[uR[1]].length), bh[uR[17]] = uR[1]; bh[uR[17]] < bh[-uR[81]]; bh[uR[17]] += uR[6])
+                   for (bh[-uR[6]] = bh[uR[1]].charCodeAt(bh[uR[17]]) << uR[9] | (bh[uR[17]] + uR[2] < bh[-uR[81]] ? bh[uR[1]].charCodeAt(bh[uR[17]] + uR[2]) << uR[8] : uR[1]) | (bh[uR[17]] + uR[4] < bh[-uR[81]] ? bh[uR[1]].charCodeAt(bh[uR[17]] + uR[4]) : uR[1]), bh[uR[82]] = uR[ … [truncated]
+                 return bh[uR[4]]
```

#### 599. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6381-L6382` → after: `L6394-L6395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6394-L6395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6394-L6395) · [Before (L6381-L6382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6381-L6382)

```diff
-                 for (TV(kk[SV[0]] = SV[3], kk[-SV[37]] = "", kk[-SV[35]] = -SV[3]); ++kk[-SV[35]] < kk[SV[1]].length;) TV(ek = kk[SV[1]].charCodeAt(kk[-SV[35]]), Ck = kk[-SV[35]] + SV[3] < kk[SV[1]].length ? kk[SV[1]].charCodeAt(kk[-SV[35]] + SV[3]) : SV[1]), SV[61] <= ek && ek < … [truncated]
-                 return kk[-SV[37]]
+                 for (Bn(hh[uR[0]] = uR[2], hh[-uR[92]] = "", hh[uR[14]] = -uR[2]); ++hh[uR[14]] < hh[uR[1]].length;) Bn(bh = hh[uR[1]].charCodeAt(hh[uR[14]]), Bh = hh[uR[14]] + uR[2] < hh[uR[1]].length ? hh[uR[1]].charCodeAt(hh[uR[14]] + uR[2]) : uR[1]), uR[86] <= bh && bh <= uR[ … [truncated]
+                 return hh[-uR[92]]
```

#### 600. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6385-L6388` → after: `L6398-L6402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6398-L6402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6398-L6402) · [Before (L6385-L6388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6385-L6388)

```diff
-               function dk(...kk) {
-                 for (TV(kk[SV[0]] = SV[3], kk[SV[17]] = Array(kk[SV[1]].length >> SV[2])), kk[SV[2]] = SV[1]; kk[SV[2]] < kk[SV[17]].length; kk[SV[2]]++) kk[SV[17]][kk[SV[2]]] = SV[1];
-                 for (kk[SV[2]] = SV[1]; kk[SV[2]] < kk[SV[1]].length * SV[18]; kk[SV[2]] += SV[18]) kk[SV[17]][kk[SV[2]] >> SV[8]] |= (kk[SV[1]].charCodeAt(kk[SV[2]] / SV[18]) & SV[42]) << SV[46] - kk[SV[2]] % SV[45];
-                 return kk[SV[17]]
+               function Zh(hh) {
+                 var bh, Bh = Array(hh.length >> uR[4]);
+                 for (bh = uR[1]; bh < Bh.length; bh++) Bh[bh] = uR[1];
+                 for (bh = uR[1]; bh < hh.length * uR[8]; bh += uR[8]) Bh[bh >> uR[24]] |= (hh.charCodeAt(bh / uR[8]) & uR[34]) << uR[36] - bh % uR[35];
+                 return Bh
```

#### 601. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6392-L6393` → after: `L6406-L6407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6406-L6407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6406-L6407) · [Before (L6392-L6393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6392-L6393)

```diff
-                 for (TV(kk[SV[0]] = SV[3], kk[SV[17]] = ""), kk[SV[43]] = SV[1]; kk[SV[43]] < kk[SV[1]].length * SV[45]; kk[SV[43]] += SV[18]) kk[SV[17]] += String.fromCharCode(kk[SV[1]][kk[SV[43]] >> SV[8]] >>> SV[46] - kk[SV[43]] % SV[45] & SV[42]);
-                 return kk[SV[17]]
+                 for (Bn(hh[uR[0]] = uR[2], hh[uR[5]] = ""), hh[uR[14]] = uR[1]; hh[uR[14]] < hh[uR[1]].length * uR[35]; hh[uR[14]] += uR[8]) hh[uR[5]] += String.fromCharCode(hh[uR[1]][hh[uR[14]] >> uR[24]] >>> uR[36] - hh[uR[14]] % uR[35] & uR[34]);
+                 return hh[uR[5]]
```

#### 602. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6397` → after: `L6411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6411) · [Before (L6397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6397)

```diff
-                 return kk[SV[0]] = SV[2], kk[SV[1]] >>> kk[SV[3]] | kk[SV[1]] << SV[45] - kk[SV[3]]
+                 return hh[uR[0]] = uR[4], hh[uR[1]] >>> hh[uR[2]] | hh[uR[1]] << uR[35] - hh[uR[2]]
```

#### 603. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6401` → after: `L6415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6415) · [Before (L6401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6401)

```diff
-                 return kk[SV[0]] = SV[2], kk[SV[1]] >>> kk[SV[3]]
+                 return hh[uR[0]] = uR[4], hh[uR[1]] >>> hh[uR[2]]
```

#### 604. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6405` → after: `L6419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6419) · [Before (L6405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6405)

```diff
-                 return kk[SV[0]] = SV[5], kk[SV[1]] & kk[SV[3]] ^ ~kk[SV[1]] & kk[SV[2]]
+                 return hh[uR[0]] = uR[6], hh[uR[1]] & hh[uR[2]] ^ ~hh[uR[1]] & hh[uR[4]]
```

#### 605. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6409` → after: `L6423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6423) · [Before (L6409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6409)

```diff
-                 return kk[SV[0]] = SV[5], kk[SV[1]] & kk[SV[3]] ^ kk[SV[1]] & kk[SV[2]] ^ kk[SV[3]] & kk[SV[2]]
+                 return hh[uR[0]] = uR[6], hh[uR[1]] & hh[uR[2]] ^ hh[uR[1]] & hh[uR[4]] ^ hh[uR[2]] & hh[uR[4]]
```

#### 606. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6413` → after: `L6427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6427) · [Before (L6413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6413)

```diff
-                 return kk[SV[0]] = SV[3], Kk(kk[SV[1]], SV[2]) ^ Kk(kk[SV[1]], SV[152]) ^ Kk(kk[SV[1]], 22)
+                 return hh[uR[0]] = uR[2], nh(hh[uR[1]], uR[4]) ^ nh(hh[uR[1]], uR[99]) ^ nh(hh[uR[1]], uR[100])
```

#### 607. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6417` → after: `L6431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6431) · [Before (L6417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6417)

```diff
-                 return kk[SV[0]] = SV[3], Kk(kk[SV[1]], SV[31]) ^ Kk(kk[SV[1]], SV[73]) ^ Kk(kk[SV[1]], 25)
+                 return hh[uR[0]] = uR[2], nh(hh[uR[1]], uR[21]) ^ nh(hh[uR[1]], uR[101]) ^ nh(hh[uR[1]], uR[45])
```

#### 608. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6421` → after: `L6435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6435) · [Before (L6421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6421)

```diff
-                 return kk[SV[0]] = SV[3], Kk(kk[SV[1]], SV[47]) ^ Kk(kk[SV[1]], SV[48]) ^ Qk(kk[SV[1]], SV[5])
+                 return hh[uR[0]] = uR[2], nh(hh[uR[1]], uR[37]) ^ nh(hh[uR[1]], uR[38]) ^ oh(hh[uR[1]], uR[6])
```

#### 609. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6424-L6425` → after: `L6438-L6439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6438-L6439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6438-L6439) · [Before (L6424-L6425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6424-L6425)

```diff
-               function yk(...kk) {
-                 return kk[SV[0]] = SV[3], Kk(kk[SV[1]], 17) ^ Kk(kk[SV[1]], SV[44]) ^ Qk(kk[SV[1]], SV[49])
+               function Xh(hh) {
+                 return nh(hh, uR[102]) ^ nh(hh, uR[40]) ^ oh(hh, uR[39])
```

#### 610. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6430-L6432` → after: `L6444-L6446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6444-L6446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6444-L6446) · [Before (L6430-L6432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6430-L6432)

```diff
-                 for (TV(ek[SV[0]] = SV[2], ek[SV[2]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), ek[SV[43]] = new Array(SV[50])), TV(ek[SV[1]][ek[SV[3]] >> SV[8]] |= SV[39] << SV[46] - ek[SV[3]] % SV[45], ek[SV[1] … [truncated]
-                   for (TV(Ck = ek[SV[2]][SV[1]], Xk = ek[SV[2]][SV[3]], Sk = ek[SV[2]][SV[2]], Tk = ek[SV[2]][SV[5]], wk = ek[SV[2]][SV[6]], ik = ek[SV[2]][SV[8]], Gk = ek[SV[2]][SV[31]], Vk = ek[SV[2]][SV[47]]), dk = SV[1]; dk < SV[50]; dk++) TV(dk < SV[19] ? ek[SV[43]][dk] = ek … [truncated]
-                   TV(ek[SV[2]][SV[1]] = Rk(Ck, ek[SV[2]][SV[1]]), ek[SV[2]][SV[3]] = Rk(Xk, ek[SV[2]][SV[3]]), ek[SV[2]][SV[2]] = Rk(Sk, ek[SV[2]][SV[2]]), ek[SV[2]][SV[5]] = Rk(Tk, ek[SV[2]][SV[5]]), ek[SV[2]][SV[6]] = Rk(wk, ek[SV[2]][SV[6]]), ek[SV[2]][SV[8]] = Rk(ik, ek[SV[2] … [truncated]
+                 for (Bn(bh[uR[0]] = uR[4], bh[uR[4]] = new Array(uR[173], -uR[174], uR[175], -uR[176], uR[177], -uR[178], uR[179], uR[180]), bh[uR[182]] = new Array(uR[10])), Bn(bh[uR[1]][bh[uR[2]] >> uR[24]] |= uR[31] << uR[36] - bh[uR[2]] % uR[35], bh[uR[1]][(bh[uR[2]] + uR[10] … [truncated]
+                   for (Bn(Bh = bh[uR[4]][uR[1]], xh = bh[uR[4]][uR[2]], Vh = bh[uR[4]][uR[4]], kh = bh[uR[4]][uR[6]], Oh = bh[uR[4]][uR[22]], vh = bh[uR[4]][uR[24]], Zh = bh[uR[4]][uR[21]], Rh = bh[uR[4]][uR[37]]), oh = uR[1]; oh < uR[10]; oh++) Bn(bh[uR[182]][oh] = oh < uR[9] ?  … [truncated]
+                   Bn(bh[uR[4]][uR[1]] = mh(Bh, bh[uR[4]][uR[1]]), bh[uR[4]][uR[2]] = mh(xh, bh[uR[4]][uR[2]]), bh[uR[4]][uR[4]] = mh(Vh, bh[uR[4]][uR[4]]), bh[uR[4]][uR[6]] = mh(kh, bh[uR[4]][uR[6]]), bh[uR[4]][uR[22]] = mh(Oh, bh[uR[4]][uR[22]]), bh[uR[4]][uR[24]] = mh(vh, bh[uR … [truncated]
```

#### 611. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6434` → after: `L6448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6448) · [Before (L6434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6434)

```diff
-                 return ek[SV[2]]
+                 return bh[uR[4]]
```

#### 612. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6438` → after: `L6452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6452) · [Before (L6438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6438)

```diff
-                 return TV(kk[SV[0]] = SV[2], kk[SV[2]] = (kk[SV[1]] & SV[51]) + (kk[SV[3]] & SV[51]), kk[SV[52]] = (kk[SV[1]] >> SV[19]) + (kk[SV[3]] >> SV[19]) + (kk[SV[2]] >> SV[19])), kk[SV[52]] << SV[19] | kk[SV[2]] & SV[51]
+                 return Bn(hh[uR[0]] = uR[4], hh[uR[4]] = (hh[uR[1]] & uR[41]) + (hh[uR[2]] & uR[41]), hh[uR[6]] = (hh[uR[1]] >> uR[9]) + (hh[uR[2]] >> uR[9]) + (hh[uR[4]] >> uR[9])), hh[uR[6]] << uR[9] | hh[uR[4]] & uR[41]
```

#### 613. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6440-L6441` → after: `L6454-L6459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6454-L6459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6454-L6459) · [Before (L6440-L6441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6440-L6441)

```diff
-               return TV(kk[SV[0]] = SV[1], kk[SV[17]] = SV[1], kk[SV[27]] = ""), kk[SV[20]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -168007 … [truncated]
-                 hex: ek,
+               return Bn(hh[uR[0]] = uR[1], hh[uR[5]] = uR[1], hh[uR[2]] = ""), hh[-uR[183]] = new Array(uR[109], uR[110], -uR[111], -uR[112], uR[113], uR[114], -uR[115], -uR[116], -uR[117], uR[118], uR[119], uR[120], uR[121], -uR[122], -uR[123], -uR[124], -uR[125], -uR[126], uR[1 … [truncated]
+                 hex: function(...hh) {
+                   return hh[uR[0]] = uR[2], kh(function(...hh) {
+                     return hh[uR[0]] = uR[2], Rh(Kh(Zh(hh[uR[1]]), hh[uR[1]].length * uR[8]))
+                   }(vh(hh[uR[1]])))
+                 },
```

#### 614. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6444` → after: `L6462-L6464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6462-L6464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6462-L6464) · [Before (L6444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6444)

```diff
-                 hex_hmac: Ck,
+                 hex_hmac: function(...hh) {
+                   return hh[uR[0]] = uR[4], kh(Vh(vh(hh[uR[1]]), vh(hh[uR[2]])))
+                 },
```

#### 615. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6501-L6533` → after: `L6470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6470) · [Before (L6501-L6533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6501-L6533)

```diff
-           return SV[13]
-         },
-         Kk = function(kk) {
-           "C09n41" in oV && function(...kk) {
-             var ek;
-             TV(kk[SV[0]] = SV[1], ek = function(...kk) {
-               TV(kk[SV[0]] = SV[3], this.capacity = kk[SV[1]], this.length = SV[1], this.map = {}, this.head = SV[13], this.tail = SV[13])
-             }, ek.prototype.get = function(...kk) {
-               var ek;
-               return TV(kk[SV[0]] = SV[3], ek = this.map[kk[SV[1]]]), ek ? (this.remove(ek), this.insert(ek.key, ek.val), ek.val) : -SV[3]
-             }, ek.prototype.put = function(...kk) {
-               TV(kk[SV[0]] = SV[2], this.map[kk[SV[1]]] ? (this.remove(this.map[kk[SV[1]]]), this.insert(kk[SV[1]], kk[SV[3]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(kk[SV[1]], kk[SV[3]])) : (this.insert(kk[SV[1]], kk[SV[3]]), this.length++))
-             }, ek.prototype.remove = function(...kk) {
-               TV(kk[SV[0]] = SV[3], kk[SV[17]] = kk[SV[1]].prev, kk[SV[2]] = kk[SV[1]].next), kk[SV[2]] && (kk[SV[2]].prev = kk[SV[17]]), kk[SV[17]] && (kk[SV[17]].next = kk[SV[2]]), this.head === kk[SV[1]] && (this.head = kk[SV[2]]), this.tail === kk[SV[1]] && (this.tail = kk[SV … [truncated]
-             }, ek.prototype.insert = function(...kk) {
-               TV(kk[SV[0]] = SV[2], kk[SV[60]] = new List(kk[SV[1]], kk[SV[3]]), this.tail ? (this.tail.next = kk[SV[60]], kk[SV[60]].prev = this.tail, this.tail = kk[SV[60]]) : (this.tail = kk[SV[60]], this.head = kk[SV[60]]), this.map[kk[SV[1]]] = kk[SV[60]])
- ... (17 more removed lines; see GitHub link above)
+           return "iFzkK6P" in bn && xh(), uR[187]
```

#### 616. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6536` → after: `L6473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6473) · [Before (L6536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6536)

```diff
-       let Uk = SV[9];
+       let lh = uR[68];
```

#### 617. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6538-L6592` → after: `L6475-L6481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6475-L6481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6475-L6481) · [Before (L6538-L6592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6538-L6592)

```diff
-           kk[SV[0]] = SV[1], "IPduPR" in oV && function() {
-             ! function(...kk) {
-               function ek(...kk) {
-                 for (TV(kk[SV[0]] = SV[3], kk[SV[17]] = [], kk[SV[2]] = SV[1], kk[SV[20]] = kk[SV[1]].length, kk[SV[6]] = SV[7], kk[SV[30]] = SV[7]); kk[SV[2]] < kk[SV[20]];) TV(kk[SV[6]] = kk[SV[1]].charCodeAt(kk[SV[2]]++), kk[SV[6]] >= SV[61] && kk[SV[6]] <= SV[62] && kk[SV[2]] … [truncated]
-                 return kk[SV[17]]
-               }
- 
-               function Ck(...ek) {
-                 for (TV(ek[SV[0]] = SV[3], ek[SV[17]] = ek[SV[1]].length, ek[SV[2]] = -SV[3], ek[SV[20]] = SV[7], ek[-SV[65]] = ""); ++ek[SV[2]] < ek[SV[17]];) ek[SV[20]] = ek[SV[1]][ek[SV[2]]], ek[SV[20]] > SV[51] && TV(ek[SV[20]] -= SV[64], ek[-SV[65]] += kk[-SV[66]](ek[SV[20]] … [truncated]
-                 return ek[-SV[65]]
-               }
- 
-               function Xk(...kk) {
-                 if (kk[SV[0]] = SV[3], kk[SV[1]] >= SV[61] && kk[SV[1]] <= SV[67]) throw Error("Lone surrogate U+" + kk[SV[1]].toString(SV[19]).toUpperCase() + " is not a scalar valu" + SV[30])
-               }
- 
- ... (39 more removed lines; see GitHub link above)
+           hh[uR[0]] = uR[1], "TCiKYM" in bn && function(...hh) {
+             Bn(hh[uR[0]] = uR[1], hh[-uR[186]] = function(...bh) {
+               return Bn(bh[uR[0]] = uR[4], bh[uR[5]] = [], bh[uR[6]] = bh[uR[1]].length, bh[uR[1]].sort(((hh, bh) => hh - bh)), hh[-uR[184]](bh[uR[5]], [], uR[1], bh[uR[6]], bh[uR[1]], bh[uR[2]])), bh[uR[5]]
+             }, hh[-uR[184]] = function(...bh) {
+               if (Bn(bh[uR[0]] = uR[21], bh[uR[185]] = uR[3]), !(bh[uR[24]] < uR[1])) {
+                 if (bh[uR[24]] === uR[1]) return bh[uR[1]].push(bh[uR[2]]);
+                 for (bh[uR[14]] = bh[uR[4]]; bh[uR[14]] < bh[uR[6]] && !(bh[uR[22]][bh[uR[14]]] > bh[uR[24]]); bh[uR[14]]++) bh[uR[14]] > bh[uR[4]] && bh[uR[22]][bh[uR[14]]] === bh[uR[22]][bh[uR[14]] - uR[2]] || Bn(bh[uR[185]] = Array.from(bh[uR[2]]), bh[uR[185]].push(bh[uR[22]][ … [truncated]
```

#### 618. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6594-L6596` → after: `L6483-L6484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6483-L6484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6483-L6484) · [Before (L6594-L6596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6594-L6596)

```diff
-               TV(kk[SV[0]] = SV[3], kk[-SV[66]] = String.fromCharCode), TV(kk[-SV[73]] = SV[7], kk[-SV[75]] = SV[7], kk[SV[34]] = SV[7]), TV(kk[SV[1]].version = "3.0.0", kk[SV[1]].encode = wk, kk[SV[1]].decode = Vk)
-             }("undefined" === typeof exports ? this.utf8 = {} : exports)
-           }(), !Uk && (SV[1], RT.x)() && (Uk = SV[11])
+             }, console.log(hh[-uR[186]]))
+           }(), !lh && (0, lO[uR[210]])() && (lh = uR[187])
```

#### 619. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6598-L6616` → after: `L6486-L6492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6486-L6492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6486-L6492) · [Before (L6598-L6616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6598-L6616)

```diff
-         lk = (...kk) => {
-           kk[SV[0]] = SV[3], "tsQ9hkn" in oV && function(...kk) {
-             function ek(...kk) {
-               return kk[SV[0]] = SV[3], kk[SV[1]][SV[3]] * SV[81] + (kk[SV[1]][SV[1]] < SV[1] ? SV[80] | kk[SV[1]][SV[1]] : kk[SV[1]][SV[1]])
-             }
- 
-             function Ck(...kk) {
-               switch (kk[SV[0]] = SV[3], ((kk[SV[1]] & SV[80]) !== SV[1]) * SV[3] + (kk[SV[1]] < SV[1]) * SV[2]) {
-                 case SV[1]:
-                   return [kk[SV[1]] % SV[80], Math.trunc(kk[SV[1]] / SV[81])];
-                 case SV[3]:
-                   return [kk[SV[1]] % SV[80] - SV[80], Math.trunc(kk[SV[1]] / SV[81]) + SV[3]];
-                 case SV[2]:
-                   return [((kk[SV[1]] + SV[80]) % SV[80] + SV[80]) % SV[80], Math.round(kk[SV[1]] / SV[81])];
-                 case SV[5]:
-                   return [kk[SV[1]] % SV[80], Math.trunc(kk[SV[1]] / SV[81])]
- ... (3 more removed lines; see GitHub link above)
+         ih = hh => {
+           "oy44yc" in bn && function(...hh) {
+             Bn(hh[uR[0]] = uR[1], hh[uR[39]] = function(...hh) {
+               for (Bn(hh[uR[0]] = uR[2], hh[uR[19]] = hh[uR[1]].length, hh[-uR[188]] = [], hh[uR[6]] = uR[1]), hh[uR[22]] = uR[1]; hh[uR[22]] < hh[uR[19]]; hh[uR[22]]++) hh[-uR[188]].push(hh[uR[22]] !== uR[1] && hh[uR[1]][hh[uR[22]]] > hh[uR[1]][hh[uR[22]] - uR[2]] ? hh[-uR[188]] … [truncated]
+               for (hh[uR[24]] = hh[uR[19]] - uR[2]; hh[uR[24]] >= uR[1]; hh[uR[24]]--) hh[uR[24]] !== hh[uR[19]] - uR[2] && hh[uR[1]][hh[uR[24]]] > hh[uR[1]][hh[uR[24]] + uR[2]] && (hh[-uR[188]][hh[uR[24]]] = Math.max(hh[-uR[188]][hh[uR[24]]], hh[-uR[188]][hh[uR[24]] + uR[2]] + u … [truncated]
+               return hh[uR[6]]
+             }, console.log(hh[uR[39]]))
```

#### 620. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6619` → after: `L6495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6495) · [Before (L6619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6619)

```diff
-             return kk[SV[1]]()
+             return hh()
```

#### 621. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6622-L6633` → after: `L6498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6498) · [Before (L6622-L6633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6622-L6633)

```diff
-               TV(kk[SV[0]] = SV[1], kk[SV[20]] = function(...ek) {
-                 return ek[SV[0]] = SV[2], kk[SV[10]]({}, ek[SV[1]], ek[SV[3]])
-               }, kk[SV[10]] = function(...ek) {
-                 if (TV(ek[SV[0]] = SV[5], ek[SV[5]] = {}), ek[SV[1]][ek[SV[3]] + ek[SV[2]]] !== SV[7]) return ek[SV[1]][ek[SV[3]] + ek[SV[2]]];
-                 if (ek[SV[3]] === ek[SV[2]]) return SV[11];
-                 for (ek[SV[86]] = SV[1]; ek[SV[86]] < ek[SV[3]].length; ek[SV[86]]++) ek[SV[5]][ek[SV[3]][ek[SV[86]]]] === SV[7] && (ek[SV[5]][ek[SV[3]][ek[SV[86]]]] = SV[1]), ek[SV[5]][ek[SV[2]][ek[SV[86]]]] === SV[7] && (ek[SV[5]][ek[SV[2]][ek[SV[86]]]] = SV[1]), TV(ek[SV[5]][e … [truncated]
-                 for (ek[SV[8]] in ek[SV[5]])
-                   if (ek[SV[5]][ek[SV[8]]] !== SV[1]) return ek[SV[1]][ek[SV[3]] + ek[SV[2]]] = SV[9], SV[9];
-                 for (ek[SV[10]] = SV[3]; ek[SV[10]] < ek[SV[3]].length; ek[SV[10]]++)
-                   if (kk[SV[10]](ek[SV[1]], ek[SV[3]].substr(SV[1], ek[SV[10]]), ek[SV[2]].substr(SV[1], ek[SV[10]])) && kk[SV[10]](ek[SV[1]], ek[SV[3]].substr(ek[SV[10]]), ek[SV[2]].substr(ek[SV[10]])) || kk[SV[10]](ek[SV[1]], ek[SV[3]].substr(SV[1], ek[SV[10]]), ek[SV[2]].subst … [truncated]
-                 return ek[SV[1]][ek[SV[3]] + ek[SV[2]]] = SV[9], SV[9]
-               }, console.log(kk[SV[20]]))
+               hh[uR[0]] = uR[1]
```

#### 622. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6635` → after: `L6500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6500) · [Before (L6635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6635)

```diff
-             return "QIa1ii" + SV[101] in oV && ek(), SV[7]
+             return "hwn0yk" in bn && bh(), uR[16]
```
