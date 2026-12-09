# Changed — Bundle Modifications Report (Part 051 / 127)

- **Updated at**: `2026-12-10T00:58 JST`
- **Part**: `51 / 127` (**320** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 050](part-050.md) · [Part 052 →](part-052.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/165.js` (pj3onf.6e808522 → 8wx45.6e265ffb · continued)

- **File**: `bundles/bloxd.io/chunks/js/165.js` (77 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c)

#### 28. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L212-L222` → after: `L4356-L4384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR4356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L4356-L4384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/165.js#L4356-L4384) · [Before (L212-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/165.js#L212-L222)

```diff
-       const ve = ee => {
-         pe.fail(ee), void 0 !== ce && Ue(ce)
-       };
-       let Se = !1;
-       je.addEventListener("abort", (() => {
-         Se && pe.markWorkerFailed(), ve(new Error(`${ee} stalled`))
-       }), {
-         once: !0
-       }), (0, Me.r)(ie, (() => {}), ve);
-       try {
-         let Re;
+       async restoreLanded(tt, pt) {
+         const ht = () => this.landed !== tt.mine,
+           {
+             km: Lt
+           } = tt;
+         if (null !== Lt) return this.stopped() ? null : this.core.setTerrainTextures(Lt.names, Lt.textures, Lt.sizes);
+         let Rt = pt;
+         for (let At = 0;; At++) {
+           const pt = this.retryMs.at(At),
+             Lt = {
+               allOrNothingExcept: void 0 === pt ? void 0 : tt.failed
+             },
+             bt = await this.loadAndHandOver(tt.sources, tt.load, Rt, ht, Lt);
+           if (!1 !== bt || void 0 === pt || this.stopped()) return bt;
+           if (Rt = ft, await new Promise((tt => {
+               setTimeout(tt, pt)
+ ... (13 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L224-L226` → after: `L4386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR4386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L4386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/165.js#L4386) · [Before (L224-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/165.js#L224-L226)

```diff
-           Re = await fetch(ee, {
-             signal: je
-           })
+           Ut = await tt(), et = await Ot(At, Ut, pt.decode)
```

#### 30. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L228` → after: `L4388-L4392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR4388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L4388-L4392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/165.js#L4388-L4392) · [Before (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/165.js#L228)

```diff
-           throw new Error(`Fetching ${ee} failed: ${(0,Ye.g)(Le)}`)
+           return Lt() ? null : (ht({
+             name: null,
+             url: null,
+             error: Kt
+           }), !1)
```

#### 31. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L230-L238` → after: `L4394-L4399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR4394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L4394-L4399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/165.js#L4394-L4399) · [Before (L230-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/165.js#L230-L238)

```diff
-         const {
-           ok: ne,
-           status: oe,
-           body: Ke
-         } = function(ee, Qe) {
-           try {
-             const {
-               ok: ee,
-               status: je
+         if (Lt() || this.stopped()) return null;
+         for (const Gt of et.failures) ht(Gt);
+         const kt = Rt.allOrNothingExcept;
+         if (void 0 !== kt && et.failures.some((tt => {
+             let {
+               name: pt
```

#### 32. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L240-L243` → after: `L4401-L4421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR4401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L4401-L4421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/165.js#L4401-L4421) · [Before (L240-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/165.js#L240-L243)

```diff
-             return {
-               ok: ee,
-               status: je,
-               body: Fe(re._, Qe, [])
+             return null === pt || !kt.has(pt)
+           })) || !0 === pt.wholeAtlas && et.failures.some((tt => {
+             let {
+               name: pt
+             } = tt;
+             return null === pt || null !== Gt(pt)
+           }))) return !1;
+         const {
+           handOver: mt
+         } = et, Tt = function(tt) {
+           return tt.textures.reduce(((tt, pt) => tt + pt.byteLength), 0)
+         }(mt) < this.keepBelow, rt = this.core.setTerrainTextures(mt.names, mt.textures, mt.sizes, Tt ? void 0 : () => {
+           !async function(tt, pt) {
+             await pt;
+             for (const {
+                 buffer: Lt
+ ... (5 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L245-L264` → after: `L4423-L4433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR4423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L4423-L4433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/165.js#L4423-L4433) · [Before (L245-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/165.js#L245-L264)

```diff
-           } catch {
-             throw new Error(`${ee} came in a response a page script made`)
-           }
-         }(ee, Re);
-         if (!ne) throw new Error(`Fetching ${ee} failed: HTTP ${oe}`);
-         le();
-         const ie = Fe(re.K, Ke, []);
-         ce = ie;
-         const Ae = () => {
-           Ue(ie)
-         };
-         for ((0, Me.r)(pe.decoded, Ae, Ae);;) {
-           let Qe;
-           try {
-             Qe = await Fe(re.Y, ie, [])
-           } catch (Le) {
- ... (4 more removed lines; see GitHub link above)
+           }(mt.textures, Ut.heldUntil)
+         });
+         if (rt) {
+           var ft;
+           const tt = new Set(et.failures.flatMap((tt => {
+             let {
+               name: pt
+             } = tt;
+             return null === pt ? [] : [pt]
+           })));
+           null === (ft = Rt.onTaken) || void 0 === ft || ft.call(Rt, Tt ? mt : null, tt)
```

#### 34. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L266-L268` → after: `L4435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR4435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L4435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/165.js#L4435) · [Before (L266-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/165.js#L266-L268)

```diff
-         if (Se = !0, pe.end(), await pe.decoded, ae(), Pe !== Qe) throw new Error(`${ee} ended before its module did`)
-       } catch (Le) {
-         throw Ne(Le), ve(Le), Le
+         return rt
```

#### 35. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L281-L284` → after: `L4451-L4452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR4451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L4451-L4452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/165.js#L4451-L4452) · [Before (L281-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/165.js#L281-L284)

```diff
-     function Ue(ee) {
-       try {
-         (0, re.V)(ee.cancel())
-       } catch {}
+     function Gt() {
+       return !1
```

#### 36. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L290-L358` → after: `L4455-L4461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR4455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L4455-L4461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/165.js#L4455-L4461) · [Before (L290-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/165.js#L290-L358)

```diff
-     function Ce(ee) {
-       return We ??= function() {
-         const ee = new Map,
-           Qe = "bloxd_wasm_webgpu:5780975,bloxd_wasm_webgl:6214802,bloxd_wasm_webgl1:5192101,bloxd_wasm_workers:222048,bloxd_wasm_models:479641,bloxd_wasm_client:3843072";
-         for (const je of Qe?.split(",") ?? []) {
-           const [Qe = "", le] = je.split(":"), Me = Number(le);
-           Number.isInteger(Me) && Me > 0 && ee.set(Qe, Me)
-         }
-         return ee
-       }(), We.get(ee)
-     }
-     async function ye(ee, Qe) {
-       let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-       const le = Ce(ee.name);
-       if (void 0 === le) return Ie(await He(ee, Qe, je), "cold-wasm");
-       const ae = Le ? new Se : null;
- ... (53 more removed lines; see GitHub link above)
+     function et() {
+       if (bt.g) return;
+       const tt = (0, Rt.pageOperatingSystem)();
+       if ("android" !== tt && "windows" !== tt) return;
+       if ("windows" === tt) {
+         if ((0, bt.e)("webgl_default")) return;
+         return tt => "qualcomm" === (0, Rt.normaliseGpuVendor)((0, At.b)(tt).vendor)
```

#### 37. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L360` → after: `L4463-L4464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR4463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L4463-L4464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/165.js#L4463-L4464) · [Before (L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/165.js#L360)

```diff
-       return null !== Re ? ((0, oe.j)(ee), Ie(Re, "cold-worker")) : Ie(await He(ee, Qe, je), "cold-wasm")
+       const pt = (0, Lt.o)();
+       return null !== pt && Ut.has(pt) ? (0, bt.e)("bifrost_webgl2") ? void 0 : tt => (0, Lt.l)((0, At.b)(tt).vendor, pt) : (0, bt.e)("webgl_default") ? void 0 : Gt
```

#### 38. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L364-L368` → after: `L4468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR4468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L4468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/165.js#L4468) · [Before (L364-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/165.js#L364-L368)

```diff
-       return {
-         __proto__: null,
-         module: ee,
-         path: Qe
-       }
+       return "override" === tt ? () => !0 : "setting" === tt ? mt : pt()
```

#### 39. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L371-L378` → after: `L4471-L4476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR4471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L4471-L4476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/165.js#L4471-L4476) · [Before (L371-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/165.js#L371-L378)

```diff
-     function He(ee, Qe, je) {
-       return void 0 === Ce(ee.name) ? (0, re.F)(ee.url(), Qe, je) : (0, re.F)(ee.url(), Qe, {
-         ...je,
-         hideThen: !0,
-         onDownloaded: () => {
-           (0, Ke.h)(ee.url()), je.onDownloaded?.()
-         }
-       })
+     function mt(tt) {
+       const {
+         vendor: pt,
+         architecture: ht
+       } = (0, At.b)(tt);
+       return "powervr_rogue" !== (0, Lt.g)(pt, ht) || "powervr_b_d" === (0, Lt.o)()
```

#### 40. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L380-L383` → after: `L4478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR4478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L4478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/165.js#L4478) · [Before (L380-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/165.js#L380-L383)

```diff
-     async function se(ee, Qe, je, le) {
-       if (!Le || !ve()) return null;
-       const Me = ee.url(),
-         ae = `${Me.href}${qe}`;
+     async function Tt(tt) {
```

#### 41. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L385` → after: `L4480-L4487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR4480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L4480-L4487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/165.js#L4480-L4487) · [Before (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/165.js#L385)

```diff
-         return await (0, re.cb)(ae, ((ee, Me, Re) => Te(ae, Qe, ee, Me, Re, je, le)))
+         const pt = kt(tt ? "setting" : "default", et),
+           ht = navigator.gpu;
+         if (void 0 === pt || pt === Gt || void 0 === ht) return !1;
+         const Lt = await (0, At.l)(ht, {
+           seed: !1,
+           compatibility: pt
+         });
+         return "string" !== typeof Lt && Lt.compatibility && !(0, At.e)(Lt.adapter)
```

#### 42. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L387` → after: `L4489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR4489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L4489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/165.js#L4489) · [Before (L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/165.js#L387)

```diff
-         return console.warn(`${(0,Ye.g)(Re)}: loading ${Me.href} instead`), null
+         return console.error("WebGPU compatibility-mode adapter request failed.", pt), !1
```

#### 43. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L390-L394` → after: `L4492-L4500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR4492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L4492-L4500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/165.js#L4492-L4500) · [Before (L390-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/165.js#L390-L394)

```diff
-     let be = null,
-       de = !1;
-     const ke = new Map,
-       Oe = new Map;
-     let Xe = null;
+   },
+   40036: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => Gt,
+       e: () => et
+     });
+     var Lt = ht(97),
+       Rt = ht(6247);
+     const At = "webgpuPipeline";
```

#### 44. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L397-L399` → after: `L4503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR4503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L4503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/165.js#L4503) · [Before (L397-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/165.js#L397-L399)

```diff
-       const Qe = Qe => ee.filter((ee => ke.get(ee)?.state === Qe)).length,
-         je = Qe("compiled");
-       return je > 0 && je === ee.length ? "compiled" : je + Qe("compiling") > 0 ? "compiling" : "none"
+       return tt.split(".").slice(0, 2).join("_").replace(/[^0-9_]/g, "")
```

#### 45. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L403-L413` → after: `L4508-L4514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR4508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L4508-L4514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/165.js#L4508-L4514) · [Before (L403-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/165.js#L403-L413)

```diff
-       return Xe ?? xe([...ke.keys()])
-     }
- 
-     function Ve(ee, Qe, je) {
-       return null === be ? be = De(ee, Qe, je?.memoryMaximumBytes) : ee !== be.build ? console.warn(`Bloxd wasm: ${ee.name} was asked for after ${be.build.name} started loading, which this thread keeps`) : Qe.name !== be.workers.name && console.warn(`Bloxd wasm: ${Qe.name} was as … [truncated]
-     }
- 
-     function ue(ee) {
-       return null === be ? (0, Me.i)((ee => {
-         ee(!1)
-       })) : ((0, le.ab)() && (be = De(be.build, be.workers, ee ?? be.memoryMaximumBytes)), be.loaded)
+       if (null === Ut) try {
+         tt = (0, Lt.getBrowserName)(), pt = (0, Lt.getBrowserVersion)(), ht = (0, Lt.getOperatingSystem)(), Rt = (0, Lt.getOperatingSystemVersion)(), Ut = `${tt.toLowerCase().replace(/[^a-z0-9]/g,"")}_${void 0===pt?"unknown":bt(pt)}-${ht}${void 0===Rt?"":`_${bt(Rt)}`}`
+       } catch (At) {
+         console.warn("The user agent couldn't be read for its browser code", At), Ut = "unknown"
+       }
+       var tt, pt, ht, Rt;
+       return Ut
```

#### 46. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L416-L437` → after: `L4517-L4529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR4517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L4517-L4529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/165.js#L4517-L4529) · [Before (L416-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/165.js#L416-L437)

```diff
-     function Ze(ee, Qe) {
-       if (null !== be) return (0, Me.f)([]);
-       const je = ee.filter((ee => !ke.has(ee.name))).map((ee => {
-         const je = new AbortController,
-           le = () => {
-             ne.downloaded = !1, null !== be && je.abort()
-           },
-           ne = {
-             compiled: (0, ae.b)((() => He(ee, (0, Re.e)(ee.name, "ahead"), {
-               priority: Qe,
-               sj: je.signal,
-               onDownloaded: () => {
-                 ne.downloaded = !0
-               },
-               onRefetch: le,
-               retries: {
- ... (6 more removed lines; see GitHub link above)
+     function et() {
+       let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GPUDevice.prototype;
+       const pt = `WGPU-${Gt()}`,
+         Lt = (tt, Lt) => {
+           const {
+             reason: bt,
+             message: Ut
+           } = Lt, Gt = String(Ut);
+           if ((0, Rt.t)(bt, Gt)) return;
+           const et = {
+             pipeline: null !== tt && void 0 !== tt ? tt : "",
+             reason: String(bt),
+             browserMessage: Gt
```

#### 47. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L439-L443` → after: `L4531-L4545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR4531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L4531-L4545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/165.js#L4531-L4545) · [Before (L439-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/165.js#L439-L443)

```diff
-         return ke.set(ee.name, ne), (0, Me.i)((Qe => {
-           (0, Me.r)(ne.compiled, (() => {
-             ne.downloaded = !0, ne.state = "compiled", Qe()
-           }), (le => {
-             ne.state = "failed", je.signal.aborted || console.warn(`Bloxd wasm: ${ee.name}'s compile ahead of the load failed: the load compiles it afresh`, le), Qe()
+           Promise.resolve().then((() => ht(40017))).then((tt => {
+             let {
+               reportCrash: ht
+             } = tt;
+             ht({
+               kind: "coreError",
+               code: pt,
+               site: At,
+               fatal: !1,
+               message: `${et.pipeline} ${et.reason}: ${et.browserMessage}`,
+               details: et,
+               error: Lt
+             })
+           })).catch((tt => {
+             console.warn("A rejected WebGPU pipeline compile couldn't be reported", tt)
```

#### 48. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L446-L447` → after: `L4553-L4559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR4553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L4553-L4559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/165.js#L4553-L4559) · [Before (L446-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/165.js#L446-L447)

```diff
-       }));
-       return (0, Me.f)(je)
+       };
+       const Ut = tt.createComputePipelineAsync;
+       tt.createComputePipelineAsync = function(tt) {
+         return Ut.call(this, tt).catch((pt => {
+           throw Lt(tt.label, pt), pt
+         }))
+       }
```

#### 49. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L450-L472` → after: `L4570-L4580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR4570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L4570-L4580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/165.js#L4570-L4580) · [Before (L450-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/165.js#L450-L472)

```diff
-     function De(ee, Qe, je) {
-       Xe ??= xe(Qe.name === ee.name ? [ee.name] : [ee.name, Qe.name]);
-       const ae = (0, le.K)((async () => {
-         (0, ne.z)(), Oe.clear();
-         const je = QQ(ee),
-           le = Qe.name === ee.name ? je : QQ(Qe);
-         for (const {
-             cancel: ee
-           }
-           of ke.values()) ee.abort();
-         ke.clear(), await (0, Me.f)([je, le]);
-         const ae = await je,
-           Re = await le;
-         return (0, ne.z)(), {
-           module: ae,
-           workerModule: Re
- ... (7 more removed lines; see GitHub link above)
+     function At() {
+       let tt = null;
+       try {
+         return tt = document.createElement("canvas").getContext("webgl2"), null !== tt
+       } catch {
+         return !1
+       } finally {
+         try {
+           var pt, ht;
+           null === (pt = tt) || void 0 === pt || null === (ht = pt.getExtension("WEBGL_lose_context")) || void 0 === ht || ht.loseContext()
+         } catch {}
```

#### 50. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L476-L477` → after: `L4584-L4585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR4584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L4584-L4585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/165.js#L4584-L4585) · [Before (L476-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/165.js#L476-L477)

```diff
-     function eQ(ee) {
-       return Oe.get(ee)
+     function bt() {
+       "hidden" === document.visibilityState && (Rt = !1, document.removeEventListener("visibilitychange", bt))
```

#### 51. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L480-L514` → after: `L4588-L4589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR4588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L4588-L4589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/165.js#L4588-L4589) · [Before (L480-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/165.js#L480-L514)

```diff
-     function QQ(ee) {
-       let Qe = performance.now();
-       const je = ke.get(ee.name);
-       ke.delete(ee.name);
-       const le = !0 === je?.downloaded ? je : void 0;
-       return void 0 !== je && void 0 === le && je.cancel.abort(), (0, Me.i)(((je, Re) => {
-         const ne = (le, Me) => {
-             Oe.set(ee.name, {
-               path: Me,
-               ms: performance.now() - Qe
-             }), je(le)
-           },
-           Ye = () => {
-             (0, Me.r)(lQ(ee, "load", {}, (() => {
-               (0, ae.i)() && (Qe = performance.now())
-             })), (ee => {
- ... (19 more removed lines; see GitHub link above)
+     function Ut() {
+       Rt || "visible" !== document.visibilityState || !(0, Lt.q)() && !At() || (Rt = !0, document.addEventListener("visibilitychange", bt))
```

#### 52. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L516-L520` → after: `L4591-L4593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR4591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L4591-L4593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/165.js#L4591-L4593) · [Before (L516-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/165.js#L516-L520)

```diff
-     async function lQ(ee, Qe) {
-       let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
-         le = arguments.length > 3 ? arguments[3] : void 0;
-       const Me = () => (le?.(), ye(ee, (0, Re.e)(ee.name, Qe), je));
-       return await ("optional" === Qe ? (0, ae.f)(Me) : (0, ae.b)(Me))
+ 
+     function Gt() {
+       return Rt || At()
```

#### 53. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L523` → after: `L4596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR4596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L4596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/165.js#L4596) · [Before (L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/165.js#L523)

```diff
-   39341: (ee, Qe, je) => {
+   9002: (tt, pt, ht) => {
```

#### 54. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L525-L526` → after: `L4598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR4598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L4598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/165.js#L4598) · [Before (L525-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/165.js#L525-L526)

```diff
-       b: () => Ye,
-       f: () => re,
+       e: () => jt,
```

#### 55. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L528` → after: `L4600-L4601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR4600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L4600-L4601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/165.js#L4600-L4601) · [Before (L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/165.js#L528)

```diff
-       m: () => ae
+       l: () => Dt,
+       o: () => Bt
```

#### 56. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L530-L543` → after: `L4603-L4620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR4603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L4603-L4620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/165.js#L4603-L4620) · [Before (L530-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/165.js#L530-L543)

```diff
-     var le = je(3020);
-     let Me = null;
- 
-     function ae() {
-       if (null === Me) {
-         const ee = (0, le.i)((ee => {
-           ee()
-         }));
-         Me = {
-           core: ee,
-           optional: ee
-         }
-       }
-     }
+     var Lt = ht(9011);
+     const Rt = 8,
+       At = 3,
+       bt = 1,
+       Ut = 2,
+       Gt = 4,
+       et = 8,
+       kt = 16,
+       mt = 32,
+       Tt = 64,
+       Ot = 128,
+       rt = 256,
+       ft = 512,
+       Kt = 1024,
+       it = 2048,
+       qt = 16384,
+ ... (2 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L546-L565` → after: `L4623-L4626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR4623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L4623-L4626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/165.js#L4623-L4626) · [Before (L546-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/165.js#L546-L565)

```diff
-       return (0, le.i)((Qe => {
-         const je = () => {
-           Qe()
-         };
-         (0, le.r)(ee, je, je)
-       }))
-     }
- 
-     function ne(ee, Qe) {
-       return (0, le.i)(((je, Me) => {
-         const ae = () => {
-           let ee;
-           try {
-             ee = Qe()
-           } catch (ae) {
-             return void Me(ae)
- ... (4 more removed lines; see GitHub link above)
+       if (!tt) return 0;
+       const pt = It.indexOf(tt);
+       if (pt <= 0) throw new Error(`"${tt}" is not a shader pack hook function`);
+       return pt
```

#### 58. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L569-L571` → after: `L4630-L4633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR4630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L4630-L4633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/165.js#L4630-L4633) · [Before (L569-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/165.js#L569-L571)

```diff
-       if (null === Me) return ee();
-       const Qe = ne(Me.core, ee);
-       return Me.core = Re(Qe), Qe
+       if (0 === tt) return null;
+       const pt = It[tt];
+       if (void 0 === pt) throw new Error(`${tt} is not a shader pack hook function id`);
+       return pt
```

#### 59. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L575-L600` → after: `L4637-L4641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR4637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L4637-L4641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/165.js#L4637-L4641) · [Before (L575-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/165.js#L575-L600)

```diff
-       if (null === Me) return ee();
-       const Qe = Me.optional,
-         je = ne((0, le.i)((ee => {
-           const je = () => {
-               ee()
-             },
-             ae = () => {
-               (0, le.r)((0, le.i)((ee => {
-                 const Qe = () => {
-                   const je = Me?.core;
-                   if (void 0 === je) return void ee();
-                   const ae = () => {
-                     Me?.core === je ? ee() : Qe()
-                   };
-                   (0, le.r)(je, ae, ae)
-                 };
- ... (10 more removed lines; see GitHub link above)
+       const pt = Lt.e.length;
+       return {
+         strict: tt >= pt,
+         program: Lt.e[tt % pt]
+       }
```

#### 60. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L611-L622` → after: `L4644-L4645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR4644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L4644-L4645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/165.js#L4644-L4645) · [Before (L611-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/165.js#L611-L622)

```diff
-     function Re(ee, Qe) {
-       const je = Object.prototype.hasOwnProperty.call(Me.e, ee) ? Me.e[ee]() : void 0;
-       if (void 0 !== je) return {
-         sha256: je,
-         onMismatch: () => {
-           (0, ae.x)(ee, Qe)
-         },
-         onReloaded: () => {
-           (0, ae.x)(ee, "reload")
-         }
-       };
-       throw new le.h(`${ee} has no release digest, so this build refuses it`)
+     function Dt(tt) {
+       return Number(tt.strict) * Lt.e.length + Lt.e.indexOf(tt.program)
```

#### 61. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L639-L643` → after: `L4649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR4649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L4649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/165.js#L4649) · [Before (L639-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/165.js#L639-L643)

```diff
-       const Qe = ee.url();
-       Re.set(Qe.href, {
-         url: Qe,
-         replace: !0 === Re.get(Qe.href)?.replace
-       })
+       return "" === tt ? [] : tt.split(" ")
```

#### 62. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L647-L651` → after: `L4653-L4656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR4653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L4653-L4656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/165.js#L4653-L4656) · [Before (L647-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/165.js#L647-L651)

```diff
-       const Qe = ee.url();
-       (0, ae.g)(Qe), Re.set(Qe.href, {
-         url: Qe,
-         replace: !0
-       })
+       if (null === tt) return 0;
+       if (tt === Lt.j) return rt;
+       if (tt === Lt.g) return ft;
+       throw new Error(`"${tt}" is not what bloxdSky calls`)
```

#### 63. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L654-L663` → after: `L4659-L4669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR4659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L4659-L4669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/165.js#L4659-L4669) · [Before (L654-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/165.js#L654-L663)

```diff
-     function oe() {
-       let ee = 0;
-       for (const {
-           url: Qe,
-           replace: je
-         }
-         of Re.values())(0, ae.e)(Qe, je) && ee++;
-       return {
-         due: Re.size - ee,
-         filledBefore: ee
+     function jt(tt) {
+       const pt = {
+         variantFlags: new Uint16Array(Rt),
+         hooks: new Uint8Array(Rt * At),
+         moduleCodes: Array(Rt).fill(""),
+         reads: Array(2 * Rt).fill("")
+       };
+       for (const ht of tt) {
+         const tt = Dt(ht.key),
+           Lt = (tt, pt) => null === ht.hooks.surface || ht.reads.fragment.includes(tt) ? 0 : pt;
+         pt.variantFlags[tt] = (ht.sceneDepth ? bt : 0) | (ht.movesVertices ? Ut : 0) | (ht.sunShadow ? Gt : 0) | (ht.airShadow ? et : 0) | (ht.discards ? kt : 0) | Lt("localPosition", mt) | Lt("enchantSpeed", Tt) | Lt("enchantTier", Ot) | Ct(ht.sky) | (ht.noise ? Kt : 0) | (ht.st … [truncated]
```

#### 64. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L667-L693` → after: `L4679-L4715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR4679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L4679-L4715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/165.js#L4679-L4715) · [Before (L667-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/165.js#L667-L693)

```diff
-     function Ke() {
-       return ne ??= async function() {
-         const ee = {
-           downloaded: 0,
-           failed: 0
-         };
-         for (const [je, {
-             url: ne,
-             replace: Ye
-           }] of [...Re])
-           if ((0, ae.e)(ne, Ye)) Re.delete(je);
-           else {
-             try {
-               await (0, Me.H)(ne, {
-                 priority: "low",
-                 cache: Ye ? "reload" : "default",
- ... (11 more removed lines; see GitHub link above)
+     function lt(tt) {
+       const {
+         hooks: pt,
+         moduleCodes: ht,
+         reads: mt
+       } = tt;
+       return Array.from(tt.variantFlags, ((tt, Tt) => {
+         const Ot = Tt * At,
+           It = ht[Rt + Tt];
+         return {
+           key: Bt(Tt),
+           hooks: {
+             vertex: Yt(pt[Ot]),
+             surface: Yt(pt[Ot + 1]),
+             light: Yt(pt[Ot + 2])
+           },
+ ... (21 more added lines; see GitHub link above)
```

#### 65. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L696` → after: `L4718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR4718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L4718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/165.js#L4718) · [Before (L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/165.js#L696)

```diff
-   39382: (ee, Qe, je) => {
+   40143: (tt, pt, ht) => {
```

#### 66. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L699-L700` → after: `L4728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR4728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L4728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/165.js#L4728) · [Before (L699-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/165.js#L699-L700)

```diff
-       e: () => fe,
-       g: () => Ae,
+       d: () => Lt,
```

#### 67. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L702` → after: `L4730-L4735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR4730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L4730-L4735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/165.js#L4730-L4735) · [Before (L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/165.js#L702)

```diff
-       k: () => Ne
+       l: () => Ot,
+       p: () => It,
+       s: () => kt,
+       t: () => mt,
+       u: () => At,
+       x: () => et
```

#### 68. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L704-L710` → after: `L4737-L4790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR4737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L4737-L4790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/165.js#L4737-L4790) · [Before (L704-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/165.js#L704-L710)

```diff
-     const le = "bloxd-wasmDownloaded",
-       Me = "bloxd-wasmFilled",
-       ae = 12;
- 
-     function Re(ee) {
-       return ee.pathname.slice(ee.pathname.lastIndexOf("/") + 1)
-     }
+     const Lt = 3,
+       Rt = 0,
+       At = 1,
+       bt = 2,
+       Ut = {
+         uniform: 3,
+         bO: 4,
+         special: 5,
+         volume: 6,
+         sampler: 7,
+         entities: 8,
+         entityGrids: 9
+       },
+       Gt = 10,
+       et = {
+         uniform: 11,
+ ... (38 more added lines; see GitHub link above)
```

#### 69. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L712-L719` → after: `L4792-L4802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR4792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L4792-L4802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/165.js#L4792-L4802) · [Before (L712-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/165.js#L712-L719)

```diff
-     function ne(ee) {
-       try {
-         if ("undefined" === typeof localStorage) return null;
-         const Qe = JSON.parse(localStorage.getItem(ee) ?? "[]");
-         return Array.isArray(Qe) ? Qe.filter((ee => "string" === typeof ee)) : []
-       } catch (Qe) {
-         return console.warn(`Bloxd wasm: the record ${ee} could not be read: taking it as empty`, Qe), null
-       }
+     function Kt() {
+       const tt = rt.map((tt => {
+           let {
+             name: pt,
+             type: ht
+           } = tt;
+           return `    ${pt}: ${ht},\n`
+         })).join(""),
+         pt = `@group(${Lt})`,
+         ht = kt;
+       return `struct ${Tt} {\n${tt}}\n${pt} @binding(${Rt}) var<uniform> ${Ot}: ${Tt};\n${pt} @binding(${ht.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${pt} @binding(${ht.sampler}) var bloxdNoiseSampler: sampler;\n`
```

#### 70. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L722-L726` → after: `L4805-L4809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR4805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L4805-L4809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/165.js#L4805-L4809) · [Before (L722-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/165.js#L722-L726)

```diff
-     function Ye(ee, Qe, je) {
-       try {
-         localStorage.setItem(ee, JSON.stringify(Qe.slice(-ae)))
-       } catch (le) {
-         console.warn(`Bloxd wasm: ${je}`, le)
+     function it() {
+       const tt = new Uint8Array(mt * mt * 4);
+       for (let pt = 0; pt < tt.length; pt++) {
+         let ht = pt ^ pt >>> 16;
+         ht = Math.imul(ht, 2146121005), ht ^= ht >>> 15, ht = Math.imul(ht, 2221713035), tt[pt] = (ht ^ ht >>> 16) >>> 24
```

#### 71. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L731-L736` → after: `L4815-L4818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR4815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L4815-L4818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/165.js#L4815-L4818) · [Before (L731-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/165.js#L731-L736)

```diff
-       return ee.filter((ee => ee !== Qe))
-     }
- 
-     function oe(ee, Qe, je) {
-       const le = ne(ee);
-       null !== le && Ye(ee, [...re(le, Qe), Qe], je)
+       const ht = new DataView(tt, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, ft),
+         [Lt, Rt, At, bt, Ut, Gt] = rt;
+       ht.setFloat32(Lt.offset, pt.seconds, !0), ht.setUint32(Rt.offset, pt.lit ? 1 : 0, !0);
+       for (let et = 0; et < 3; et++) ht.setInt32(At.offset + 4 * et, pt.renderOffset[et], !0), ht.setFloat32(bt.offset + 4 * et, pt.sunDirection[et], !0), ht.setFloat32(Ut.offset + 4 * et, pt.eyePosition[et], !0), ht.setFloat32(Gt.offset + 4 * et, pt.shadowDirection[et], !0)
```

#### 72. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L740-L742` → after: `L4822-L4829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR4822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L4822-L4829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/165.js#L4822-L4829) · [Before (L740-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/165.js#L740-L742)

```diff
-       return function(ee, Qe) {
-         return ne(ee)?.includes(Re(Qe)) ?? !1
-       }(le, ee)
+       const pt = new Uint32Array(Math.max(1, tt.length));
+       return tt.forEach(((tt, ht) => {
+         let {
+           id: Lt,
+           rotation: Rt
+         } = tt;
+         pt[ht] = 65535 & Lt | (3 & Rt) << 16
+       })), pt
```

#### 73. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L744-L746` → after: `L4831-L4834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR4831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L4831-L4834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/165.js#L4831-L4834) · [Before (L744-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/165.js#L744-L746)

```diff
- 
-     function ie(ee) {
-       oe(le, Re(ee), `${Re(ee)} could not be recorded as downloaded: a later join asks the HTTP cache nothing for it`)
+     const It = {
+       off: 0,
+       strict: 1,
+       allow: 2
```

#### 74. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L749-L752` → after: `L4853-L4860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR4853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L4853-L4860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/165.js#L4853-L4860) · [Before (L749-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/165.js#L749-L752)

```diff
-     function Ae(ee) {
-       const Qe = ne(le),
-         je = Re(ee);
-       !0 === Qe?.includes(je) && Ye(le, re(Qe, je), `${je} could not be dropped from the record of downloads: a later join asks the HTTP cache for it`)
+     function Ut() {
+       const tt = [];
+       for (const pt of [!1, !0])
+         for (const ht of Lt) tt.push({
+           strict: pt,
+           program: ht
+         });
+       return tt
```

#### 75. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L755-L756` → after: `L4863-L4864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR4863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L4863-L4864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/165.js#L4863-L4864) · [Before (L755-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/165.js#L755-L756)

```diff
-     function we(ee, Qe) {
-       return Qe ? `${Re(ee)}#replace` : Re(ee)
+     function Gt(tt) {
+       return `${tt.strict?"strict":"allow"}.${tt.program}`
```

#### 76. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L759-L760` → after: `L4867-L4868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR4867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L4867-L4868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/165.js#L4867-L4868) · [Before (L759-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/165.js#L759-L760)

```diff
-     function fe(ee, Qe) {
-       return ne(Me)?.includes(we(ee, Qe)) ?? !1
+     function et(tt) {
+       return !tt.hooks.vertex && !tt.hooks.surface && !tt.hooks.light
```

#### 77. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L764` → after: `L4872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR4872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L4872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/165.js#L4872) · [Before (L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/165.js#L764)

```diff
-       oe(Me, we(ee, Qe), `${Re(ee)} could not be recorded as downloaded for the HTTP cache: a later session may download it again`), ie(ee)
+       return "off" !== pt && (null === tt || tt.some((tt => tt.key.strict === ("strict" === pt) && !et(tt))))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/166.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/166.js` (21 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122)

#### 1. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/166.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/166.js#L4)

```diff
-   36908: (ee, Qe, je) => {
+   9002: (tt, pt, ht) => {
```

#### 2. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L3392-L4401` → after: `L7-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L7-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/166.js#L7-L9) · [Before (L3392-L4401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/166.js#L3392-L4401)

```diff
-       h: () => ze,
-       j: () => Be,
-       n: () => te,
-       r: () => Fe,
-       s: () => pe,
-       v: () => me,
-       y: () => Ue,
-       z: () => ye
-     });
-     var le = je(6839),
-       Me = je(39687),
-       ae = je(36913);
-     const Re = 1,
-       ne = 18,
-       Ye = 19,
-       re = 20,
- ... (994 more removed lines; see GitHub link above)
+       i: () => lt,
+       l: () => Dt,
+       o: () => Bt
```

#### 3. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L4403` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/166.js#L11) · [Before (L4403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/166.js#L4403)

```diff
-     var le = je(8677);
+     var Lt = ht(9011);
```

#### 4. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L4420` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/166.js#L28) · [Before (L4420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/166.js#L4420)

```diff
-       ce = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", le.m, le.k];
+       It = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", Lt.j, Lt.g];
```

#### 5. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L4425` → after: `L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/166.js#L33) · [Before (L4425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/166.js#L4425)

```diff
-       if (Qe <= 0) throw new Error(`"${ee}" is not a shader pack hook function`);
+       if (pt <= 0) throw new Error(`"${tt}" is not a shader pack hook function`);
```

#### 6. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L4432` → after: `L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/166.js#L40) · [Before (L4432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/166.js#L4432)

```diff
-       if (void 0 === Qe) throw new Error(`${ee} is not a shader pack hook function id`);
+       if (void 0 === pt) throw new Error(`${tt} is not a shader pack hook function id`);
```

#### 7. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L4454-L4456` → after: `L62-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L62-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/166.js#L62-L64) · [Before (L4454-L4456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/166.js#L4454-L4456)

```diff
-       if (ee === le.m) return we;
-       if (ee === le.k) return fe;
-       throw new Error(`"${ee}" is not what bloxdSky calls`)
+       if (tt === Lt.j) return rt;
+       if (tt === Lt.g) return ft;
+       throw new Error(`"${tt}" is not what bloxdSky calls`)
```

#### 8. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L4469` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/166.js#L77) · [Before (L4469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/166.js#L4469)

```diff
-         Qe.variantFlags[ee] = (je.sceneDepth ? Re : 0) | (je.movesVertices ? ne : 0) | (je.sunShadow ? Ye : 0) | (je.airShadow ? re : 0) | (je.discards ? oe : 0) | le("localPosition", Ke) | le("enchantSpeed", ie) | le("enchantTier", Ae) | ge(je.sky) | (je.noise ? Ne : 0) | (je.st … [truncated]
+         pt.variantFlags[tt] = (ht.sceneDepth ? bt : 0) | (ht.movesVertices ? Ut : 0) | (ht.sunShadow ? Gt : 0) | (ht.airShadow ? et : 0) | (ht.discards ? kt : 0) | Lt("localPosition", mt) | Lt("enchantSpeed", Tt) | Lt("enchantTier", Ot) | Ct(ht.sky) | (ht.noise ? Kt : 0) | (ht.st … [truncated]
```

#### 9. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L4501` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/166.js#L109) · [Before (L4501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/166.js#L4501)

```diff
-           sky: 0 !== (ee & we) ? le.m : 0 !== (ee & fe) ? le.k : null,
+           sky: 0 !== (tt & rt) ? Lt.j : 0 !== (tt & ft) ? Lt.g : null,
```

#### 10. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L4518` → after: `L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/166.js#L126) · [Before (L4518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/166.js#L4518)

```diff
-   39769: (ee, Qe, je) => {
+   40143: (tt, pt, ht) => {
```

#### 11. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L4521-L4523` → after: `L129-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L129-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/166.js#L129-L130) · [Before (L4521-L4523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/166.js#L4521-L4523)

```diff
-       C: () => Ye,
-       E: () => Re,
-       F: () => pe,
+       D: () => Gt,
+       G: () => bt,
```

#### 12. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L4527-L4529` → after: `L133-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L133-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/166.js#L133-L137) · [Before (L4527-L4529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/166.js#L4527-L4529)

```diff
-       c: () => Me,
-       f: () => le,
-       i: () => fe,
+       O: () => it,
+       R: () => qt,
+       b: () => Rt,
+       d: () => Lt,
+       h: () => ft,
```

#### 13. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L4531-L4535` → after: `L139-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L139-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/166.js#L139-L143) · [Before (L4531-L4535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/166.js#L4531-L4535)

```diff
-       n: () => ce,
-       r: () => oe,
-       v: () => Ke,
-       x: () => ae,
-       y: () => re
+       p: () => It,
+       s: () => kt,
+       t: () => mt,
+       u: () => At,
+       x: () => et
```

#### 14. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L4543` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/166.js#L151) · [Before (L4543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/166.js#L4543)

```diff
-         wA: 4,
+         bO: 4,
```

#### 15. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L4598` → after: `L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/166.js#L206) · [Before (L4598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/166.js#L4598)

```diff
-           return `    ${Qe}: ${je},\n`
+           return `    ${pt}: ${ht},\n`
```

#### 16. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L4600` → after: `L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/166.js#L208) · [Before (L4600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/166.js#L4600)

```diff
-         Qe = `@group(${le})`,
+         pt = `@group(${Lt})`,
```

#### 17. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L4602` → after: `L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/166.js#L210) · [Before (L4602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/166.js#L4602)

```diff
-       return `struct ${ie} {\n${ee}}\n${Qe} @binding(${Me}) var<uniform> ${Ae}: ${ie};\n${Qe} @binding(${je.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${Qe} @binding(${je.sampler}) var bloxdNoiseSampler: sampler;\n`
+       return `struct ${Tt} {\n${tt}}\n${pt} @binding(${Rt}) var<uniform> ${Ot}: ${Tt};\n${pt} @binding(${ht.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${pt} @binding(${ht.sampler}) var bloxdNoiseSampler: sampler;\n`
```

#### 18. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L4637` → after: `L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/166.js#L245) · [Before (L4637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/166.js#L4637)

```diff
-   8677: (ee, Qe, je) => {
+   9011: (tt, pt, ht) => {
```

#### 19. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L4640-L4643` → after: `L248-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L248-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/166.js#L248-L252) · [Before (L4640-L4643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/166.js#L4640-L4643)

```diff
-       h: () => ae,
-       k: () => Re,
-       m: () => Me,
-       q: () => re,
+       f: () => At,
+       g: () => bt,
+       j: () => Rt,
+       l: () => et,
+       o: () => kt,
```

#### 20. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L4645-L4646` → after: `L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/166.js#L254) · [Before (L4645-L4646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/166.js#L4645-L4646)

```diff
-       t: () => ne,
-       x: () => Ye
+       t: () => Gt
```

#### 21. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L4664` → after: `L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/166.js#L272) · [Before (L4664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/166.js#L4664)

```diff
-       return `${ee.strict?"strict":"allow"}.${ee.program}`
+       return `${tt.strict?"strict":"allow"}.${tt.program}`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/167.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/167.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9)

#### 1. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L4-L9` → after: `L4-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L4-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/167.js#L4-L22) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/167.js#L4-L9)

```diff
-   8669: (ee, Qe, je) => {
-     je.d(Qe, {
-       b: () => te,
-       c: () => Be,
-       e: () => Ge,
-       i: () => he
+   9026: (tt, pt, ht) => {
+     ht.r(pt), ht.d(pt, {
+       forgetOwnShaderPack: () => It,
+       forgetShaderPackActiveHint: () => Wt,
+       isOtherApiVersion: () => lt,
+       isShaderPackActive: () => Ct,
+       loadOwnShaderPack: () => ot,
+       pageShaderPackValidationVersion: () => Xt,
+       reconcileStoredShaderPackHint: () => dt,
+       removeShaderPack: () => Mt,
+       replaceShaderPack: () => Yt,
+       restoreOwnShaderPack: () => qt,
+       saveShaderPack: () => Kt,
+       saveShaderPackIfNone: () => Qt,
+       shaderPackNeedsCheck: () => st,
+       storedPackOutcome: () => jt,
+ ... (3 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L11-L28` → after: `L24-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L24-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/167.js#L24-L32) · [Before (L11-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/167.js#L11-L28)

```diff
-     var le = je(8677);
-     const Me = 8,
-       ae = 3,
-       Re = 1,
-       ne = 2,
-       Ye = 4,
-       re = 8,
-       oe = 16,
-       Ke = 32,
-       ie = 64,
-       Ae = 128,
-       we = 256,
-       fe = 512,
-       Ne = 1024,
-       Pe = 2048,
-       me = 16384,
- ... (2 more removed lines; see GitHub link above)
+     var Lt = ht(5210),
+       Rt = ht(5203),
+       At = ht(39),
+       bt = ht(1104),
+       Ut = ht(5224),
+       Gt = ht(5215),
+       et = ht(5227);
+     const kt = "shaderPackOwn";
+     let mt = null;
```

#### 3. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L30-L45` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/167.js#L34) · [Before (L30-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/167.js#L30-L45)

```diff
-     function ve(ee) {
-       if (!ee) return 0;
-       const Qe = ce.indexOf(ee);
-       if (Qe <= 0) throw new Error(`"${ee}" is not a shader pack hook function`);
-       return Qe
-     }
- 
-     function Se(ee) {
-       if (0 === ee) return null;
-       const Qe = ce[ee];
-       if (void 0 === Qe) throw new Error(`${ee} is not a shader pack hook function id`);
-       return Qe
-     }
- 
-     function he(ee) {
-       const Qe = le.e.length;
+     function Tt(tt, pt, ht) {
```

#### 4. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L47-L48` → after: `L36-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L36-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/167.js#L36-L41) · [Before (L47-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/167.js#L47-L48)

```diff
-         strict: ee >= Qe,
-         program: le.e[ee % Qe]
+         manifest: tt.manifest,
+         files: (0, Lt.C)(tt.files),
+         validation: pt,
+         ...ht && {
+           listing: ht
+         }
```

#### 5. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L53` → after: `L46-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L46-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/167.js#L46-L69) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/167.js#L53)

```diff
-       return Number(ee.strict) * le.e.length + le.e.indexOf(ee.program)
+       return Object.keys(tt.files).map((pt => ({
+         path: pt,
+         source: tt.files[pt]
+       })))
+     }
+     let rt = Promise.resolve();
+ 
+     function ft(tt) {
+       const pt = rt.then(tt);
+       return rt = pt.catch((() => {})), pt
+     }
+ 
+     function Kt(tt, pt) {
+       return ft((async () => {
+         const ht = await Bt(tt, pt);
+         return ht && void 0 === tt.preset && await At.f.removeItem(kt), ht
+ ... (8 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L57` → after: `L73-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L73-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/167.js#L73-L140) · [Before (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/167.js#L57)

```diff
-       return "" === ee ? [] : ee.split(" ")
+       return ft((async () => {
+         var pt;
+         const ht = null !== (pt = await At.f.getItem(kt)) && void 0 !== pt ? pt : null;
+         return null !== ht && await Bt(ht, tt) ? (await At.f.removeItem(kt), ht) : null
+       }))
+     }
+     async function ot() {
+       var tt;
+       return null !== (tt = await At.f.getItem(kt)) && void 0 !== tt ? tt : null
+     }
+ 
+     function It() {
+       return ft((async () => {
+         await At.f.removeItem(kt)
+       }))
+     }
+ ... (52 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L61-L64` → after: `L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/167.js#L144) · [Before (L61-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/167.js#L61-L64)

```diff
-       if (null === ee) return 0;
-       if (ee === le.m) return we;
-       if (ee === le.k) return fe;
-       throw new Error(`"${ee}" is not what bloxdSky calls`)
+       return !(0, Rt.h)(tt.manifest.apiVersion)
```

#### 8. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L68-L84` → after: `L148-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L148-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/167.js#L148-L153) · [Before (L68-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/167.js#L68-L84)

```diff
-       const Qe = {
-         variantFlags: new Uint16Array(Me),
-         hooks: new Uint8Array(Me * ae),
-         moduleCodes: Array(Me).fill(""),
-         reads: Array(2 * Me).fill("")
-       };
-       for (const je of ee) {
-         const ee = Ge(je.key),
-           le = (ee, Qe) => null === je.hooks.surface || je.reads.fragment.includes(ee) ? 0 : Qe;
-         Qe.variantFlags[ee] = (je.sceneDepth ? Re : 0) | (je.movesVertices ? ne : 0) | (je.sunShadow ? Ye : 0) | (je.airShadow ? re : 0) | (je.discards ? oe : 0) | le("localPosition", Ke) | le("enchantSpeed", ie) | le("enchantTier", Ae) | ge(je.sky) | (je.noise ? Ne : 0) | (je.st … [truncated]
-       }
-       if (ee.some((ee => void 0 !== ee.retryModuleCode))) {
-         const je = Array(Me).fill("");
-         for (const Qe of ee) je[Ge(Qe.key)] = Qe.retryModuleCode ?? "";
-         Qe.moduleCodes.push(...je)
-       }
- ... (1 more removed lines; see GitHub link above)
+       return mt ??= tt.TE((0, et.shaderPackTextures)()), mt
+     }
+ 
+     function st(tt, pt) {
+       var ht;
+       return (null === (ht = tt.validation) || void 0 === ht ? void 0 : ht.headerVersion) !== Xt(pt)
```

#### 9. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L88-L122` → after: `L157-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L157-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/167.js#L157-L158) · [Before (L88-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/167.js#L88-L122)

```diff
-       const {
-         hooks: Qe,
-         moduleCodes: je,
-         reads: Ke
-       } = ee;
-       return Array.from(ee.variantFlags, ((ee, ie) => {
-         const Ae = ie * ae,
-           ce = je[Me + ie];
-         return {
-           key: he(ie),
-           hooks: {
-             vertex: Se(Qe[Ae]),
-             surface: Se(Qe[Ae + 1]),
-             light: Se(Qe[Ae + 2])
-           },
-           moduleCode: je[ie],
- ... (19 more removed lines; see GitHub link above)
+       return ft((async () => {
+         ut(await (0, Gt.d)(!0), tt)
```

#### 10. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L214-L219` → after: `L163-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L163-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/167.js#L163-L165) · [Before (L214-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/167.js#L214-L219)

```diff
-       const ee = new Uint8Array(Ke * Ke * 4);
-       for (let Qe = 0; Qe < ee.length; Qe++) {
-         let je = Qe ^ Qe >>> 16;
-         je = Math.imul(je, 2146121005), je ^= je >>> 15, je = Math.imul(je, 2221713035), ee[Qe] = (je ^ je >>> 16) >>> 24
-       }
-       return ee
+       return ft((async () => {
+         At.g.removeItem(bt.e)
+       }))
```

#### 11. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L223-L226` → after: `L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/167.js#L169) · [Before (L223-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/167.js#L223-L226)

```diff
-       const je = new DataView(ee, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, fe),
-         [le, Me, ae, Re, ne, Ye] = we;
-       je.setFloat32(le.offset, Qe.seconds, !0), je.setUint32(Me.offset, Qe.lit ? 1 : 0, !0);
-       for (let re = 0; re < 3; re++) je.setInt32(ae.offset + 4 * re, Qe.renderOffset[re], !0), je.setFloat32(Re.offset + 4 * re, Qe.sunDirection[re], !0), je.setFloat32(ne.offset + 4 * re, Qe.eyePosition[re], !0), je.setFloat32(Ye.offset + 4 * re, Qe.shadowDirection[re], !0)
+       null !== tt && Ct(tt, pt) && !(0, Ut.shaderPackPresetTestStopsForcing)(tt) ? At.g.setItem(bt.e, !0) : At.g.removeItem(bt.e)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/168.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/168.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf)

#### 1. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L4-L22` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/168.js#L4-L6) · [Before (L4-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/168.js#L4-L22)

```diff
-   8699: (ee, Qe, je) => {
-     je.r(Qe), je.d(Qe, {
-       forgetOwnShaderPack: () => ce,
-       forgetShaderPackActiveHint: () => Ue,
-       isOtherApiVersion: () => Be,
-       isShaderPackActive: () => ge,
-       loadOwnShaderPack: () => pe,
-       pageShaderPackValidationVersion: () => ze,
-       reconcileStoredShaderPackHint: () => Te,
-       removeShaderPack: () => Fe,
-       replaceShaderPack: () => Se,
-       restoreOwnShaderPack: () => me,
-       saveShaderPack: () => Ne,
-       saveShaderPackIfNone: () => ve,
-       shaderPackNeedsCheck: () => Le,
-       storedPackOutcome: () => te,
- ... (3 more removed lines; see GitHub link above)
+   9037: (tt, pt, ht) => {
+     ht.d(pt, {
+       encodeBinaryMessageWithMetricsCookies: () => Rt
```

#### 2. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L24-L43` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/168.js#L8) · [Before (L24-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/168.js#L24-L43)

```diff
-     var le = je(4986),
-       Me = je(4982),
-       ae = je(42),
-       Re = je(1122),
-       ne = je(5008),
-       Ye = je(5e3),
-       re = je(5014);
-     const oe = "shaderPackOwn";
-     let Ke = null;
- 
-     function ie(ee, Qe, je) {
-       return {
-         manifest: ee.manifest,
-         files: (0, le.C)(ee.files),
-         validation: Qe,
-         ...je && {
- ... (4 more removed lines; see GitHub link above)
+     var Lt = ht(3132);
```

#### 3. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L46-L169` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/168.js#L11) · [Before (L46-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/168.js#L46-L169)

```diff
-       return Object.keys(ee.files).map((Qe => ({
-         path: Qe,
-         source: ee.files[Qe]
-       })))
-     }
-     let we = Promise.resolve();
- 
-     function fe(ee) {
-       const Qe = we.then(ee);
-       return we = Qe.catch((() => {})), Qe
-     }
- 
-     function Ne(ee, Qe) {
-       return fe((async () => {
-         const je = await he(ee, Qe);
-         return je && void 0 === ee.preset && await ae.f.removeItem(oe), je
- ... (108 more removed lines; see GitHub link above)
+       return Lt.l.toBuffer(tt)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/169.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/169.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2)

#### 1. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L4-L6` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/169.js#L4-L8) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/169.js#L4-L6)

```diff
-   8717: (ee, Qe, je) => {
-     je.d(Qe, {
-       encodeBinaryMessageWithMetricsCookies: () => Me
+   9055: (tt, pt, ht) => {
+     ht.r(pt), ht.d(pt, {
+       BloxdDiscordSDK: () => Kt,
+       DiscordLoginCancelledError: () => ft,
+       discordPopupTimeoutMs: () => rt
```

#### 2. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L8` → after: `L10-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L10-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/169.js#L10-L141) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/169.js#L8)

```diff
-     var le = je(3077);
+     var Lt = ht(707),
+       Rt = ht(421),
+       At = ht(1348),
+       bt = ht(1366),
+       Ut = ht.n(bt),
+       Gt = ht(1429),
+       et = ht(39),
+       kt = ht(723),
+       mt = ht(2276),
+       Tt = ht(1631),
+       Ot = ht(1432);
+     const rt = 6e5;
+     class ft extends Error {
+       constructor() {
+         super(...arguments), this.name = At.discordLoginCancelledErrorName
+       }
+ ... (116 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L11` → after: `L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/169.js#L144) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/169.js#L11)

```diff
-       return le.h.toBuffer(ee)
+       return tt instanceof Lt.b && 435 === tt.httpCode && !(0, mt.d)(tt)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/170.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/170.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251)

#### 1. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L4` → after: `L4-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L4-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/170.js#L4-L23) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/170.js#L4)

```diff
-   8729: (ee, Qe, je) => {
+   9068: (tt, pt, ht) => {
+     ht.d(pt, {
+       d: () => bt,
+       e: () => Ut
+     });
+     var Lt = ht(97);
+     const Rt = "AW-16469618203",
+       At = !(0, Lt.isMobileApp)();
+ 
+     function bt() {
+       At && window.gtag("config", Rt)
+     }
+ 
+     function Ut() {
+       At && (window.gtag ? window.gtag("event", "conversion", {
+         send_to: `${Rt}/ipUBCJKWoJUZEJvcqa09`
+ ... (4 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L6-L8` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/170.js#L25) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/170.js#L6-L8)

```diff
-       BloxdDiscordSDK: () => Ne,
-       DiscordLoginCancelledError: () => fe,
-       discordPopupTimeoutMs: () => we
+       BloxdFirebaseSdk: () => Ot
```

#### 3. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L10-L26` → after: `L27-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L27-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/170.js#L27-L43) · [Before (L10-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/170.js#L10-L26)

```diff
-     var le = je(713),
-       Me = je(436),
-       ae = je(1336),
-       Re = je(1351),
-       ne = je.n(Re),
-       Ye = je(1426),
-       re = je(42),
-       oe = je(735),
-       Ke = je(2241),
-       ie = je(1638),
-       Ae = je(1432);
-     const we = 6e5;
-     class fe extends Error {
-       constructor() {
-         super(...arguments), this.name = ae.discordLoginCancelledErrorName
-       }
- ... (1 more removed lines; see GitHub link above)
+     var Lt = ht(1410),
+       Rt = ht(5349),
+       At = ht(9068),
+       bt = ht(111),
+       Ut = ht(97),
+       Gt = ht(2102),
+       et = ht(2538);
+     const kt = {
+       apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
+       authDomain: "bloxd-ee1aa.firebaseapp.com",
+       projectId: "bloxd-ee1aa",
+       storageBucket: "bloxd-ee1aa.appspot.com",
+       messagingSenderId: "758847442742",
+       appId: "1:758847442742:web:7bb74eb261641e30f02d97"
+     };
+     var mt = ht(2215),
+ ... (1 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L28-L112` → after: `L45-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/170.js#L45-L46) · [Before (L28-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/170.js#L28-L112)

```diff
-       constructor() {
-         this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirect … [truncated]
-         const ee = new URL(this.discordRedirectUrl).origin;
-         window.addEventListener("message", (Qe => {
-           var je;
-           if (Qe.origin !== ee || "oauth_authentication_discord" !== (null === (je = Qe.data) || void 0 === je ? void 0 : je.type)) return;
-           if ("string" !== typeof Qe.data.code || !Qe.data.code) return void this.failPopup(new fe("Discord authentication was cancelled on Discord"));
-           const le = this.popupWindowPromiseResolve;
-           this.resetPopupState(), null === le || void 0 === le || le(Qe.data.code)
-         }))
-       }
-       resetPopupState() {
-         null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseRe … [truncated]
-       }
-       failPopup(ee) {
-         var Qe;
- ... (69 more removed lines; see GitHub link above)
+       constructor() {}
+       static async setup() {
```

#### 5. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L114-L128` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/170.js#L48) · [Before (L114-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/170.js#L114-L128)

```diff
-           const le = await ne()((async () => {
-             try {
-               return await (0, ae.postJsonWithMetricsCookiesAndJsonResponse)(`${Ye.clientSideServerUrls.indexUrl}/index/discord/collect-event`, {
-                 refreshToken: Qe
-               }, {
-                 retries: 0
-               }, ee.getMetricsCookies())
-             } catch (je) {
-               if (Pe(je)) throw new(ne().AbortError)(je);
-               (0, Ke.f)(je)
-             }
-           }), {
-             retries: 3
-           });
-           je = le.accessToken, re.c.setItem(this.bloxdDiscordRefreshTokenKey, le.refreshToken)
+           return await Ot.setupInternal()
```

#### 6. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L130-L135` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/170.js#L50) · [Before (L130-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/170.js#L130-L135)

```diff
-           if (Pe(le)) return re.c.removeItem(this.bloxdDiscordRefreshTokenKey), null;
-           if ((0, Ke.e)(le)) throw le;
-           return console.error("Failed to refresh Discord access token:", le), null
-         }
-         return {
-           accessToken: je
+           return console.error("Failed to setup Firebase SDK:", tt), null
```

#### 7. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L138-L139` → after: `L53-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L53-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/170.js#L53-L180) · [Before (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/170.js#L138-L139)

```diff
-       signOut() {
-         this.failPopup(new fe("Signed out of Discord during login")), re.c.removeItem(this.bloxdDiscordRefreshTokenKey)
+       static async setupInternal() {
+         const tt = await Promise.all([ht.e(343), ht.e(342)]).then((() => ht(45352))),
+           pt = await Promise.all([ht.e(343), ht.e(344)]).then((() => ht(45383))),
+           rt = await Promise.all([ht.e(343), ht.e(345)]).then((() => ht(45386))),
+           ft = tt.initializeApp({
+             ...kt,
+             measurementId: Rt.bloxdGa4MeasurementId
+           });
+         (0, Rt.setUpGtag)(), window.gtag("config", Rt.bloxdGa4MeasurementId), (0, Rt.markBloxdGa4Configured)(), (0, At.d)();
+         const Kt = pt.getAnalytics(ft),
+           it = {
+             portal: bt.currentUrl.getSearchParam("portal") || "root",
+             loggedIn: !1
+           };
+         pt.setUserProperties(Kt, it);
+         const qt = rt.initializeAuth(ft, {
+ ... (112 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/171.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/171.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d)

#### 1. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/171.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/171.js#L4-L7)

```diff
-   8738: (ee, Qe, je) => {
-     je.d(Qe, {
-       c: () => Re,
-       e: () => ne
+   9074: (tt, pt, ht) => {
+     ht.r(pt), ht.d(pt, {
+       BloxdDiscordActivitySdk: () => Bt
```

#### 2. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L9-L14` → after: `L8-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L8-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/171.js#L8-L90) · [Before (L9-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/171.js#L9-L14)

```diff
-     var le = je(117);
-     const Me = "AW-16469618203",
-       ae = !(0, le.isMobileApp)();
- 
-     function Re() {
-       ae && window.gtag("config", Me)
+     var Lt = ht(9082),
+       Rt = ht(421),
+       At = ht(723),
+       bt = ht(2169),
+       Ut = ht(1613),
+       Gt = ht(22),
+       et = ht(1432),
+       kt = ht(123),
+       mt = ht(1418),
+       Tt = ht(1460),
+       Ot = ht(2767);
+     const rt = {
+         Minigames: "Playing",
+         Puzzle: "Solving",
+         Escape: "Escaping",
+         Parkour: "Parkouring",
+ ... (67 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L16-L20` → after: `L92-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L92-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/171.js#L92-L115) · [Before (L16-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/171.js#L16-L20)

```diff
- 
-     function ne() {
-       ae && (window.gtag ? window.gtag("event", "conversion", {
-         send_to: `${Me}/ipUBCJKWoJUZEJvcqa09`
-       }) : console.error("window.gtag not defined"))
+     var it = ht(243);
+     class qt {
+       constructor(tt, pt, ht) {
+         this.fetchCount = tt, this.subscribeToCount = pt, this.onChange = ht, this.count = null
+       }
+       async start() {
+         this.subscribeToCount((tt => {
+           this.set(tt)
+         })).catch((tt => {
+           console.error("Failed to follow the Discord Activity's participants:", tt)
+         }));
+         try {
+           const tt = await this.fetchCount();
+           null === this.count && (this.count = tt)
+         } catch (tt) {
+           console.error("Failed to get the Discord Activity's participants:", tt)
+ ... (8 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L22-L43` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/171.js#L117) · [Before (L22-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/171.js#L22-L43)

```diff
-   },
-   8734: (ee, Qe, je) => {
-     je.r(Qe), je.d(Qe, {
-       BloxdFirebaseSdk: () => Ae
-     });
-     var le = je(1395),
-       Me = je(5121),
-       ae = je(8738),
-       Re = je(127),
-       ne = je(117),
-       Ye = je(2060),
-       re = je(2557);
-     const oe = {
-       apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
-       authDomain: "bloxd-ee1aa.firebaseapp.com",
-       projectId: "bloxd-ee1aa",
- ... (6 more removed lines; see GitHub link above)
+     var ot = ht(2280);
```

#### 5. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L45` → after: `L119-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L119-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/171.js#L119-L180) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/171.js#L45)

```diff
-       constructor() {}
+       constructor(tt) {
+         this.discordSdk = tt
+       }
+       async getSkus() {
+         const {
+           skus: tt
+         } = await (0, ot.f)("getSkus", this.discordSdk.commands.getSkus()), pt = Tt.f.get().getCurrentLanguageCode();
+         return tt.map((tt => {
+           let {
+             id: ht,
+             price: Rt
+           } = tt;
+           return {
+             id: ht,
+             displayPrice: Lt.i.formatPrice(Rt, pt)
+           }
+ ... (46 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L48` → after: `L197-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L197-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/171.js#L197-L200) · [Before (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/171.js#L48)

```diff
-           return await Ae.setupInternal()
+           const {
+             enabled: tt
+           } = await (0, ot.f)("encourageHardwareAcceleration", this.discordSdk.commands.encourageHardwareAcceleration());
+           tt || console.warn("Hardware acceleration not enabled in the Discord client")
```

#### 7. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L50-L147` → after: `L202-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L202-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/171.js#L202-L242) · [Before (L50-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/171.js#L50-L147)

```diff
-           return console.error("Failed to setup Firebase SDK:", ee), null
-         }
-       }
-       static async setupInternal() {
-         const ee = await Promise.all([je.e(339), je.e(338)]).then((() => je(44946))),
-           Qe = await Promise.all([je.e(339), je.e(340)]).then((() => je(44970))),
-           we = await Promise.all([je.e(339), je.e(341)]).then((() => je(44973))),
-           fe = ee.initializeApp({
-             ...oe,
-             measurementId: Me.bloxdGa4MeasurementId
-           });
-         (0, Me.setUpGtag)(), window.gtag("config", Me.bloxdGa4MeasurementId), (0, Me.markBloxdGa4Configured)(), (0, ae.c)();
-         const Ne = Qe.getAnalytics(fe),
-           Pe = {
-             portal: Re.currentUrl.getSearchParam("portal") || "root",
-             loggedIn: !1
- ... (82 more removed lines; see GitHub link above)
+           console.error("Failed to encourage hardware acceleration in the Discord client", tt)
+         }
+       }
+       async updateActivityDescription(tt) {
+         const pt = ++this.activityUpdateId,
+           {
+             primary: ht,
+             secondary: Lt
+           } = "homePage" === tt ? {
+             primary: "Chilling in the Main Menu",
+             secondary: void 0
+           } : await Kt();
+         var Rt, At;
+         pt === this.activityUpdateId && (this.presence = {
+           details: ht,
+           state: Lt,
+ ... (25 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L150-L164` → after: `L245-L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L245-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/171.js#L245-L386) · [Before (L150-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/171.js#L150-L164)

```diff
-           async getCurrentUser(ee) {
-             const Qe = me.currentUser;
-             if (Qe) {
-               const {
-                 signInProvider: je
-               } = await Qe.getIdTokenResult(!1);
-               if (je === le.l[ee]) return Qe
-             }
-             const je = (0, re.c)(ee);
-             if (null === je) return null;
-             try {
-               return await Ge(je, "getCurrentUser")
-             } catch (Me) {
-               return console.error(`Failed to get the current ${ee} user from the app:`, Me), null
-             }
+         })).catch((pt => {
+           console.error(`Failed to update Discord activity rich presence with description="${tt}":`, pt)
+         }))
+       }
+       async invite(tt, pt) {
+         try {
+           return await (0, ot.f)("openInviteDialog", this.discordSdk.commands.openInviteDialog()), "dialog"
+         } catch (Lt) {
+           console.log("Discord's invite dialog didn't open, so sharing a link instead:", Lt)
+         }
+         const {
+           success: ht
+         } = await (0, ot.f)("shareLink", this.discordSdk.commands.shareLink({
+           message: pt,
+           custom_id: null !== tt && void 0 !== tt ? tt : void 0
+         }));
+ ... (126 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L166-L180` → after: `L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/171.js#L388) · [Before (L166-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/171.js#L166-L180)

```diff
-           async signOut(ee) {
-             const Qe = (0, re.c)(ee);
-             null !== Qe && Ye.appBridge.request(`${Qe}.signOut`, {}).catch((Qe => {
-               console.error(`Failed to sign out of ${ee} in the app:`, Qe)
-             }));
-             const je = me.currentUser;
-             if (je) {
-               const {
-                 signInProvider: Qe
-               } = await je.getIdTokenResult(!1);
-               Qe === le.l[ee] && await we.signOut(me)
-             }
-           }
-         }
-         return (0, ne.isMobileApp)() ? (await Ye.appBridge.ready, new Fe) : new he
+         })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/172.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/172.js` (40 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413)

#### 1. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L4` → after: `L4-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/172.js#L4-L11) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/172.js#L4)

```diff
-   8742: (ee, Qe, je) => {
+   9082: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => gA,
+       g: () => tL,
+       i: () => ib,
+       j: () => Eh
+     });
+     var Lt = {};
```

#### 2. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L6-L69` → after: `L13-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L13-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/172.js#L13-L141) · [Before (L6-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/172.js#L6-L69)

```diff
-       BloxdDiscordActivitySdk: () => he
-     });
-     var le = je(8746),
-       Me = je(436),
-       ae = je(735),
-       Re = je(2119),
-       ne = je(1624),
-       Ye = je(20),
-       re = je(1432),
-       oe = je(145),
-       Ke = je(1412),
-       ie = je(1474),
-       Ae = je(3828);
-     const we = {
-         Minigames: "Playing",
-         Puzzle: "Solving",
- ... (48 more removed lines; see GitHub link above)
+       e: () => vL,
+       m: () => NL,
+       i: () => yL,
+       n: () => lL,
+       p: () => jL,
+       s: () => mR,
+       z: () => WL,
+       w: () => uL,
+       D: () => rR,
+       E: () => AR,
+       I: () => OR,
+       L: () => XL,
+       N: () => sL,
+       O: () => UR,
+       R: () => kR,
+       V: () => TR,
+ ... (113 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L71-L73` → after: `L143-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L143-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/172.js#L143-L242) · [Before (L71-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/172.js#L71-L73)

```diff
-           if (null !== le) return {
-             verb: null !== (Me = fe[ee]) && void 0 !== Me ? Me : we[le.type],
-             title: await (0, Ke.D)(ie.d.ENGLISH, le.title)
+           return tt ? (pt = ht ? ht + tt : tt, this._events[pt] && bt(this, pt)) : (this._events = new Lt, this._eventsCount = 0), this
+         }, Ut.prototype.off = Ut.prototype.removeListener, Ut.prototype.addListener = Ut.prototype.on, Ut.prefixed = ht, Ut.EventEmitter = Ut, tt.exports = Ut
+       }(Ut)), Ut.exports),
+       mt = At(kt);
+     ! function(tt) {
+       tt.assertEqual = tt => tt, tt.assertIs = function(tt) {}, tt.assertNever = function(tt) {
+         throw new Error
+       }, tt.arrayToEnum = tt => {
+         const pt = {};
+         for (const ht of tt) pt[ht] = ht;
+         return pt
+       }, tt.getValidEnumValues = pt => {
+         const ht = tt.objectKeys(pt).filter((tt => "number" !== typeof pt[pt[tt]])),
+           Lt = {};
+         for (const tt of ht) Lt[tt] = pt[tt];
+         return tt.objectValues(Lt)
+ ... (84 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L75-L89` → after: `L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/172.js#L244) · [Before (L75-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/172.js#L75-L89)

```diff
-           const Re = await (0, Ae.d)(ee);
-           return {
-             verb: null !== (Qe = Re && we[Re.gameCategory]) && void 0 !== Qe ? Qe : je,
-             title: (null === Re || void 0 === Re ? void 0 : Re.name) || "a Custom World"
-           }
-         }(ee.requestedGameNameWithVariation);
-       if ((0, ne.l)(ee)) return {
-         primary: `${Qe} in a Discord World`
-       };
-       const le = `${Qe} in ${je}`;
-       return (0, ae.F)(ee.lobbyName) ? {
-         primary: le
-       } : {
-         primary: le,
-         secondary: `Lobby ${ee.lobbyName}`
+         return Lt(this), ht
```

#### 5. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L91-L107` → after: `L246-L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L246-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/172.js#L246-L265) · [Before (L91-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/172.js#L91-L107)

```diff
-     }
-     var Pe = je(273);
-     class me {
-       constructor(ee, Qe, je) {
-         this.fetchCount = ee, this.subscribeToCount = Qe, this.onChange = je, this.count = null
-       }
-       async start() {
-         this.subscribeToCount((ee => {
-           this.set(ee)
-         })).catch((ee => {
-           console.error("Failed to follow the Discord Activity's participants:", ee)
-         }));
-         try {
-           const ee = await this.fetchCount();
-           null === this.count && (this.count = ee)
-         } catch (ee) {
- ... (1 more removed lines; see GitHub link above)
+       static assert(tt) {
+         if (!(tt instanceof ft)) throw new Error(`Not a ZodError: ${tt}`)
+       }
+       toString() {
+         return this.message
+       }
+       get message() {
+         return JSON.stringify(this.issues, Gt.jsonStringifyReplacer, 2)
+       }
+       get Cm() {
+         return 0 === this.issues.length
+       }
+       flatten() {
+         let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : tt => tt.message;
+         const pt = {},
+           ht = [];
+ ... (4 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L110-L111` → after: `L268-L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L268-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/172.js#L268-L328) · [Before (L110-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/172.js#L110-L111)

```diff
-       getCount() {
-         return this.count
+       get formErrors() {
+         return this.flatten()
+       }
+     }
+     ft.create = tt => new ft(tt);
+     const Kt = (tt, pt) => {
+       let ht;
+       switch (tt.code) {
+         case rt.invalid_type:
+           ht = tt.received === Tt.undefined ? "Required" : `Expected ${tt.expected}, received ${tt.received}`;
+           break;
+         case rt.invalid_literal:
+           ht = `Invalid literal value, expected ${JSON.stringify(tt.expected,Gt.jsonStringifyReplacer)}`;
+           break;
+         case rt.unrecognized_keys:
+           ht = `Unrecognized key(s) in object: ${Gt.joinValues(tt.keys,", ")}`;
+ ... (45 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L113-L114` → after: `L330-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L330-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/172.js#L330-L360) · [Before (L113-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/172.js#L113-L114)

```diff
-       set(ee) {
-         ee !== this.count && (this.count = ee, this.onChange())
+     };
+     let it = Kt;
+ 
+     function qt() {
+       return it
+     }
+     const ot = tt => {
+       const {
+         data: pt,
+         path: ht,
+         errorMaps: Lt,
+         issueData: Rt
+       } = tt, At = [...ht, ...Rt.path || []], bt = {
+         ...Rt,
+         path: At
+       };
+ ... (15 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L119-L120` → after: `L375-L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L375-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/172.js#L375-L376) · [Before (L119-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/172.js#L119-L120)

```diff
-       constructor(ee) {
-         this.discordSdk = ee
+       constructor() {
+         this.value = "valid"
```

#### 9. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L122-L135` → after: `L378-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L378-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/172.js#L378-L379) · [Before (L122-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/172.js#L122-L135)

```diff
-       async getSkus() {
-         const {
-           skus: ee
-         } = await (0, pe.f)("getSkus", this.discordSdk.commands.getSkus()), Qe = ie.h.get().getCurrentLanguageCode();
-         return ee.map((ee => {
-           let {
-             id: je,
-             price: Me
-           } = ee;
-           return {
-             id: je,
-             displayPrice: le.h.formatPrice(Me, Qe)
-           }
-         }))
+       pf() {
+         "valid" === this.value && (this.value = "pf")
```

#### 10. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L137-L138` → after: `L381-L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L381-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/172.js#L381-L382) · [Before (L137-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/172.js#L137-L138)

```diff
-       async getEntitlements() {
-         return (await (0, pe.f)("getEntitlements", this.discordSdk.commands.getEntitlements())).entitlements
+       abort() {
+         "aborted" !== this.value && (this.value = "aborted")
```

#### 11. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L140-L143` → after: `L384-L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L384-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/172.js#L384-L393) · [Before (L140-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/172.js#L140-L143)

```diff
-       startPurchase(ee) {
-         return (0, pe.f)("startPurchase", this.discordSdk.commands.startPurchase({
-           sku_id: ee
-         }))
+       static mergeArray(tt, pt) {
+         const ht = [];
+         for (const Lt of pt) {
+           if ("aborted" === Lt.status) return Yt;
+           "pf" === Lt.status && tt.pf(), ht.push(Lt.value)
+         }
+         return {
+           status: tt.value,
+           value: ht
+         }
```

#### 12. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L145-L148` → after: `L395-L412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L395-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/172.js#L395-L412) · [Before (L145-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/172.js#L145-L148)

```diff
-       async onEntitlementCreated(ee) {
-         const Qe = Qe => {
-           let {
-             entitlement: je
+       static async mergeObjectAsync(tt, pt) {
+         const ht = [];
+         for (const Lt of pt) {
+           const tt = await Lt.key,
+             pt = await Lt.value;
+           ht.push({
+             key: tt,
+             value: pt
+           })
+         }
+         return Qt.mergeObjectSync(tt, ht)
+       }
+       static mergeObjectSync(tt, pt) {
+         const ht = {};
+         for (const Lt of pt) {
+           const {
+ ... (2 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L150-L155` → after: `L414-L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L414-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/172.js#L414-L420) · [Before (L150-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/172.js#L150-L155)

```diff
-           ee(je)
-         };
-         return await (0, pe.f)("subscribe", this.discordSdk.subscribe("ENTITLEMENT_CREATE", Qe)), () => {
-           (0, pe.f)("unsubscribe", this.discordSdk.unsubscribe("ENTITLEMENT_CREATE", Qe)).catch((ee => {
-             console.error("Billing: unsubscribing from Discord's ENTITLEMENT_CREATE failed:", ee)
-           }))
+           if ("aborted" === pt.status) return Yt;
+           if ("aborted" === Rt.status) return Yt;
+           "pf" === pt.status && tt.pf(), "pf" === Rt.status && tt.pf(), "__proto__" === pt.value || "undefined" === typeof Rt.value && !Lt.alwaysSet || (ht[pt.value] = Rt.value)
+         }
+         return {
+           status: tt.value,
+           value: ht
```

#### 14. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L159-L164` → after: `L424-L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L424-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/172.js#L424-L455) · [Before (L159-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/172.js#L159-L164)

```diff
-     var ve = function(ee) {
-         return ee.APPLICATION_COMMANDS = "applications.commands", ee.IDENTIFY = "identify", ee.GUILDS = "guilds", ee.READ_DM_CHANNELS = "dm_channels.read", ee.WRITE_ACTIVITIES = "rpc.activities.write", ee
-       }(ve || {}),
-       Se = function(ee) {
-         return ee[ee.PLAYING = 0] = "PLAYING", ee
-       }(Se || {});
+     const Yt = Object.freeze({
+         status: "aborted"
+       }),
+       Bt = tt => ({
+         status: "pf",
+         value: tt
+       }),
+       Dt = tt => ({
+         status: "valid",
+         value: tt
+       }),
+       Mt = tt => "aborted" === tt.status,
+       Ct = tt => "pf" === tt.status,
+       jt = tt => "valid" === tt.status,
+       lt = tt => "undefined" !== typeof Promise && tt instanceof Promise;
+ 
+ ... (16 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L166-L167` → after: `L457-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L457-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/172.js#L457-L495) · [Before (L166-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/172.js#L166-L167)

```diff
-       constructor(ee) {
-         this.discordSdk = ee, this.guildNameCache = {}, this.startTime = Date.now(), this.cachedAccessToken = null, this.activityUpdateId = 0, this.authenticatedAccessToken = null, this.presence = null, this.participants = new me((async () => {
+       constructor(tt, pt, ht, Lt) {
+         this._cachedPath = [], this.parent = tt, this.data = pt, this._path = ht, this._key = Lt
+       }
+       get path() {
+         return this._cachedPath.length || (this._key instanceof Array ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath
+       }
+     }
+     const gt = (tt, pt) => {
+       if (jt(pt)) return {
+         success: !0,
+         data: pt.value
+       };
+       if (!tt.common.issues.length) throw new Error("Validation failed but no issues detected.");
+       return {
+         success: !1,
+         get error() {
+ ... (23 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L169-L174` → after: `L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/172.js#L497) · [Before (L169-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/172.js#L169-L174)

```diff
-             participants: ee
-           } = await (0, pe.f)("getActivityInstanceConnectedParticipants", this.discordSdk.commands.getActivityInstanceConnectedParticipants());
-           return ee.length
-         }), (ee => (0, pe.f)("subscribe", this.discordSdk.subscribe("ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", (Qe => {
-           let {
-             participants: je
+             message: Ut
```

#### 17. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L176-L202` → after: `L499-L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L499-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/172.js#L499-L529) · [Before (L176-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/172.js#L176-L202)

```diff
-           ee(je.length)
-         })))), (() => {
-           null !== this.presence && null !== this.presence.partyCap && this.sendPresence()
-         })), this.store = void 0, this.store = new ce(ee)
-       }
-       static async setup() {
-         console.log("Setting up Discord SDK with client id", re.c.discordClientID);
-         const ee = new le.c(re.c.discordClientID, {
-           disableConsoleLogOverride: !0
-         });
-         let Qe = !1;
-         setTimeout((() => {
-           Qe || (console.warn("Discord SDK took too long to initialize"), (0, Re.reloadBloxd)())
-         }), 15e3), await ee.ready(), Qe = !0;
-         const je = new he(ee);
-         return je.isMobilePlatform() ? (je.applyDiscordSafeAreaNotch(), window.addEventListener("resize", (() => {
- ... (11 more removed lines; see GitHub link above)
+           return "invalid_enum_value" === pt.code ? {
+             message: null !== Ut && void 0 !== Ut ? Ut : Rt.defaultError
+           } : "undefined" === typeof Rt.data ? {
+             message: null !== (At = null !== Ut && void 0 !== Ut ? Ut : Lt) && void 0 !== At ? At : Rt.defaultError
+           } : "invalid_type" !== pt.code ? {
+             message: Rt.defaultError
+           } : {
+             message: null !== (bt = null !== Ut && void 0 !== Ut ? Ut : ht) && void 0 !== bt ? bt : Rt.defaultError
+           }
+         },
+         description: Rt
+       }
+     }
+     class nt {
+       constructor(tt) {
+         this.spa = this.safeParseAsync, this._def = tt, this.parse = this.parse.bind(this), this.safeParse = this.safeParse.bind(this), this.parseAsync = this.parseAsync.bind(this), this.safeParseAsync = this.safeParseAsync.bind(this), this.spa = this.spa.bind(this), this.refine  … [truncated]
+ ... (15 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L205-L236` → after: `L532-L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L532-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/172.js#L532-L565) · [Before (L205-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/172.js#L205-L236)

```diff
-       async updateActivityDescription(ee) {
-         const Qe = ++this.activityUpdateId,
-           {
-             primary: je,
-             secondary: le
-           } = "homePage" === ee ? {
-             primary: "Chilling in the Main Menu",
-             secondary: void 0
-           } : await Ne();
-         var Me, ae;
-         Qe === this.activityUpdateId && (this.presence = {
-           details: je,
-           state: le,
-           partyCap: (Me = "homePage" === ee, ae = (0, ne.l)((0, ne.d)()), Me || ae ? Pe.b : null)
-         }, await this.sendPresence())
-       }
- ... (16 more removed lines; see GitHub link above)
+       _processInputParams(tt) {
+         return {
+           status: new Qt,
+           ctx: {
+             common: tt.parent.common,
+             data: tt.data,
+             parsedType: Ot(tt.data),
+             schemaErrorMap: this._def.errorMap,
+             path: tt.path,
+             parent: tt.parent
+           }
+         }
+       }
+       _parseSync(tt) {
+         const pt = this._parse(tt);
+         if (lt(pt)) throw new Error("Synchronous parse encountered promise.");
+ ... (18 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L238-L239` → after: `L567-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L567-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/172.js#L567-L590) · [Before (L238-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/172.js#L238-L239)

```diff
-             timestamps: {
-               start: this.startTime
+             path: (null === pt || void 0 === pt ? void 0 : pt.path) || [],
+             schemaErrorMap: this._def.errorMap,
+             parent: null,
+             data: tt,
+             parsedType: Ot(tt)
+           },
+           Rt = this._parseSync({
+             data: tt,
+             path: Lt.path,
+             parent: Lt
+           });
+         return gt(Lt, Rt)
+       }
+       async parseAsync(tt, pt) {
+         const ht = await this.safeParseAsync(tt, pt);
+         if (ht.success) return ht.data;
+ ... (8 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L241-L246` → after: `L592-L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L592-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/172.js#L592-L616) · [Before (L241-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/172.js#L241-L246)

```diff
-             party: null === le ? void 0 : {
-               size: le
-             }
-           }
-         })).catch((Qe => {
-           console.error(`Failed to update Discord activity rich presence with description="${ee}":`, Qe)
+             path: (null === pt || void 0 === pt ? void 0 : pt.path) || [],
+             schemaErrorMap: this._def.errorMap,
+             parent: null,
+             data: tt,
+             parsedType: Ot(tt)
+           },
+           Lt = this._parse({
+             data: tt,
+             path: ht.path,
+             parent: ht
+           }),
+           Rt = await (lt(Lt) ? Lt : Promise.resolve(Lt));
+         return gt(ht, Rt)
+       }
+       refine(tt, pt) {
+         const ht = tt => "string" === typeof pt || "undefined" === typeof pt ? {
+ ... (9 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L249-L251` → after: `L619-L822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L619-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/172.js#L619-L822) · [Before (L249-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/172.js#L249-L251)

```diff
-       async invite(ee, Qe) {
-         try {
-           return await (0, pe.f)("openInviteDialog", this.discordSdk.commands.openInviteDialog()), "dialog"
+       refinement(tt, pt) {
+         return this._refinement(((ht, Lt) => !!tt(ht) || (Lt.addIssue("function" === typeof pt ? pt(ht, Lt) : pt), !1)))
+       }
+       _refinement(tt) {
+         return new Fp({
+           schema: this,
+           typeName: ap.ZodEffects,
+           effect: {
+             type: "refinement",
+             refinement: tt
+           }
+         })
+       }
+       superRefine(tt) {
+         return this._refinement(tt)
+       }
+ ... (188 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L253` → after: `L824-L894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L824-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/172.js#L824-L894) · [Before (L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/172.js#L253)

```diff
-           console.log("Discord's invite dialog didn't open, so sharing a link instead:", le)
+           ht = this._getOrReturnCtx(tt, ht), It(ht, {
+             validation: "url",
+             code: rt.invalid_string,
+             message: Rt.message
+           }), pt.pf()
+         } else if ("regex" === Rt.kind) {
+           Rt.regex.lastIndex = 0;
+           Rt.regex.test(tt.data) || (ht = this._getOrReturnCtx(tt, ht), It(ht, {
+             validation: "regex",
+             code: rt.invalid_string,
+             message: Rt.message
+           }), pt.pf())
+         } else if ("trim" === Rt.kind) tt.data = tt.data.trim();
+         else if ("includes" === Rt.kind) tt.data.includes(Rt.value, Rt.position) || (ht = this._getOrReturnCtx(tt, ht), It(ht, {
+           code: rt.invalid_string,
+           validation: {
+ ... (55 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L263-L264` → after: `L897-L908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L897-L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/172.js#L897-L908) · [Before (L263-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/172.js#L263-L264)

```diff
-       getLaunchCustomId() {
-         return this.discordSdk.customId
+       _regex(tt, pt, ht) {
+         return this.refinement((pt => tt.test(pt)), {
+           validation: pt,
+           code: rt.invalid_string,
+           ...dt.errToObj(ht)
+         })
+       }
+       _addCheck(tt) {
+         return new Lp({
+           ...this._def,
+           checks: [...this._def.checks, tt]
+         })
```

#### 24. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L266-L282` → after: `L910-L914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L910-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/172.js#L910-L914) · [Before (L266-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/172.js#L266-L282)

```diff
-       getCurrentChannelType() {
-         const {
-           channelId: ee,
-           guildId: Qe
-         } = this.getCurrentChannelAndGuild();
-         return null !== Qe ? Me.c.GUILD : null !== ee ? Me.c.DM : null
-       }
-       getRequiredScopeForCurrentChannel() {
-         const ee = this.getCurrentChannelType(),
-           Qe = [ve.APPLICATION_COMMANDS, ve.IDENTIFY, ve.GUILDS, ve.WRITE_ACTIVITIES];
-         switch (ee) {
-           case Me.c.DM:
-           case Me.c.GUILD:
-             return [...Qe];
-           default:
-             throw new Error(`Unknown Discord channel type: ${ee}`)
- ... (1 more removed lines; see GitHub link above)
+       email(tt) {
+         return this._addCheck({
+           kind: "email",
+           ...dt.errToObj(tt)
+         })
```

#### 25. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L284-L288` → after: `L916-L1203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L916-L1203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/172.js#L916-L1203) · [Before (L284-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/172.js#L284-L288)

```diff
-       getCurrentChannelAndGuild() {
-         const {
-           channelId: ee,
-           guildId: Qe
-         } = this.discordSdk;
+       url(tt) {
+         return this._addCheck({
+           kind: "url",
+           ...dt.errToObj(tt)
+         })
+       }
+       emoji(tt) {
+         return this._addCheck({
+           kind: "emoji",
+           ...dt.errToObj(tt)
+         })
+       }
+       uuid(tt) {
+         return this._addCheck({
+           kind: "uuid",
+           ...dt.errToObj(tt)
+ ... (272 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L290-L291` → after: `L1205-L1206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R1205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L1205-L1206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/172.js#L1205-L1206) · [Before (L290-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/172.js#L290-L291)

```diff
-           channelId: null !== ee && void 0 !== ee ? ee : null,
-           guildId: null !== Qe && void 0 !== Qe ? Qe : null
+           status: ht.value,
+           value: tt.data
```

#### 27. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L294-L305` → after: `L1209-L1210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R1209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L1209-L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/172.js#L1209-L1210) · [Before (L294-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/172.js#L294-L305)

```diff
-       async askDiscordUserForAuthorization() {
-         const ee = this.getRequiredScopeForCurrentChannel(),
-           {
-             code: Qe
-           } = await (0, pe.f)("authorize", this.discordSdk.commands.authorize({
-             client_id: re.c.discordClientID,
-             response_type: "code",
-             state: "",
-             prompt: "none",
-             scope: ee
-           }));
-         return Qe
+       gte(tt, pt) {
+         return this.setLimit("min", tt, !0, dt.toString(pt))
```

#### 28. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L307-L308` → after: `L1212-L1213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R1212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L1212-L1213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/172.js#L1212-L1213) · [Before (L307-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/172.js#L307-L308)

```diff
-       getCachedAccessToken() {
-         return this.cachedAccessToken
+       gt(tt, pt) {
+         return this.setLimit("min", tt, !1, dt.toString(pt))
```

#### 29. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L310-L311` → after: `L1215-L1216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R1215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L1215-L1216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/172.js#L1215-L1216) · [Before (L310-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/172.js#L310-L311)

```diff
-       setCachedAccessToken(ee) {
-         this.cachedAccessToken = ee
+       lte(tt, pt) {
+         return this.setLimit("max", tt, !0, dt.toString(pt))
```

#### 30. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L313-L314` → after: `L1218-L1219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R1218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L1218-L1219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/172.js#L1218-L1219) · [Before (L313-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/172.js#L313-L314)

```diff
-       isAuthenticatedWith(ee) {
-         return this.authenticatedAccessToken === ee
+       lt(tt, pt) {
+         return this.setLimit("max", tt, !1, dt.toString(pt))
```

#### 31. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L316-L317` → after: `L1221-L1230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R1221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L1221-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/172.js#L1221-L1230) · [Before (L316-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/172.js#L316-L317)

```diff
-       registerGuild(ee, Qe) {
-         this.guildNameCache[ee] = Qe
+       setLimit(tt, pt, ht, Lt) {
+         return new Ap({
+           ...this._def,
+           checks: [...this._def.checks, {
+             kind: tt,
+             value: pt,
+             inclusive: ht,
+             message: dt.toString(Lt)
+           }]
+         })
```

#### 32. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L319-L324` → after: `L1232-L1236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R1232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L1232-L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/172.js#L1232-L1236) · [Before (L319-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/172.js#L319-L324)

```diff
-       async authenticate(ee) {
-         await (0, pe.f)("authenticate", this.discordSdk.commands.authenticate({
-           access_token: ee
-         }));
-         const Qe = null === this.authenticatedAccessToken;
-         this.authenticatedAccessToken = ee, Qe && this.participants.start().then((() => this.sendPresence()))
+       _addCheck(tt) {
+         return new Ap({
+           ...this._def,
+           checks: [...this._def.checks, tt]
+         })
```

#### 33. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L326-L334` → after: `L1238-L1242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R1238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L1238-L1242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/172.js#L1238-L1242) · [Before (L326-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/172.js#L326-L334)

```diff
-       async getUserLocale() {
-         try {
-           const {
-             locale: ee
-           } = await (0, pe.f)("userSettingsGetLocale", this.discordSdk.commands.userSettingsGetLocale());
-           return ee
-         } catch (ee) {
-           return console.error("Failed to get user locale from Discord:", ee), null
-         }
+       int(tt) {
+         return this._addCheck({
+           kind: "int",
+           message: dt.toString(tt)
+         })
```

#### 34. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L336-L339` → after: `L1244-L1250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R1244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L1244-L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/172.js#L1244-L1250) · [Before (L336-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/172.js#L336-L339)

```diff
-       async getChannelName(ee) {
-         return (0, pe.f)("getChannel", this.discordSdk.commands.getChannel({
-           channel_id: ee
-         })).then((ee => ee.name)).catch((() => "Your Current Discord Chat"))
+       positive(tt) {
+         return this._addCheck({
+           kind: "min",
+           value: 0,
+           inclusive: !1,
+           message: dt.toString(tt)
+         })
```

#### 35. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L341-L346` → after: `L1252-L1257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R1252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L1252-L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/172.js#L1252-L1257) · [Before (L341-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/172.js#L341-L346)

```diff
-       async getDiscordContextFromChannelId(ee) {
-         const Qe = await this.getChannelName(ee);
-         return Me.h.from({
-           type: Me.c.DM,
-           channelId: ee,
-           channelName: Qe
+       negative(tt) {
+         return this._addCheck({
+           kind: "max",
+           value: 0,
+           inclusive: !1,
+           message: dt.toString(tt)
```

#### 36. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L349-L354` → after: `L1260-L1265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R1260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L1260-L1265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/172.js#L1260-L1265) · [Before (L349-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/172.js#L349-L354)

```diff
-       getDiscordContextFromGuildId(ee) {
-         const Qe = this.guildNameCache[ee];
-         return (0, ae.F)(Qe) ? null : Me.d.from({
-           type: Me.c.GUILD,
-           guildId: ee,
-           guildName: Qe
+       nonpositive(tt) {
+         return this._addCheck({
+           kind: "max",
+           value: 0,
+           inclusive: !0,
+           message: dt.toString(tt)
```

#### 37. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L357-L367` → after: `L1268-L1274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R1268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L1268-L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/172.js#L1268-L1274) · [Before (L357-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/172.js#L357-L367)

```diff
-       async getCurrentDiscordContext() {
-         const {
-           channelId: ee,
-           guildId: Qe
-         } = this.getCurrentChannelAndGuild();
-         return null !== Qe ? this.getDiscordContextFromGuildId(Qe) : null !== ee ? this.getDiscordContextFromChannelId(ee) : null
-       }
-       async openExternalLink(ee) {
-         await (0, pe.f)("openExternalLink", this.discordSdk.commands.openExternalLink({
-           url: ee
-         }))
+       nonnegative(tt) {
+         return this._addCheck({
+           kind: "min",
+           value: 0,
+           inclusive: !0,
+           message: dt.toString(tt)
+         })
```

#### 38. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L369-L370` → after: `L1276-L1281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R1276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L1276-L1281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/172.js#L1276-L1281) · [Before (L369-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/172.js#L369-L370)

```diff
-       exit(ee) {
-         console.log("Exiting Discord Activity:", ee), this.discordSdk.close(le.i.CLOSE_NORMAL, ee)
+       multipleOf(tt, pt) {
+         return this._addCheck({
+           kind: "multipleOf",
+           value: tt,
+           message: dt.toString(pt)
+         })
```

#### 39. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L372-L373` → after: `L1283-L1287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R1283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L1283-L1287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/172.js#L1283-L1287) · [Before (L372-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/172.js#L372-L373)

```diff
-       isMobilePlatform() {
-         return this.discordSdk.platform === le.g.MOBILE
+       finite(tt) {
+         return this._addCheck({
+           kind: "finite",
+           message: dt.toString(tt)
+         })
```

#### 40. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L375-L387` → after: `L1289-L1299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R1289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L1289-L1299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/172.js#L1289-L1299) · [Before (L375-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/172.js#L375-L387)

```diff
-       applyDiscordSafeAreaNotch() {
-         const ee = getComputedStyle(document.documentElement),
-           Qe = (Qe, je) => {
-             const le = parseFloat(ee.getPropertyValue(`--discord-safe-area-inset-${Qe}`));
-             return isNaN(le) || 0 === je ? 0 : le / je * 100
-           };
-         Ye.d.set({
-           notchSize: {
-             top: Qe("top", window.innerHeight),
-             right: Math.max(Qe("right", window.innerWidth), 7),
-             bottom: 0,
-             left: Qe("left", window.innerWidth)
-           }
+       safe(tt) {
+         return this._addCheck({
+           kind: "min",
+           inclusive: !0,
+           value: Number.MIN_SAFE_INTEGER,
+           message: dt.toString(tt)
+         })._addCheck({
+           kind: "max",
+           inclusive: !0,
+           value: Number.MAX_SAFE_INTEGER,
+           message: dt.toString(tt)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/173.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/173.js` (27 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e)

#### 1. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L4-L5253` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/173.js#L4-L7) · [Before (L4-L5253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/173.js#L4-L5253)

```diff
-   8746: (ee, Qe, je) => {
-     je.d(Qe, {
-       c: () => qa,
-       g: () => Zj,
-       h: () => fR,
-       i: () => Ej
-     });
-     var le = {};
-     je.r(le), je.d(le, {
-       d: () => Cl,
-       j: () => Hl,
-       g: () => Il,
-       m: () => gl,
-       q: () => Fl,
-       t: () => rM,
-       z: () => Ll,
- ... (5234 more removed lines; see GitHub link above)
+   9084: (tt, pt, ht) => {
+     ht.r(pt), ht.d(pt, {
+       BloxdMsnAccountSdk: () => mt,
+       MsnSdkAdaptor: () => ft
```

#### 2. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L5255-L5409` → after: `L9-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/173.js#L9-L15) · [Before (L5255-L5409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/173.js#L5255-L5409)

```diff
-     const dM = rj({
-         code: VQ(),
-         message: EQ().optional()
-       }),
-       kM = rj({
-         evt: EQ().nullable(),
-         nonce: EQ().nullable(),
-         data: aj().nullable(),
-         cmd: EQ()
-       }).passthrough();
- 
-     function OM(ee) {
-       const Qe = kM.parse(ee);
-       return null != Qe.evt ? Qe.evt === AM ? NM.parse(Qe) : function(ee) {
-         const Qe = ee.evt;
-         if (!(Qe in wM)) throw new Error(`Unrecognized event type ${ee.evt}`);
- ... (139 more removed lines; see GitHub link above)
+     var Lt = ht(1608),
+       Rt = ht(1398),
+       At = ht(5899),
+       bt = ht(723),
+       Ut = ht(2149);
+     const Gt = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
+     let et = null;
```

#### 3. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L5411-L5425` → after: `L17-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L17-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/173.js#L17-L21) · [Before (L5411-L5425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/173.js#L5411-L5425)

```diff
-     function La(ee, Qe, je) {
-       if (ga.randomUUID && !Qe && !ee) return ga.randomUUID();
-       const le = (ee = ee || {}).random ?? ee.rng?.() ?? function() {
-         if (!ta) {
-           if ("undefined" === typeof crypto || !crypto.getRandomValues) throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
-           ta = crypto.getRandomValues.bind(crypto)
-         }
-         return ta(Ba)
-       }();
-       if (le.length < 16) throw new Error("Random bytes length must be >= 16");
-       return le[6] = 15 & le[6] | 64, le[8] = 63 & le[8] | 128,
-         function(ee) {
-           let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-           return (za[ee[Qe + 0]] + za[ee[Qe + 1]] + za[ee[Qe + 2]] + za[ee[Qe + 3]] + "-" + za[ee[Qe + 4]] + za[ee[Qe + 5]] + "-" + za[ee[Qe + 6]] + za[ee[Qe + 7]] + "-" + za[ee[Qe + 8]] + za[ee[Qe + 9]] + "-" + za[ee[Qe + 10]] + za[ee[Qe + 11]] + za[ee[Qe + 12]] + za[ee[Qe + 13] … [truncated]
-         }(le)
+     function kt() {
+       return et ??= async function() {
+         await (0, Rt.b)(Gt, {}, !1);
+         for (let tt = 0; tt < 50 && !window.$msstart; tt++) await (0, bt.R)(100)
+       }(), et
```

#### 4. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L5433-L5558` → after: `L24-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L24-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/173.js#L24-L30) · [Before (L5433-L5558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/173.js#L5433-L5558)

```diff
-       getTransfer(ee) {
-         var Qe;
-         switch (ee.cmd) {
-           case gl.SUBSCRIBE:
-           case gl.UNSUBSCRIBE:
-             return;
-           default:
-             return null !== (Qe = ee.transfer) && void 0 !== Qe ? Qe : void 0
-         }
-       }
-       constructor(ee, Qe) {
-         var je;
-         if (this.sdkVersion = "2.5.0", this.mobileAppVersion = null, this.source = null, this.sourceOrigin = "", this.eventBus = new Ke, this.pendingCommands = new Map, this.sendCommand = ee => {
-             var Qe;
-             if (null == this.source) throw new Error("Attempting to send message before initialization");
-             const je = La();
- ... (110 more removed lines; see GitHub link above)
+       constructor() {}
+       static async setup() {
+         if (null !== (0, Ut.b)()) return new mt;
+         try {
+           await Promise.race([kt(), (0, bt.R)(1e4).then((() => {
+             throw new Error("Not loaded after 10000ms")
+           }))])
```

#### 5. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L5560` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/173.js#L32) · [Before (L5560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/173.js#L5560)

```diff
-           return -1
+           return console.error("MSN Play SDK failed to load, so MSN Play accounts are unavailable:", tt), null
```

#### 6. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L5562-L5578` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/173.js#L34) · [Before (L5562-L5578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/173.js#L5562-L5578)

```diff
-         return -1
-       }
-       handshake() {
-         var ee;
-         const Qe = {
-             v: 1,
-             encoding: "json",
-             client_id: this.clientId,
-             frame_id: this.frameId
-           },
-           je = this.parseMajorMobileVersion();
-         (this.platform === Zj.DESKTOP || je >= 250) && (Qe.sdk_version = this.sdkVersion), null === (ee = this.source) || void 0 === ee || ee.postMessage([Ta.HANDSHAKE, Qe], this.sourceOrigin)
-       }
-       addOnReadyListener() {
-         this.eventBus.once(wM.READY, (() => {
-           this.overrideConsoleLogging(), this.isReady = !0
- ... (1 more removed lines; see GitHub link above)
+         return window.$msstart ? new mt : (console.error("MSN Play SDK script loaded but window.$msstart is missing, so MSN Play accounts are unavailable"), null)
```

#### 7. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L5580-L5606` → after: `L36-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L36-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/173.js#L36-L38) · [Before (L5580-L5606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/173.js#L5580-L5606)

```diff
-       overrideConsoleLogging() {
-         if (this.configuration.disableConsoleLogOverride) return;
-         const ee = (ee, Qe) => {
-           this.commands.captureLog({
-             level: ee,
-             message: Qe
-           })
-         };
-         Fa.forEach((Qe => {
-           ! function(ee, Qe, je) {
-             const le = ee[Qe],
-               Me = ee;
-             le && (ee[Qe] = function() {
-               const ee = [].slice.call(arguments),
-                 ae = "" + ee.join(" ");
-               je(Qe, ae), le.apply(Me, ee)
- ... (11 more removed lines; see GitHub link above)
+       async getSignedInUser() {
+         const tt = (0, Ut.b)();
+         if (null !== tt) return tt;
```

#### 8. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L5608` → after: `L40-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L40-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/173.js#L40-L42) · [Before (L5608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/173.js#L5608)

```diff
-           le = OM(ee)
+           return await Promise.race([window.$msstart.getSignedInUserAsync(), (0, bt.R)(1e4).then((() => {
+             throw new Error("No answer after 10000ms")
+           }))])
```

#### 9. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L5610-L5976` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/173.js#L44) · [Before (L5610-L5976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/173.js#L5610-L5976)

```diff
-           return console.error("Failed to parse", ee), void console.error(Me)
-         }
-         if ("DISPATCH" === le.cmd) this.eventBus.emit(le.evt, le.data);
-         else {
-           if (le.evt === AM) {
-             if (null != le.nonce) return null === (Qe = this.pendingCommands.get(le.nonce)) || void 0 === Qe || Qe.reject(le.data), void this.pendingCommands.delete(le.nonce);
-             this.eventBus.emit("error", new Ga(le.data.code, le.data.message))
-           }
-           if (null == le.nonce) return void console.error("Missing nonce", ee);
-           null === (je = this.pendingCommands.get(le.nonce)) || void 0 === je || je.resolve(le), this.pendingCommands.delete(le.nonce)
-         }
-       }
-       _getSearch() {
-         return "undefined" === typeof window ? "" : window.location.search
-       }
-     }
- ... (351 more removed lines; see GitHub link above)
+           return "USER_NOT_CONSENTED" !== (null === pt || void 0 === pt ? void 0 : pt.code) && console.error("Failed to get the signed-in MSN Play player:", pt), null
```

#### 10. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L5980-L6005` → after: `L47-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/173.js#L47-L49) · [Before (L5980-L6005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/173.js#L5980-L6005)

```diff
-       for (; 0 === Ye[--ne];) Ye.pop();
-       for (; 0 === Ye[0]; Ye.shift()) --le;
-       return Ye[0] ? (Qe.d = Ye, Qe.e = le, Ca ? aR(Qe, Ae) : Qe) : new ie(0)
-     }
- 
-     function nR(ee, Qe, je) {
-       var le, Me = eR(ee),
-         ae = ua(ee.d),
-         Re = ae.length;
-       return Qe ? (je && (le = je - Re) > 0 ? ae = ae.charAt(0) + "." + ae.slice(1) + jR(le) : Re > 1 && (ae = ae.charAt(0) + "." + ae.slice(1)), ae = ae + (Me < 0 ? "e" : "e+") + Me) : Me < 0 ? (ae = "0." + jR(-Me - 1) + ae, je && (le = je - Re) > 0 && (ae += jR(le))) : Me >= Re … [truncated]
-     }
- 
-     function YR(ee, Qe) {
-       if (ee.length > Qe) return ee.length = Qe, !0
-     }
- 
- ... (10 more removed lines; see GitHub link above)
+       async signIn() {
+         var tt;
+         return null !== (tt = (0, Ut.b)()) && void 0 !== tt ? tt : await window.$msstart.signInAsync()
```

#### 11. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L6009-L6243` → after: `L52-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L52-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/173.js#L52-L89) · [Before (L6009-L6243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/173.js#L6009-L6243)

```diff
-     var oR = function ee(Qe) {
-       var je, le, Me;
- 
-       function ae(ee) {
-         var Qe = this;
-         if (!(Qe instanceof ae)) return new ae(ee);
-         if (Qe.constructor = ae, ee instanceof ae) return Qe.s = ee.s, Qe.e = ee.e, void(Qe.d = (ee = ee.d) ? ee.slice() : ee);
-         if ("number" === typeof ee) {
-           if (0 * ee !== 0) throw Error(Ia + ee);
-           if (ee > 0) Qe.s = 1;
-           else {
-             if (!(ee < 0)) return Qe.s = 0, Qe.e = 0, void(Qe.d = [0]);
-             ee = -ee, Qe.s = -1
-           }
-           return ee === ~~ee && ee < 1e7 ? (Qe.e = 0, void(Qe.d = [ee])) : MR(Qe, ee.toString())
-         }
- ... (219 more removed lines; see GitHub link above)
+     const Tt = 20,
+       Ot = {
+         top: [{
+           width: 970,
+           height: 250
+         }, {
+           width: 728,
+           height: 90
+         }, {
+           width: 320,
+           height: 50
+         }],
+         right: [{
+           width: 300,
+           height: 600
+         }, {
+ ... (22 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L6246-L6487` → after: `L92-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L92-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/173.js#L92-L100) · [Before (L6246-L6487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/173.js#L6246-L6487)

```diff
-         exports: {}
-       };
-     wR || (wR = 1, function(ee, Qe) {
-       var je = "__lodash_hash_undefined__",
-         le = 9007199254740991,
-         ae = "[object Arguments]",
-         Re = "[object Array]",
-         ne = "[object Boolean]",
-         Ye = "[object Date]",
-         re = "[object Error]",
-         oe = "[object Function]",
-         Ke = "[object Map]",
-         ie = "[object Number]",
-         Ae = "[object Object]",
-         we = "[object Promise]",
-         fe = "[object RegExp]",
- ... (226 more removed lines; see GitHub link above)
+         leaderboard: {
+           1: ["right", "left"],
+           5: ["top", "left"]
+         },
+         square: {
+           1: []
+         },
+         skyscraper: {
+           2: []
```

#### 13. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L6491-L6493` → after: `L103-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L103-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/173.js#L103-L105) · [Before (L6491-L6493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/173.js#L6491-L6493)

```diff
- 
-       function LQ(ee, Qe) {
-         return ee && zQ(ee, Qe, rj)
+     class ft extends Lt.c {
+       constructor() {
+         super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
```

#### 14. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L6495-L6498` → after: `L107-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L107-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/173.js#L107-L108) · [Before (L6495-L6498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/173.js#L6495-L6498)

```diff
- 
-       function TQ(ee, Qe) {
-         for (var je = 0, le = (Qe = kQ(Qe, ee) ? [Qe] : yQ(Qe)).length; null != ee && je < le;) ee = ee[EQ(Qe[je++])];
-         return je && je == le ? ee : void 0
+       static async setup() {
+         return await kt(), new ft
```

#### 15. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L6500-L6502` → after: `L110-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L110-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/173.js#L110-L111) · [Before (L6500-L6502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/173.js#L6500-L6502)

```diff
- 
-       function UQ(ee, Qe) {
-         return null != ee && Qe in Object(ee)
+       playVideoAd(tt, pt) {
+         this.playVideoOrRewarded("video", tt, tt)
```

#### 16. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L6504-L6587` → after: `L113-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L113-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/173.js#L113-L114) · [Before (L6504-L6587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/173.js#L6504-L6587)

```diff
- 
-       function qQ(ee, Qe, je, le, Me) {
-         return ee === Qe || (null == ee || null == Qe || !Mj(ee) && !aj(Qe) ? ee !== ee && Qe !== Qe : function(ee, Qe, je, le, Me, oe) {
-           var we = ej(ee),
-             pe = ej(Qe),
-             Se = Re,
-             he = Re;
-           we || (Se = (Se = bQ(ee)) == ae ? Ae : Se), pe || (he = (he = bQ(Qe)) == ae ? Ae : he);
-           var Ge = Se == Ae && !se(ee),
-             Fe = he == Ae && !se(Qe),
-             ge = Se == he;
-           if (ge && !Ge) return oe || (oe = new gQ), we || Yj(ee) ? IQ(ee, Qe, je, le, Me, oe) : function(ee, Qe, je, le, Me, ae, Re) {
-             switch (je) {
-               case ve:
-                 if (ee.byteLength != Qe.byteLength || ee.byteOffset != Qe.byteOffset) return !1;
-                 ee = ee.buffer, Qe = Qe.buffer;
- ... (68 more removed lines; see GitHub link above)
+       playRewarded(tt, pt) {
+         this.playVideoOrRewarded("rewarded", tt, pt)
```

#### 17. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L6589-L6592` → after: `L116-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L116-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/173.js#L116-L119) · [Before (L6589-L6592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/173.js#L6589-L6592)

```diff
- 
-       function JQ(ee) {
-         return !(!Mj(ee) || (Qe = ee, Ve && Ve in Qe)) && (jj(ee) || se(ee) ? eQ : te).test(VQ(ee));
-         var Qe
+       canShowBloxdAd(tt) {
+         for (const pt in rt)
+           if (tt.adId in rt[pt]) return !1;
+         return !0
```

#### 18. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L6594-L6636` → after: `L121-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L121-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/173.js#L121-L136) · [Before (L6594-L6636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/173.js#L6594-L6636)

```diff
- 
-       function WQ(ee) {
-         return "function" == typeof ee ? ee : null == ee ? oj : "object" == typeof ee ? ej(ee) ? (Qe = ee[0], je = ee[1], kQ(Qe) && OQ(je) ? XQ(EQ(Qe), je) : function(ee) {
-           var le = function(ee, Qe, je) {
-             var le = null == ee ? void 0 : TQ(ee, Qe);
-             return void 0 === le ? je : le
-           }(ee, Qe);
-           return void 0 === le && le === je ? function(ee, Qe) {
-             return null != ee && function(ee, Qe, je) {
-               Qe = kQ(Qe, ee) ? [Qe] : yQ(Qe);
-               for (var le, Me = -1, ae = Qe.length; ++Me < ae;) {
-                 var Re = EQ(Qe[Me]);
-                 if (!(le = null != ee && je(ee, Re))) break;
-                 ee = ee[Re]
-               }
-               return le || !!(ae = ee ? ee.length : 0) && lj(ae) && dQ(Re, ae) && (ej(ee) || DQ(ee))
- ... (27 more removed lines; see GitHub link above)
+       async renderBanner(tt) {
+         if (null !== this.currentlyShowingBannerPlacement) return void console.log(`AD ${(0,At.e)(tt)}: msn placement is already showing so not requesting`);
+         const pt = rt[tt.adType][tt.adId];
+         if ((0, bt.I)(pt)) return void console.warn(`AD ${(0,At.e)(tt)}: no msn placement is configured for this bloxd placement so not showing any ad`);
+         const ht = [];
+         for (const Lt of pt)
+           for (const tt of Ot[Lt])
+             if (tt.width <= window.innerWidth - 40 && tt.height <= window.innerHeight - 40) {
+               const pt = {
+                 placement: Lt,
+                 width: tt.width,
+                 height: tt.height
+               };
+               if (!ht.some((tt => it(pt, tt)))) {
+                 ht.push(pt);
+                 break
```

#### 19. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L6638-L6697` → after: `L138-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L138-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/173.js#L138-L147) · [Before (L6638-L6697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/173.js#L6638-L6697)

```diff
-               return !0
-             }(je, 0, Qe)
-           }
-         }(ee) : function(ee) {
-           return kQ(ee) ? (Qe = EQ(ee), function(ee) {
-             return null == ee ? void 0 : ee[Qe]
-           }) : function(ee) {
-             return function(Qe) {
-               return TQ(Qe, ee)
-             }
-           }(ee);
-           var Qe
-         }(ee);
-         var Qe, je
-       }
- 
- ... (44 more removed lines; see GitHub link above)
+             } if (ht.length > 0) {
+           console.log(`AD ${(0,At.e)(tt)}: Attempting to show msn units: `, ht);
+           const pt = ht.map((tt => `${tt.placement}:${tt.width}x${tt.height}`));
+           this.currentlyShowingBannerPlacement = {
+             placementId: (0, At.e)(tt),
+             renderPromise: window.$msstart.showDisplayAdsAsync(pt).then((() => {
+               console.log(`AD ${(0,At.e)(tt)}: Successfully request msn banner ad`)
+             })).catch((pt => {
+               console.log(`AD ${(0,At.e)(tt)}: Error while requesting msn banner ad`, pt)
+             }))
```

#### 20. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L6699-L6708` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/173.js#L149) · [Before (L6699-L6708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/173.js#L6699-L6708)

```diff
-         }
-         return ae.delete(ee), ae.delete(Qe), Ke
-       }
- 
-       function HQ(ee, Qe) {
-         var je = ee.__data__;
-         return function(ee) {
-           var Qe = typeof ee;
-           return "string" == Qe || "number" == Qe || "symbol" == Qe || "boolean" == Qe ? "__proto__" !== ee : null === ee
-         }(Qe) ? je["string" == typeof Qe ? "string" : "hash"] : je.map
+         } else console.warn(`AD ${(0,At.e)(tt)}: couldn't find an msn unit that fit screen size`)
```

#### 21. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L6710-L6732` → after: `L151-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/173.js#L151-L152) · [Before (L6710-L6732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/173.js#L6710-L6732)

```diff
- 
-       function sQ(ee, Qe) {
-         var je = function(ee, Qe) {
-           return null == ee ? void 0 : ee[Qe]
-         }(ee, Qe);
-         return JQ(je) ? je : void 0
-       }
-       var bQ = function(ee) {
-         return De.call(ee)
-       };
- 
-       function dQ(ee, Qe) {
-         return !!(Qe = null == Qe ? le : Qe) && ("number" == typeof ee || Be.test(ee)) && ee > -1 && ee % 1 == 0 && ee < Qe
-       }
- 
-       function kQ(ee, Qe) {
- ... (7 more removed lines; see GitHub link above)
+       async clearBanner(tt) {
+         null !== this.currentlyShowingBannerPlacement && (0, At.e)(tt) === this.currentlyShowingBannerPlacement.placementId && (console.log(`AD ${(0,At.e)(tt)}: Attempting to clear msn banner ads for banner`, tt), await this.clearAllBannerAds())
```

#### 22. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L6734-L6784` → after: `L154-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L154-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/173.js#L154-L161) · [Before (L6734-L6784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/173.js#L6734-L6784)

```diff
- 
-       function XQ(ee, Qe) {
-         return function(je) {
-           return null != je && je[ee] === Qe && (void 0 !== Qe || ee in Object(je))
-         }
-       }(YQ && bQ(new YQ(new ArrayBuffer(1))) != ve || rQ && bQ(new rQ) != Ke || oQ && bQ(oQ.resolve()) != we || KQ && bQ(new KQ) != Ne || iQ && bQ(new iQ) != pe) && (bQ = function(ee) {
-         var Qe = De.call(ee),
-           je = Qe == Ae ? ee.constructor : void 0,
-           le = je ? VQ(je) : void 0;
-         if (le) switch (le) {
-           case wQ:
-             return ve;
-           case fQ:
-             return Ke;
-           case NQ:
-             return we;
- ... (35 more removed lines; see GitHub link above)
+       async clearAllBannerAds() {
+         try {
+           if (this.isCurrentlyClearingAllBanners) return;
+           this.isCurrentlyClearingAllBanners = !0, null !== this.currentlyShowingBannerPlacement && await this.currentlyShowingBannerPlacement.renderPromise, await window.$msstart.hideDisplayAdsAsync(), console.log("AD: Successfully cleared all msn banner ads")
+         } catch (tt) {
+           console.log("AD: Error while clearing all msn banner ads", tt)
+         } finally {
+           this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
```

#### 23. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L6788-L6797` → after: `L164-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L164-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/173.js#L164-L166) · [Before (L6788-L6797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/173.js#L6788-L6797)

```diff
- 
-       function uQ(ee, Qe) {
-         if ("function" != typeof ee || Qe && "function" != typeof Qe) throw new TypeError("Expected a function");
-         var je = function() {
-           var le = arguments,
-             Me = Qe ? Qe.apply(this, le) : le[0],
-             ae = je.cache;
-           if (ae.has(Me)) return ae.get(Me);
-           var Re = ee.apply(this, le);
-           return je.cache = ae.set(Me, Re), Re
+       playVideoOrRewarded(tt, pt, ht) {
+         const Lt = pt => {
+           console.error(`AD: Error while playing MSN ${tt} ad: `, pt), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), ht()
```

#### 24. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L6799-L6833` → after: `L168-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L168-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/173.js#L168-L182) · [Before (L6799-L6833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/173.js#L6799-L6833)

```diff
-         return je.cache = new(uQ.Cache || GQ), je
-       }
- 
-       function ZQ(ee, Qe) {
-         return ee === Qe || ee !== ee && Qe !== Qe
-       }
- 
-       function DQ(ee) {
-         return function(ee) {
-           return aj(ee) && Qj(ee)
-         }(ee) && Ze.call(ee, "callee") && (!aQ.call(ee, "callee") || De.call(ee) == ae)
-       }
-       uQ.Cache = GQ;
-       var ej = Array.isArray;
- 
-       function Qj(ee) {
- ... (19 more removed lines; see GitHub link above)
+         if (window.$msstart) {
+           console.log(`AD: Attempting to play MSN ${tt} ad`), document.getElementById("GenericVideoWrapper").style.display = "flex";
+           const ht = async () => {
+             try {
+               const ht = await window.$msstart.loadAdsAsync("rewarded" === tt),
+                 Lt = await window.$msstart.showAdsAsync(ht.instanceId);
+               this.clearAllBannerAds(), await Lt.showAdsCompletedAsync, console.log(`AD: Successfully finished MSN ${tt} ad`), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), pt()
+             } catch (ht) {
+               Lt(ht)
+             }
+           };
+           window.adStartSoPause(null, {
+             preventMovement: !0
+           }), ht()
+         } else Lt(`AD: Can't play MSN ${tt} ad because sdk is not loaded`)
```

#### 25. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L6836-L6837` → after: `L186-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L186-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/173.js#L186-L196) · [Before (L6836-L6837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/173.js#L6836-L6837)

```diff
-       function Rj(ee) {
-         return "symbol" == typeof ee || aj(ee) && De.call(ee) == me
+     function Kt(tt) {
+       let pt, ht;
+       switch (tt.placement) {
+         case "top":
+           pt = (window.innerWidth - tt.width) / 2, ht = Tt;
+           break;
+         case "right":
+           pt = window.innerWidth - tt.width - Tt, ht = window.innerHeight / 2 - tt.height / 2 - 10;
+           break;
+         case "left":
+           pt = Tt, ht = window.innerHeight / 2 - tt.height / 2 - 10
```

#### 26. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L6839-L6846` → after: `L198-L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L198-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/173.js#L198-L202) · [Before (L6839-L6846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/173.js#L6839-L6846)

```diff
-       var nj, Yj = ye ? (nj = ye, function(ee) {
-         return nj(ee)
-       }) : function(ee) {
-         return aj(ee) && lj(ee.length) && !!ze[De.call(ee)]
-       };
- 
-       function rj(ee) {
-         return Qj(ee) ? tQ(ee) : CQ(ee)
+       return {
+         x1: pt,
+         y1: ht,
+         x2: pt + tt.width,
+         y2: ht + tt.height
```

#### 27. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L6849-L6867` → after: `L206-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L206-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/173.js#L206-L210) · [Before (L6849-L6867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/173.js#L6849-L6867)

```diff
-       function oj(ee) {
-         return ee
-       }
-       ee.exports = function(ee, Qe, je) {
-         var le, Me = ej(ee) || Yj(ee);
-         if (Qe = WQ(Qe), null == je)
-           if (Me || Mj(ee)) {
-             var ae = ee.constructor;
-             je = Me ? ej(ee) ? new ae : [] : jj(ae) && Mj(le = lQ(ee)) ? MQ(le) : {}
-           } else je = {};
-         return (Me ? Ie : LQ)(ee, (function(ee, le, Me) {
-           return Qe(je, ee, le, Me)
-         })), je
-       }
-     }(NR, NR.exports));
-     "function" === typeof SuppressedError && SuppressedError;
- ... (3 more removed lines; see GitHub link above)
+     function it(tt, pt) {
+       const ht = Kt(tt),
+         Lt = Kt(pt);
+       return !(ht.x2 <= Lt.x1 || Lt.x2 <= ht.x1 || ht.y2 <= Lt.y1 || Lt.y2 <= ht.y1)
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/174.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/174.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045)

#### 1. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/174.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/174.js#L4)

```diff
-   8754: (ee, Qe, je) => {
+   9093: (tt, pt, ht) => {
```

#### 2. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/174.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/174.js#L6-L7)

```diff
-       BloxdMsnAccountSdk: () => Ke,
-       MsnSdkAdaptor: () => fe
+       GameDistributionSdkAdaptor: () => At
```

#### 3. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L9-L102` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/174.js#L8-L9) · [Before (L9-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/174.js#L9-L102)

```diff
-     var le = je(1622),
-       Me = je(1384),
-       ae = je(5636),
-       Re = je(735),
-       ne = je(2104);
-     const Ye = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
-     let re = null;
- 
-     function oe() {
-       return re ??= async function() {
-         await (0, Me.e)(Ye, {}, !1);
-         for (let ee = 0; ee < 50 && !window.$msstart; ee++) await (0, Re.P)(100)
-       }(), re
-     }
-     class Ke {
-       constructor() {}
- ... (78 more removed lines; see GitHub link above)
+     var Lt = ht(1608),
+       Rt = ht(1398);
```

#### 4. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L104-L105` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/174.js#L11-L12) · [Before (L104-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/174.js#L104-L105)

```diff
-       constructor() {
-         super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
+       constructor(tt) {
+         super(), this.setOnEndCb = tt, this.name = "gamedistribution"
```

#### 5. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L108` → after: `L15-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L15-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/174.js#L15-L53) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/174.js#L108)

```diff
-         return await oe(), new fe
+         let tt;
+         let pt;
+         return window.GD_OPTIONS = {
+           gameId: "b35b336d21654aa5a378480d13ed7225",
+           onEvent: ht => {
+             const Lt = () => {
+               pt && (window.adCompleteSoResume(), pt = !1), tt && (tt(), tt = null)
+             };
+             switch (ht.name) {
+               case "SDK_GAME_START":
+                 console.log("Gamedis SDK_GAME_START"), pt = !1, tt ? (tt(), tt = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
+                 break;
+               case "SDK_GAME_PAUSE":
+                 console.log("Gamedis SDK_GAME_PAUSE"), window.adStartSoPause(null, {
+                   preventMovement: !0
+                 }), pt = !0;
+ ... (23 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L111` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/174.js#L56) · [Before (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/174.js#L111)

```diff
-         this.playVideoOrRewarded("video", ee, ee)
+         this.setOnEndCb(tt), console.log("Requesting gamedis preroll"), window.gdsdk.showAd()
```

#### 7. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L113-L114` → after: `L58-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/174.js#L58-L59) · [Before (L113-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/174.js#L113-L114)

```diff
-       playRewarded(ee, Qe) {
-         this.playVideoOrRewarded("rewarded", ee, Qe)
+       willRequestBanner() {
+         return void 0 !== window.gdsdk.AdType.Display
```

#### 8. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L116-L119` → after: `L61-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L61-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/174.js#L61-L64) · [Before (L116-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/174.js#L116-L119)

```diff
-       canShowBloxdAd(ee) {
-         for (const Qe in we)
-           if (ee.adId in we[Qe]) return !1;
-         return !0
+       renderBanner(tt) {
+         console.log("Getting new gamedis banners"), this.willRequestBanner() ? (console.log("requesting gamedis banner into", document.getElementById(tt.divId)), console.log("Params to window.gdsdk.showAd", window.gdsdk.AdType.Display, tt.divId), window.gdsdk.showAd(window.gdsdk. … [truncated]
+           containerId: tt.divId
+         }).then((() => console.info("showAd(window.gdsdk.AdType.Display) resolved."))).catch((tt => console.info(tt)))) : console.error("window.gdsdk.AdType.Display is undefined")
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/175.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/175.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9)

#### 1. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/175.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/175.js#L4)

```diff
-   8758: (ee, Qe, je) => {
+   9097: (tt, pt, ht) => {
```

#### 2. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/175.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/175.js#L6)

```diff
-       GameDistributionSdkAdaptor: () => ae
+       CoolMathGamesSdkAdaptor: () => At
```

#### 3. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L8-L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/175.js#L8-L9) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/175.js#L8-L9)

```diff
-     var le = je(1622),
-       Me = je(1384);
+     var Lt = ht(1608),
+       Rt = ht(1398);
```

#### 4. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L11-L12` → after: `L11-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L11-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/175.js#L11-L24) · [Before (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/175.js#L11-L12)

```diff
-       constructor(ee) {
-         super(), this.setOnEndCb = ee, this.name = "gamedistribution"
+       constructor() {
+         super(), this.name = "coolmathgames", this.adBreakStartCallback = () => {
+           console.error("adBreakStartCallback not set")
+         }, this.adBreakCompleteCallback = () => {
+           console.error("adBreakCompleteCallback not set")
+         }, document.addEventListener("adBreakStart", this.doAdBreakStart.bind(this)), document.addEventListener("adBreakComplete", this.doAdBreakComplete.bind(this))
+       }
+       doAdBreakStart() {
+         this.adBreakStartCallback();
+         const tt = document.getElementsByClassName("ads-popup");
+         for (const pt of tt) pt instanceof HTMLElement && (pt.style.position = "fixed")
+       }
+       doAdBreakComplete() {
+         this.adBreakCompleteCallback()
```

#### 5. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L15-L53` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/175.js#L27) · [Before (L15-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/175.js#L15-L53)

```diff
-         let ee;
-         let Qe;
-         return window.GD_OPTIONS = {
-           gameId: "b35b336d21654aa5a378480d13ed7225",
-           onEvent: je => {
-             const le = () => {
-               Qe && (window.adCompleteSoResume(), Qe = !1), ee && (ee(), ee = null)
-             };
-             switch (je.name) {
-               case "SDK_GAME_START":
-                 console.log("Gamedis SDK_GAME_START"), Qe = !1, ee ? (ee(), ee = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
-                 break;
-               case "SDK_GAME_PAUSE":
-                 console.log("Gamedis SDK_GAME_PAUSE"), window.adStartSoPause(null, {
-                   preventMovement: !0
-                 }), Qe = !0;
- ... (23 more removed lines; see GitHub link above)
+         return await (0, Rt.b)("https://ajax.googleapis.com/ajax/libs/jquery/3.6.3/jquery.min.js"), await (0, Rt.b)("https://www.coolmathgames.com/sites/default/files/cmg-ads.js"), new At
```

#### 6. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L56` → after: `L30-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L30-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/175.js#L30-L36) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/175.js#L56)

```diff
-         this.setOnEndCb(ee), console.log("Requesting gamedis preroll"), window.gdsdk.showAd()
+         this.adBreakStartCallback = () => {
+           console.log("CoolMathGames adBreak Started"), window.adStartSoPause(null, {
+             preventMovement: !0
+           })
+         }, this.adBreakCompleteCallback = () => {
+           console.log("CoolMathGames adBreak Complete"), window.adCompleteSoResume(), tt()
+         }, window.hasOwnProperty("cmgAdBreak") && window.cmgAdBreak()
```

#### 7. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L58-L59` → after: `L38-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L38-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/175.js#L38-L43) · [Before (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/175.js#L58-L59)

```diff
-       willRequestBanner() {
-         return void 0 !== window.gdsdk.AdType.Display
+       onGameplayStart() {
+         try {
+           window.parent.cmgGameEvent("start")
+         } catch {
+           console.log("Couldn't access cmgGameEvent on parent")
+         }
```

#### 8. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L61-L64` → after: `L45-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L45-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/175.js#L45-L51) · [Before (L61-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/175.js#L61-L64)

```diff
-       renderBanner(ee) {
-         console.log("Getting new gamedis banners"), this.willRequestBanner() ? (console.log("requesting gamedis banner into", document.getElementById(ee.divId)), console.log("Params to window.gdsdk.showAd", window.gdsdk.AdType.Display, ee.divId), window.gdsdk.showAd(window.gdsdk. … [truncated]
-           containerId: ee.divId
-         }).then((() => console.info("showAd(window.gdsdk.AdType.Display) resolved."))).catch((ee => console.info(ee)))) : console.error("window.gdsdk.AdType.Display is undefined")
+       onGameplayStop() {}
+       onGameEntered() {
+         try {
+           window.parent.cmgGameEvent("start")
+         } catch {
+           console.log("Couldn't access cmgGameEvent on parent")
+         }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/176.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/176.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c)

#### 1. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/176.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/176.js#L4)

```diff
-   8766: (ee, Qe, je) => {
+   9099: (tt, pt, ht) => {
```

#### 2. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/176.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/176.js#L6)

```diff
-       CoolMathGamesSdkAdaptor: () => ae
+       AdMobSdkAdaptor: () => Dt
```

#### 3. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L8-L9` → after: `L8-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L8-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/176.js#L8-L104) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/176.js#L8-L9)

```diff
-     var le = je(1622),
-       Me = je(1384);
+     var Lt = ht(1608),
+       Rt = ht(22),
+       At = ht(6639),
+       bt = ht(2102),
+       Ut = ht(2132),
+       Gt = ht(856),
+       et = ht(1801),
+       kt = ht(1815),
+       mt = ht(1809);
+ 
+     function Tt(tt, pt, ht) {
+       try {
+         (0, kt.reportClientAnalyticsEvent)({
+           type: "milestone",
+           milestone: tt,
+           durationMs: (0, mt.e)(pt, Gt.U),
+ ... (81 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L11-L24` → after: `L106-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L106-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/176.js#L106-L115) · [Before (L11-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/176.js#L11-L24)

```diff
-       constructor() {
-         super(), this.name = "coolmathgames", this.adBreakStartCallback = () => {
-           console.error("adBreakStartCallback not set")
-         }, this.adBreakCompleteCallback = () => {
-           console.error("adBreakCompleteCallback not set")
-         }, document.addEventListener("adBreakStart", this.doAdBreakStart.bind(this)), document.addEventListener("adBreakComplete", this.doAdBreakComplete.bind(this))
-       }
-       doAdBreakStart() {
-         this.adBreakStartCallback();
-         const ee = document.getElementsByClassName("ads-popup");
-         for (const Qe of ee) Qe instanceof HTMLElement && (Qe.style.position = "fixed")
-       }
-       doAdBreakComplete() {
-         this.adBreakCompleteCallback()
+       constructor(tt) {
+         super(), this.name = "admob", this.bannerAutoRefresh = "alwaysOn", this.adUnitIds = void 0, this.bannerPlacementByBloxdId = new Map, this.bannerFirstResponseSeen = new Set, this.fullScreenAdsInFlight = 0, this.adUnitIds = Bt[tt], bt.appBridge.on("ads.bannerStatus", (tt => … [truncated]
+           let {
+             placementId: pt,
+             shown: ht,
+             error: Lt
+           } = tt;
+           const Rt = !this.bannerFirstResponseSeen.has(pt);
+           this.bannerFirstResponseSeen.add(pt), Rt ? ((0, Yt.k)(ht), ht ? console.log(`AD ${pt}: AdMob banner loaded`) : console.warn(`AD ${pt}: AdMob banner failed to load: ${Lt}`)) : ht || console.warn(`AD ${pt}: AdMob banner refresh failed: ${Lt}`)
+         }))
```

#### 5. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L27` → after: `L118-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L118-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/176.js#L118-L147) · [Before (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/176.js#L27)

```diff
-         return await (0, Me.e)("https://ajax.googleapis.com/ajax/libs/jquery/3.6.3/jquery.min.js"), await (0, Me.e)("https://www.coolmathgames.com/sites/default/files/cmg-ads.js"), new ae
+         const tt = "mobileIos" === ot.siteUsed ? "mobileIos" : "mobileAndroid";
+         return console.log(`AD: AdMobSDK initialised for ${tt}`), new Dt(tt)
+       }
+       muteGameDuring(tt) {
+         return this.fullScreenAdsInFlight++, Rt.b.set({
+           soundOnFromAd: !1
+         }), tt.finally((() => {
+           this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && (Rt.b.set({
+             soundOnFromAd: !0
+           }), At.b.recoverAudio())
+         }))
+       }
+       playRewarded(tt, pt) {
+         const ht = this.adUnitIds.rewarded,
+           Lt = bt.appBridge.request("ads.showRewarded", {
+             placementId: ht
+ ... (14 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L30-L53` → after: `L150-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L150-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/176.js#L150-L195) · [Before (L30-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/176.js#L30-L53)

```diff
-         this.adBreakStartCallback = () => {
-           console.log("CoolMathGames adBreak Started"), window.adStartSoPause(null, {
-             preventMovement: !0
-           })
-         }, this.adBreakCompleteCallback = () => {
-           console.log("CoolMathGames adBreak Complete"), window.adCompleteSoResume(), ee()
-         }, window.hasOwnProperty("cmgAdBreak") && window.cmgAdBreak()
-       }
-       onGameplayStart() {
-         try {
-           window.parent.cmgGameEvent("start")
-         } catch {
-           console.log("Couldn't access cmgGameEvent on parent")
-         }
-       }
-       onGameplayStop() {}
- ... (8 more removed lines; see GitHub link above)
+         const ht = this.adUnitIds.interstitial,
+           Lt = bt.appBridge.request("ads.showInterstitial", {
+             placementId: ht
+           });
+         it(pt, "ads.showInterstitial", Lt, this.muteGameDuring(Lt).then((() => {
+           tt()
+         }), (pt => {
+           console.warn(`AD ${ht}: AdMob interstitial failed:`, pt), tt()
+         })), (tt => {
+           let {
+             shown: pt
+           } = tt;
+           return pt ? "shown" : "not_shown"
+         }))
+       }
+       renderBanner(tt) {
+ ... (30 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/177.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/177.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046)

#### 1. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/177.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/177.js#L4)

```diff
-   8774: (ee, Qe, je) => {
+   9111: (tt, pt, ht) => {
```

#### 2. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/177.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/177.js#L6)

```diff
-       AdMobSdkAdaptor: () => Ge
+       AdsenseForGamesSdkAdaptor: () => At
```

#### 3. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L8-L104` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/177.js#L8-L9) · [Before (L8-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/177.js#L8-L104)

```diff
-     var le = je(1622),
-       Me = je(20),
-       ae = je(6330),
-       Re = je(2060),
-       ne = je(2086),
-       Ye = je(856),
-       re = je(1823),
-       oe = je(1834),
-       Ke = je(1832);
- 
-     function ie(ee, Qe, je) {
-       try {
-         (0, oe.reportClientAnalyticsEvent)({
-           type: "milestone",
-           milestone: ee,
-           durationMs: (0, Ke.c)(Qe, Ye.Q),
- ... (81 more removed lines; see GitHub link above)
+     var Lt = ht(1608),
+       Rt = ht(1398);
```

#### 4. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L106-L115` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/177.js#L11-L12) · [Before (L106-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/177.js#L106-L115)

```diff
-       constructor(ee) {
-         super(), this.name = "admob", this.bannerAutoRefresh = "alwaysOn", this.adUnitIds = void 0, this.bannerPlacementByBloxdId = new Map, this.bannerFirstResponseSeen = new Set, this.fullScreenAdsInFlight = 0, this.adUnitIds = he[ee], Re.appBridge.on("ads.bannerStatus", (ee => … [truncated]
-           let {
-             placementId: Qe,
-             shown: je,
-             error: le
-           } = ee;
-           const Me = !this.bannerFirstResponseSeen.has(Qe);
-           this.bannerFirstResponseSeen.add(Qe), Me ? ((0, Se.k)(je), je ? console.log(`AD ${Qe}: AdMob banner loaded`) : console.warn(`AD ${Qe}: AdMob banner failed to load: ${le}`)) : je || console.warn(`AD ${Qe}: AdMob banner refresh failed: ${le}`)
-         }))
+       constructor() {
+         super(), this.name = "adsense"
```

#### 5. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L118-L147` → after: `L15-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L15-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/177.js#L15-L27) · [Before (L118-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/177.js#L118-L147)

```diff
-         const ee = "mobileIos" === pe.siteUsed ? "mobileIos" : "mobileAndroid";
-         return console.log(`AD: AdMobSDK initialised for ${ee}`), new Ge(ee)
-       }
-       muteGameDuring(ee) {
-         return this.fullScreenAdsInFlight++, Me.d.set({
-           soundOnFromAd: !1
-         }), ee.finally((() => {
-           this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && (Me.d.set({
-             soundOnFromAd: !0
-           }), ae.c.recoverAudio())
-         }))
-       }
-       playRewarded(ee, Qe) {
-         const je = this.adUnitIds.rewarded,
-           le = Re.appBridge.request("ads.showRewarded", {
-             placementId: je
- ... (14 more removed lines; see GitHub link above)
+         return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(tt) {
+           window.adsbygoogle.push(tt)
+         }, window.adConfig({
+           preloadAdBreaks: "on",
+           sound: "on",
+           onReady: () => {
+             console.log("adsense for games ready")
+           }
+         }), await (0, Rt.b)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
+           "data-ad-client": "ca-pub-5991928098122027",
+           "data-ad-frequency-hint": "120s",
+           type: "text/javascript"
+         }), console.log("Loaded adsense for games"), new At
```

#### 6. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L150-L183` → after: `L30-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L30-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/177.js#L30-L48) · [Before (L150-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/177.js#L150-L183)

```diff
-         const je = this.adUnitIds.interstitial,
-           le = Re.appBridge.request("ads.showInterstitial", {
-             placementId: je
-           });
-         Pe(Qe, "ads.showInterstitial", le, this.muteGameDuring(le).then((() => {
-           ee()
-         }), (Qe => {
-           console.warn(`AD ${je}: AdMob interstitial failed:`, Qe), ee()
-         })), (ee => {
-           let {
-             shown: Qe
-           } = ee;
-           return Qe ? "shown" : "not_shown"
-         }))
-       }
-       renderBanner(ee) {
- ... (18 more removed lines; see GitHub link above)
+         console.log("playPreroll requested");
+         let ht = !1;
+         const Lt = setTimeout((() => {
+           console.log("Calling onEnd from timeout - window.adBreak did not respond after 3 seconds"), ht = !0, tt()
+         }), 3e3);
+         window.adBreak({
+           type: "video_start" === pt ? "start" : "next",
+           name: pt,
+           beforeAd: () => {
+             console.log("beforeAd called"), clearTimeout(Lt), window.adStartSoPause(null, {
+               preventMovement: !0
+             })
+           },
+           afterAd: () => {
+             console.log("afterAd called"), window.adCompleteSoResume()
+           },
+ ... (3 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/178.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/178.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2)

#### 1. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/178.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/178.js#L4)

```diff
-   8787: (ee, Qe, je) => {
+   9117: (tt, pt, ht) => {
```

#### 2. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/178.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/178.js#L6)

```diff
-       AdsenseForGamesSdkAdaptor: () => ae
+       AditudeSdkAdaptor: () => bt
```

#### 3. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L8-L9` → after: `L8-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/178.js#L8-L13) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/178.js#L8-L9)

```diff
-     var le = je(1622),
-       Me = je(1384);
+     var Lt = ht(1608),
+       Rt = ht(1398);
+     const At = {
+       video: "pb-slot-interstitial-video",
+       rewarded: "pb-slot-rewarded-video"
+     };
```

#### 4. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L12` → after: `L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/178.js#L16) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/178.js#L12)

```diff
-         super(), this.name = "adsense"
+         super(), this.name = "aditude"
```

#### 5. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L15-L27` → after: `L19-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L19-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/178.js#L19-L21) · [Before (L15-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/178.js#L15-L27)

```diff
-         return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(ee) {
-           window.adsbygoogle.push(ee)
-         }, window.adConfig({
-           preloadAdBreaks: "on",
-           sound: "on",
-           onReady: () => {
-             console.log("adsense for games ready")
-           }
-         }), await (0, Me.e)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
-           "data-ad-client": "ca-pub-5991928098122027",
-           "data-ad-frequency-hint": "120s",
-           type: "text/javascript"
-         }), console.log("Loaded adsense for games"), new ae
+         return window.tude = window.tude || {
+           cmd: []
+         }, await (0, Rt.b)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new bt
```

#### 6. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L30` → after: `L24-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L24-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/178.js#L24-L42) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/178.js#L30)

```diff
-         console.log("playPreroll requested");
+         this.playVideoOrRewarded("video", tt, tt)
+       }
+       playRewarded(tt, pt) {
+         this.playVideoOrRewarded("rewarded", tt, pt)
+       }
+       renderBanner(tt) {
+         const pt = this.getBaseDivId(tt.adId, tt.width, tt.height);
+         window.tude.cmd.push((function() {
+           window.tude.refreshAdsViaDivMappings([{
+             divId: tt.divId,
+             baseDivId: pt
+           }])
+         }))
+       }
+       getBaseDivId(tt, pt, ht) {
+         return `pb-slot-bloxdio-${pt}-${ht}${tt>1?`-${tt}`:""}`
+ ... (3 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L32-L41` → after: `L44-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/178.js#L44-L45) · [Before (L32-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/178.js#L32-L41)

```diff
-         const le = setTimeout((() => {
-           console.log("Calling onEnd from timeout - window.adBreak did not respond after 3 seconds"), je = !0, ee()
-         }), 3e3);
-         window.adBreak({
-           type: "video_start" === Qe ? "start" : "next",
-           name: Qe,
-           beforeAd: () => {
-             console.log("beforeAd called"), clearTimeout(le), window.adStartSoPause(null, {
-               preventMovement: !0
-             })
+         const bt = () => {
+             document.getElementById("GenericVideoWrapper").style.display = "none", Rt = !0
```

#### 8. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L43-L47` → after: `L47-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L47-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/178.js#L47-L76) · [Before (L43-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/178.js#L43-L47)

```diff
-           afterAd: () => {
-             console.log("afterAd called"), window.adCompleteSoResume()
-           },
-           adBreakDone: Qe => {
-             console.log("adBreakDone called", Qe), clearTimeout(le), je || (console.log("Haven't called onEnd yet, calling it from adBreakDone."), ee())
+           Ut = (tt, pt) => {
+             console.error(`AD: Error while playing Aditude video ad: ${tt}:`, pt), bt(), ht()
+           };
+         if (console.log(`AD: Requesting Aditude ${tt} ad`), void 0 === (null === (Lt = window.tude) || void 0 === Lt ? void 0 : Lt.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${tt} ad playing`), void Ut("Aditude ad lib not loaded", null);
+         document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
+           console.log("AD: Inside Aditude window.tude.cmd.push");
+           try {
+             window.tude.requestInstreamPlayer({
+               code: At[tt],
+               divId: "GenericVideoInner",
+               mode: "adOnly"
+             }).then((ht => {
+               console.log("AD: Inside Aditude window.tude.requestInstreamPlayer.then"), ht.on("playerClose", ((ht, Lt) => {
+                 console.log("AD: Inside Aditude player.on playerClose"), console.log(`AD: Successfully finished Aditude ${tt} ad`), bt(), pt()
+               })).on("adPrefetchError", ((tt, pt) => {
+                 console.log("AD: Inside Aditude player.on adPrefetchError"), Ut("Prefetch error", pt)
+ ... (14 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L49` → after: `L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/178.js#L78) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/178.js#L49)

```diff
-         })
+         }))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/179.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/179.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14)

#### 1. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L4-L80` → after: `L5-L3008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L5-L3008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/179.js#L5-L3008) · [Before (L4-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/179.js#L4-L80)

```diff
-   8790: (ee, Qe, je) => {
-     je.r(Qe), je.d(Qe, {
-       AditudeSdkAdaptor: () => Re
-     });
-     var le = je(1622),
-       Me = je(1384);
-     const ae = {
-       video: "pb-slot-interstitial-video",
-       rewarded: "pb-slot-rewarded-video"
-     };
-     class Re extends le.c {
-       constructor() {
-         super(), this.name = "aditude"
-       }
-       static async setup() {
-         return window.tude = window.tude || {
- ... (61 more removed lines; see GitHub link above)
+   9139: (tt, pt, ht) => {
+     var Lt = ht(9141);
+     pt.c = {
+       prefix: Lt.prefix,
+       iconName: Lt.iconName,
+       icon: [Lt.width, Lt.height, Lt.aliases, Lt.unicode, Lt.svgPathData]
+     }, pt.g = pt.c, Lt.prefix, Lt.iconName, Lt.width, Lt.height, Lt.aliases, Lt.unicode, Lt.svgPathData, Lt.aliases
+   },
+   9145: (tt, pt) => {
+     var ht = "alarm-clock",
+       Lt = [9200],
+       Rt = "f34e",
+       At = "M504.4 132.5c-4.5 10.5-18.4 9.8-24.9 .4-27.8-40-66.1-72.2-111-92.6-10.4-4.7-13.7-18.3-4.1-24.6 15-9.9 33-15.7 52.3-15.7 52.6 0 95.2 42.6 95.2 95.2 0 13.2-2.7 25.8-7.6 37.3zm-471.9 .4c-6.5 9.4-20.5 10.1-24.9-.4-4.9-11.5-7.6-24.1-7.6-37.3 0-52.6 42.6-95.2 95.2-95.2 19.3 … [truncated]
+     pt.e = {
+       prefix: "fas",
+       iconName: ht,
+ ... (2988 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/180.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/180.js` (55 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19)

#### 1. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L5-L6` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/180.js#L4-L8) · [Before (L5-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/180.js#L5-L6)

```diff
-   8825: (ee, Qe, je) => {
-     var le = je(8828);
+   10762: (tt, pt) => {
+     var ht = "youtube",
+       Lt = [61802],
+       Rt = "f167",
+       At = "M549.7 124.1C543.5 100.4 524.9 81.8 501.4 75.5 458.9 64 288.1 64 288.1 64S117.3 64 74.7 75.5C51.2 81.8 32.7 100.4 26.4 124.1 15 167 15 256.4 15 256.4s0 89.4 11.4 132.3c6.3 23.6 24.8 41.5 48.3 47.8 42.6 11.5 213.4 11.5 213.4 11.5s170.8 0 213.4-11.5c23.5-6.3 42-24.2 48. … [truncated]
```

#### 2. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L8-L2538` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/180.js#L10) · [Before (L8-L2538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/180.js#L8-L2538)

```diff
-       prefix: le.prefix,
-       iconName: le.iconName,
-       icon: [le.width, le.height, le.aliases, le.unicode, le.svgPathData]
-     }, Qe.h = Qe.d, le.prefix, le.iconName, le.width, le.height, le.aliases, le.unicode, le.svgPathData, le.aliases
-   },
-   8833: (ee, Qe) => {
-     var je = "alarm-clock",
-       le = [9200],
-       Me = "f34e",
-       ae = "M504.4 132.5c-4.5 10.5-18.4 9.8-24.9 .4-27.8-40-66.1-72.2-111-92.6-10.4-4.7-13.7-18.3-4.1-24.6 15-9.9 33-15.7 52.3-15.7 52.6 0 95.2 42.6 95.2 95.2 0 13.2-2.7 25.8-7.6 37.3zm-471.9 .4c-6.5 9.4-20.5 10.1-24.9-.4-4.9-11.5-7.6-24.1-7.6-37.3 0-52.6 42.6-95.2 95.2-95.2 19.3 … [truncated]
-     Qe.b = {
-       prefix: "fas",
-       iconName: je,
-       icon: [512, 512, le, Me, ae]
-     }, Qe.d = Qe.b
-   },
- ... (2515 more removed lines; see GitHub link above)
+       prefix: "fab",
```

#### 3. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2540-L2541` → after: `L12-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/180.js#L12-L13) · [Before (L2540-L2541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/180.js#L2540-L2541)

```diff
-       icon: [512, 512, le, Me, ae]
-     }, Qe.d = Qe.c
+       icon: [576, 512, Lt, Rt, At]
+     }, pt.f = pt.d
```

#### 4. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2543-L2547` → after: `L15-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L15-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/180.js#L15-L19) · [Before (L2543-L2547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/180.js#L2543-L2547)

```diff
-   10117: (ee, Qe) => {
-     var je = "thumbs-up",
-       le = [128077, 61575],
-       Me = "f164",
-       ae = "M80 160c17.7 0 32 14.3 32 32l0 256c0 17.7-14.3 32-32 32l-48 0c-17.7 0-32-14.3-32-32L0 192c0-17.7 14.3-32 32-32l48 0zM270.6 16C297.9 16 320 38.1 320 65.4l0 4.2c0 6.8-1.3 13.6-3.8 19.9L288 160 448 160c26.5 0 48 21.5 48 48 0 19.7-11.9 36.6-28.9 44 17 7.4 28.9 24.3 28.9 4 … [truncated]
+   39833: (tt, pt) => {
+     var ht = "anchor",
+       Lt = [9875],
+       Rt = "f13d",
+       At = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
```

#### 5. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2563-L2571` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/180.js#L24) · [Before (L2563-L2571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/180.js#L2563-L2571)

```diff
-     }, Qe.h = Qe.d
-   },
-   10128: (ee, Qe, je) => {
-     var le = je(10130);
-     Qe.b = {
-       prefix: le.prefix,
-       iconName: le.iconName,
-       icon: [le.width, le.height, le.aliases, le.unicode, le.svgPathData]
-     }, Qe.d = Qe.b, le.prefix, le.iconName, le.width, le.height, le.aliases, le.unicode, le.svgPathData, le.aliases
+     }, pt.h = pt.e
```

#### 6. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2573` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/180.js#L26) · [Before (L2573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/180.js#L2573)

```diff
-   10130: (ee, Qe) => {
+   9298: (tt, pt) => {
```

#### 7. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2577-L2580` → after: `L30-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L30-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/180.js#L30-L33) · [Before (L2577-L2580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/180.js#L2577-L2580)

```diff
-     var je = "trash-can",
-       le = [61460, "trash-alt"],
-       Me = "f2ed",
-       ae = "M136.7 5.9C141.1-7.2 153.3-16 167.1-16l113.9 0c13.8 0 26 8.8 30.4 21.9L320 32 416 32c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64S14.3 32 32 32l96 0 8.7-26.1zM32 144l384 0 0 304c0 35.3-28.7 64-64 64L96 512c-35.3 0-64-28.7-64-64l0-304zm88 64c-13.3 0-24 … [truncated]
+     var ht = "bolt",
+       Lt = [9889, "zap"],
+       Rt = "f0e7",
+       At = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
```

#### 8. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2585` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/180.js#L38) · [Before (L2585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/180.js#L2585)

```diff
-     }, Qe.faTrashCan = Qe.definition, Qe.prefix = "fas", Qe.iconName = je, Qe.width = 448, Qe.height = 512, Qe.ligatures = le, Qe.unicode = Me, Qe.svgPathData = ae, Qe.aliases = le
+     }, pt.faBolt = pt.definition, pt.prefix = "fas", pt.iconName = ht, pt.width = 448, pt.height = 512, pt.ligatures = Lt, pt.unicode = Rt, pt.svgPathData = At, pt.aliases = Lt
```

#### 9. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2587-L2591` → after: `L40-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L40-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/180.js#L40-L44) · [Before (L2587-L2591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/180.js#L2587-L2591)

```diff
-   10133: (ee, Qe) => {
-     var je = "tree-christmas",
-       le = [127876],
-       Me = "f7db",
-       ae = "M403.8 170.2l1.8 2.6c3.7 6.2 4.2 13.9 1 20.6-3.6 7.6-11.3 12.5-19.7 12.5l-27.8 0 91.2 106.6c6.1 7.1 7.5 17.1 3.6 25.6-3.9 8.5-12.5 14-21.8 14l-53 0 103.2 120.4 2.1 2.8c4.3 6.8 5 15.4 1.5 22.8-3.9 8.5-12.5 14-21.8 14L48 512c-9.4 0-17.9-5.5-21.8-14-3.9-8.5-2.5-18.5 3.6- … [truncated]
+   9393: (tt, pt) => {
+     var ht = "circle",
+       Lt = [128308, 128309, 128992, 128993, 128994, 128995, 128996, 9679, 9898, 9899, 11044, 61708, 61915],
+       Rt = "f111",
+       At = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z";
```

#### 10. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2596-L2610` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/180.js#L49) · [Before (L2596-L2610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/180.js#L2596-L2610)

```diff
-     }, Qe.h = Qe.d
-   },
-   9294: (ee, Qe) => {
-     Object.defineProperty(Qe, "__esModule", {
-       value: !0
-     });
-     var je = "triangle-exclamation",
-       le = [9888, "exclamation-triangle", "warning"],
-       Me = "f071",
-       ae = "M256 0c14.7 0 28.2 8.1 35.2 21l216 400c6.7 12.4 6.4 27.4-.8 39.5S486.1 480 472 480L40 480c-14.1 0-27.2-7.4-34.4-19.5s-7.5-27.1-.8-39.5l216-400c7-12.9 20.5-21 35.2-21zm0 352a32 32 0 1 0 0 64 32 32 0 1 0 0-64zm0-192c-18.2 0-32.7 15.5-31.4 33.7l7.4 104c.9 12.5 11.4 22.3  … [truncated]
-     Qe.definition = {
-       prefix: "fas",
-       iconName: je,
-       icon: [512, 512, le, Me, ae]
-     }, Qe.faTriangleExclamation = Qe.definition, Qe.prefix = "fas", Qe.iconName = je, Qe.width = 512, Qe.height = 512, Qe.ligatures = le, Qe.unicode = Me, Qe.svgPathData = ae, Qe.aliases = le
+     }, pt.g = pt.d
```

#### 11. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2612-L2616` → after: `L51-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L51-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/180.js#L51-L55) · [Before (L2612-L2616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/180.js#L2612-L2616)

```diff
-   10142: (ee, Qe) => {
-     var je = "trophy",
-       le = [127942],
-       Me = "f091",
-       ae = "M144.3 0l224 0c26.5 0 48.1 21.8 47.1 48.2-.2 5.3-.4 10.6-.7 15.8l49.6 0c26.1 0 49.1 21.6 47.1 49.8-7.5 103.7-60.5 160.7-118 190.5-15.8 8.2-31.9 14.3-47.2 18.8-20.2 28.6-41.2 43.7-57.9 51.8l0 73.1 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14 … [truncated]
+   39840: (tt, pt) => {
+     var ht = "cloud",
+       Lt = [9729],
+       Rt = "f0c2",
+       At = "M0 336c0 79.5 64.5 144 144 144l304 0c70.7 0 128-57.3 128-128 0-51.6-30.5-96.1-74.5-116.3 6.7-13.1 10.5-28 10.5-43.7 0-53-43-96-96-96-17.7 0-34.2 4.8-48.4 13.1-24.1-45.8-72.2-77.1-127.6-77.1-79.5 0-144 64.5-144 144 0 8 .7 15.9 1.9 23.5-56.9 19.2-97.9 73.1-97.9 136.5z";
```

#### 12. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2620-L2621` → after: `L59-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L59-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/180.js#L59-L60) · [Before (L2620-L2621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/180.js#L2620-L2621)

```diff
-       icon: [512, 512, le, Me, ae]
-     }, Qe.e = Qe.d
+       icon: [576, 512, Lt, Rt, At]
+     }, pt.h = pt.d
```

#### 13. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2623-L2628` → after: `L62-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L62-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/180.js#L62-L67) · [Before (L2623-L2628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/180.js#L2623-L2628)

```diff
-   10144: (ee, Qe) => {
-     var je = "truck",
-       le = [128666, 9951],
-       Me = "f0d1",
-       ae = "M0 96C0 60.7 28.7 32 64 32l288 0c35.3 0 64 28.7 64 64l0 32 50.7 0c17 0 33.3 6.7 45.3 18.7L557.3 192c12 12 18.7 28.3 18.7 45.3L576 384c0 35.3-28.7 64-64 64l-3.3 0c-10.4 36.9-44.4 64-84.7 64s-74.2-27.1-84.7-64l-102.6 0c-10.4 36.9-44.4 64-84.7 64s-74.2-27.1-84.7-64L64 44 … [truncated]
-     Qe.e = {
+   39849: (tt, pt) => {
+     var ht = "club",
+       Lt = [9827],
+       Rt = "f327",
+       At = "M380 160.1c2.6-10.2 4-21 4-32.1 0-70.7-57.3-128-128-128S128 57.3 128 128c0 11.1 1.4 21.8 4 32.1-1.3 0-2.7-.1-4-.1-70.7 0-128 57.3-128 128S57.3 416 128 416c38.2 0 72.5-16.8 96-43.3l0 75.3-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l128 0c17.7 0 32-14.3 32-32s-14.3-32-32-3 … [truncated]
+     pt.b = {
```

#### 14. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2631-L2632` → after: `L70-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L70-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/180.js#L70-L71) · [Before (L2631-L2632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/180.js#L2631-L2632)

```diff
-       icon: [576, 512, le, Me, ae]
-     }, Qe.f = Qe.e
+       icon: [512, 512, Lt, Rt, At]
+     }, pt.f = pt.b
```

#### 15. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2634-L2639` → after: `L73-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L73-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/180.js#L73-L78) · [Before (L2634-L2639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/180.js#L2634-L2639)

```diff
-   10146: (ee, Qe) => {
-     var je = "up-from-bracket",
-       le = [],
-       Me = "e590",
-       ae = "M241 7c-9.4-9.4-24.6-9.4-33.9 0L63 151c-6.9 6.9-8.9 17.2-5.2 26.2S70.3 192 80 192l80 0 0 112c0 26.5 21.5 48 48 48l32 0c26.5 0 48-21.5 48-48l0-112 80 0c9.7 0 18.5-5.8 22.2-14.8s1.7-19.3-5.2-26.2L241 7zM64 352c0-17.7-14.3-32-32-32S0 334.3 0 352l0 64c0 53 43 96 96 96l256 … [truncated]
-     Qe.e = {
+   39856: (tt, pt) => {
+     var ht = "diamond",
+       Lt = [9830],
+       Rt = "f219",
+       At = "M17 215L215 17C225.9 6.1 240.6 0 256 0s30.1 6.1 41 17L495 215c10.9 10.9 17 25.6 17 41s-6.1 30.1-17 41L297 495c-10.9 10.9-25.6 17-41 17s-30.1-6.1-41-17L17 297C6.1 286.1 0 271.4 0 256s6.1-30.1 17-41z";
+     pt.c = {
```

#### 16. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2642-L2643` → after: `L81-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/180.js#L81-L82) · [Before (L2642-L2643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/180.js#L2642-L2643)

```diff
-       icon: [448, 512, le, Me, ae]
-     }, Qe.f = Qe.e
+       icon: [512, 512, Lt, Rt, At]
+     }, pt.d = pt.c
```

#### 17. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2645-L2649` → after: `L84-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L84-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/180.js#L84-L88) · [Before (L2645-L2649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/180.js#L2645-L2649)

```diff
-   10151: (ee, Qe) => {
-     var je = "upload",
-       le = [],
-       Me = "f093",
-       ae = "M256 109.3L256 320c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-210.7-41.4 41.4c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3l96-96c12.5-12.5 32.8-12.5 45.3 0l96 96c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L256 109.3zM224 400c44.2 0 80-35.8 80-80l80 0c35.3 0 64 28.7 64 64 … [truncated]
+   9748: (tt, pt) => {
+     var ht = "flag",
+       Lt = [127988, 61725],
+       Rt = "f024",
+       At = "M64 32C64 14.3 49.7 0 32 0S0 14.3 0 32L0 480c0 17.7 14.3 32 32 32s32-14.3 32-32l0-121.6 62.7-18.8c41.9-12.6 87.1-8.7 126.2 10.9 42.7 21.4 92.5 24 137.2 7.2l37.1-13.9c12.5-4.7 20.8-16.6 20.8-30l0-247.7c0-23-24.2-38-44.8-27.7l-11.8 5.9c-44.9 22.5-97.8 22.5-142.8 0-36.4- … [truncated]
```

#### 18. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2656-L2661` → after: `L95-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L95-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/180.js#L95-L100) · [Before (L2656-L2661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/180.js#L2656-L2661)

```diff
-   10155: (ee, Qe) => {
-     var je = "user",
-       le = [128100, 62144, 62470, "user-alt", "user-large"],
-       Me = "f007",
-       ae = "M224 248a120 120 0 1 0 0-240 120 120 0 1 0 0 240zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l356.6 0c16.4 0 29.7-13.3 29.7-29.7 0-98.5-79.8-178.3-178.3-178.3l-59.4 0z";
-     Qe.e = {
+   9876: (tt, pt) => {
+     var ht = "heart",
+       Lt = [128153, 128154, 128155, 128156, 128420, 129293, 129294, 129505, 9829, 10084, 61578],
+       Rt = "f004",
+       At = "M241 87.1l15 20.7 15-20.7C296 52.5 336.2 32 378.9 32 452.4 32 512 91.6 512 165.1l0 2.6c0 112.2-139.9 242.5-212.9 298.2-12.4 9.4-27.6 14.1-43.1 14.1s-30.8-4.6-43.1-14.1C139.9 410.2 0 279.9 0 167.7l0-2.6C0 91.6 59.6 32 133.1 32 175.8 32 216 52.5 241 87.1z";
+     pt.d = {
```

#### 19. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2664-L2665` → after: `L103-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L103-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/180.js#L103-L104) · [Before (L2664-L2665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/180.js#L2664-L2665)

```diff
-       icon: [448, 512, le, Me, ae]
-     }, Qe.h = Qe.e
+       icon: [512, 512, Lt, Rt, At]
+     }, pt.e = pt.d
```

#### 20. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2667-L2672` → after: `L106-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L106-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/180.js#L106-L111) · [Before (L2667-L2672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/180.js#L2667-L2672)

```diff
-   10159: (ee, Qe) => {
-     var je = "user-astronaut",
-       le = [],
-       Me = "f4fb",
-       ae = "M224 336c74.6 0 138.4-46.4 164-112l4 0c13.3 0 24-10.7 24-24l0-80c0-13.3-10.7-24-24-24l-4 0C362.4 30.4 298.6-16 224-16S85.6 30.4 60 96l-4 0c-13.3 0-24 10.7-24 24l0 80c0 13.3 10.7 24 24 24l4 0c25.6 65.6 89.4 112 164 112zM208 80l32 0c53 0 96 43 96 96s-43 96-96 96l-32 0c- … [truncated]
-     Qe.c = {
+   39862: (tt, pt) => {
+     var ht = "hexagon",
+       Lt = [11043],
+       Rt = "f312",
+       At = "M33.5 220.3c-12.7 22.2-12.7 49.4 0 71.5l96.2 168.1c12.8 22.4 36.7 36.2 62.5 36.2l191.6 0c25.8 0 49.7-13.8 62.5-36.2l96.2-168.1c12.7-22.2 12.7-49.4 0-71.5L446.3 52.2C433.5 29.8 409.6 16 383.8 16L192.2 16c-25.8 0-49.7 13.8-62.5 36.2L33.5 220.3z";
+     pt.e = {
```

#### 21. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2675-L2676` → after: `L114-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/180.js#L114-L115) · [Before (L2675-L2676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/180.js#L2675-L2676)

```diff
-       icon: [448, 512, le, Me, ae]
-     }, Qe.d = Qe.c
+       icon: [576, 512, Lt, Rt, At]
+     }, pt.f = pt.e
```

#### 22. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2678-L2682` → after: `L117-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L117-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/180.js#L117-L121) · [Before (L2678-L2682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/180.js#L2678-L2682)

```diff
-   10167: (ee, Qe) => {
-     var je = "user-check",
-       le = [],
-       Me = "f4fc",
-       ae = "M286 304c98.5 0 178.3 79.8 178.3 178.3 0 16.4-13.3 29.7-29.7 29.7L78 512c-16.4 0-29.7-13.3-29.7-29.7 0-98.5 79.8-178.3 178.3-178.3l59.4 0zM585.7 105.9c7.8-10.7 22.8-13.1 33.5-5.3s13.1 22.8 5.3 33.5L522.1 274.9c-4.2 5.7-10.7 9.4-17.7 9.8s-14-2.2-18.9-7.3l-46.4-48c-9.2- … [truncated]
+   10083: (tt, pt) => {
+     var ht = "moon",
+       Lt = [127769, 9214],
+       Rt = "f186",
+       At = "M256 0C114.6 0 0 114.6 0 256S114.6 512 256 512c68.8 0 131.3-27.2 177.3-71.4 7.3-7 9.4-17.9 5.3-27.1s-13.7-14.9-23.8-14.1c-4.9 .4-9.8 .6-14.8 .6-101.6 0-184-82.4-184-184 0-72.1 41.5-134.6 102.1-164.8 9.1-4.5 14.3-14.3 13.1-24.4S322.6 8.5 312.7 6.3C294.4 2.2 275.4 0 256 … [truncated]
```

#### 23. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2686-L2687` → after: `L125-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/180.js#L125-L126) · [Before (L2686-L2687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/180.js#L2686-L2687)

```diff
-       icon: [640, 512, le, Me, ae]
-     }, Qe.g = Qe.d
+       icon: [512, 512, Lt, Rt, At]
+     }, pt.h = pt.d
```

#### 24. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2689-L2690` → after: `L128-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L128-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/180.js#L128-L129) · [Before (L2689-L2690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/180.js#L2689-L2690)

```diff
-   10175: (ee, Qe) => {
-     var je = "user-clock",
+   10171: (tt, pt) => {
+     var ht = "person-military-pointing",
```

#### 25. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2692-L2694` → after: `L131-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L131-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/180.js#L131-L133) · [Before (L2692-L2694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/180.js#L2692-L2694)

```diff
-       Me = "f4fd",
-       ae = "M224 8a120 120 0 1 1 0 240 120 120 0 1 1 0-240zM194.3 304l59.4 0c3.9 0 7.9 .1 11.8 .4-16.2 28.2-25.5 60.8-25.5 95.6 0 41.8 13.4 80.5 36 112L45.7 512C29.3 512 16 498.7 16 482.3 16 383.8 95.8 304 194.3 304zM288 400a144 144 0 1 1 288 0 144 144 0 1 1 -288 0zm144-80c-8.8 0 … [truncated]
-     Qe.e = {
+       Rt = "e54a",
+       At = "M214.9 14.1C202 15.2 192 26 192 39 192 52.8 203.2 64 217 64l151 0c8.8 0 16-7.2 16-16l0-30.6C384 8 376 .7 366.7 1.4L214.9 14.1zM208 112c0 44.2 35.8 80 80 80s80-35.8 80-80c0-5.5-.6-10.8-1.6-16L209.6 96c-1 5.2-1.6 10.5-1.6 16zM40 224c-22.1 0-40 17.9-40 40s17.9 40 40 40l1 … [truncated]
+     pt.b = {
```

#### 26. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2697-L2706` → after: `L136-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L136-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/180.js#L136-L137) · [Before (L2697-L2706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/180.js#L2697-L2706)

```diff
-       icon: [576, 512, le, Me, ae]
-     }, Qe.h = Qe.e
-   },
-   10178: (ee, Qe, je) => {
-     var le = je(10185);
-     Qe.e = {
-       prefix: le.prefix,
-       iconName: le.iconName,
-       icon: [le.width, le.height, le.aliases, le.unicode, le.svgPathData]
-     }, Qe.f = Qe.e, le.prefix, le.iconName, le.width, le.height, le.aliases, le.unicode, le.svgPathData, le.aliases
+       icon: [512, 512, Lt, Rt, At]
+     }, pt.f = pt.b
```

#### 27. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2708` → after: `L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/180.js#L139) · [Before (L2708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/180.js#L2708)

```diff
-   10185: (ee, Qe) => {
+   9141: (tt, pt) => {
```

#### 28. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2712-L2715` → after: `L143-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L143-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/180.js#L143-L145) · [Before (L2712-L2715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/180.js#L2712-L2715)

```diff
-     var je = "user-group",
-       le = [128101, "user-friends"],
-       Me = "f500",
-       ae = "M64 128a112 112 0 1 1 224 0 112 112 0 1 1 -224 0zM0 464c0-97.2 78.8-176 176-176s176 78.8 176 176l0 6c0 23.2-18.8 42-42 42L42 512c-23.2 0-42-18.8-42-42l0-6zM432 64a96 96 0 1 1 0 192 96 96 0 1 1 0-192zm0 240c79.5 0 144 64.5 144 144l0 22.4c0 23-18.6 41.6-41.6 41.6l-144.8 … [truncated]
+     var ht = "plus",
+       Lt = [10133, 61543, "add"],
+       Rt = "M256 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 160-160 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0 0 160c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160 160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-160 0 0-160z";
```

#### 29. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2719-L2720` → after: `L149-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L149-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/180.js#L149-L150) · [Before (L2719-L2720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/180.js#L2719-L2720)

```diff
-       icon: [576, 512, le, Me, ae]
-     }, Qe.faUserGroup = Qe.definition, Qe.prefix = "fas", Qe.iconName = je, Qe.width = 576, Qe.height = 512, Qe.ligatures = le, Qe.unicode = Me, Qe.svgPathData = ae, Qe.aliases = le
+       icon: [448, 512, Lt, "2b", Rt]
+     }, pt.faPlus = pt.definition, pt.prefix = "fas", pt.iconName = ht, pt.width = 448, pt.height = 512, pt.ligatures = Lt, pt.unicode = "2b", pt.svgPathData = Rt, pt.aliases = Lt
```

#### 30. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2722-L2730` → after: `L152-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L152-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/180.js#L152-L157) · [Before (L2722-L2730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/180.js#L2722-L2730)

```diff
-   10191: (ee, Qe) => {
-     Object.defineProperty(Qe, "__esModule", {
-       value: !0
-     });
-     var je = "user-group-crown",
-       le = ["users-crown"],
-       Me = "f6a5",
-       ae = "M240 128c0 35.3-28.7 64-64 64s-64-28.7-64-64l128 0zM64 25.9L64 128c0 61.9 50.1 112 112 112s112-50.1 112-112l0-102.1c0-11.9-12.5-19.6-23.2-14.3L234.3 26.8c-6.2 3.1-13.6 1.9-18.5-3L187.3-4.7c-6.2-6.2-16.4-6.2-22.6 0L136.2 23.8c-4.9 4.9-12.3 6.1-18.5 3L87.2 11.6C76.5 6.3 … [truncated]
-     Qe.definition = {
+   10367: (tt, pt) => {
+     var ht = "snowflake",
+       Lt = [10052, 10054],
+       Rt = "f2dc",
+       At = "M288.2 0c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 62.1-15-15c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l49 49 0 70.6-61.2-35.3-17.9-66.9c-3.4-12.8-16.6-20.4-29.4-17S95.3 98 98.7 110.8l5.5 20.5-53.7-31C35.2 91.5 15.6 96.7 6.8 112s-3.6 34.9 11.7 43.7l53.7 31-20.5 5.5c-12.8  … [truncated]
+     pt.e = {
```

#### 31. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2733-L2734` → after: `L160-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L160-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/180.js#L160-L161) · [Before (L2733-L2734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/180.js#L2733-L2734)

```diff
-       icon: [576, 512, le, Me, ae]
-     }, Qe.faUserGroupCrown = Qe.definition, Qe.prefix = "fas", Qe.iconName = je, Qe.width = 576, Qe.height = 512, Qe.ligatures = le, Qe.unicode = Me, Qe.svgPathData = ae, Qe.aliases = le
+       icon: [512, 512, Lt, Rt, At]
+     }, pt.i = pt.e
```

#### 32. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2736-L2740` → after: `L163-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L163-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/180.js#L163-L167) · [Before (L2736-L2740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/180.js#L2736-L2740)

```diff
-   10194: (ee, Qe) => {
-     var je = "user-magnifying-glass",
-       le = [],
-       Me = "e5c5",
-       ae = "M224 248c20.9 0 40.5-5.3 57.7-14.7 10.7-12.2 23.2-22.9 37.1-31.6 15.8-20.3 25.2-45.9 25.2-73.6 0-66.3-53.7-120-120-120S104 61.7 104 128 157.7 248 224 248zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l356.6 0c.6 0 1.1 0 1.7 0-90.9-2.1-164-76.5-164-168 … [truncated]
+   39865: (tt, pt) => {
+     var ht = "spade",
+       Lt = [9824],
+       Rt = "f2f4",
+       At = "M220.6 14.9C230.1 5.3 243 0 256.5 0s26.4 5.3 35.9 14.9L475 197.5c50 50 50 131 0 181s-131 50-181 0l-5.5-5.5 0 75 32 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-128 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l32 0 0-75-5.5 5.5c-50 50-131 50-181 0s-50-131 0-181L220.6 14.9z";
```

#### 33. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2744-L2745` → after: `L171-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L171-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/180.js#L171-L172) · [Before (L2744-L2745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/180.js#L2744-L2745)

```diff
-       icon: [576, 512, le, Me, ae]
-     }, Qe.h = Qe.d
+       icon: [512, 512, Lt, Rt, At]
+     }, pt.f = pt.d
```

#### 34. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2747-L2748` → after: `L174-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L174-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/180.js#L174-L175) · [Before (L2747-L2748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/180.js#L2747-L2748)

```diff
-   10198: (ee, Qe) => {
-     var je = "user-minus",
+   10377: (tt, pt) => {
+     var ht = "sparkle",
```

#### 35. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2750-L2752` → after: `L177-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L177-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/180.js#L177-L179) · [Before (L2750-L2752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/180.js#L2750-L2752)

```diff
-       Me = "f503",
-       ae = "M285.7 304c98.5 0 178.3 79.8 178.3 178.3 0 16.4-13.3 29.7-29.7 29.7L77.7 512C61.3 512 48 498.7 48 482.3 48 383.8 127.8 304 226.3 304l59.4 0zM256 248a120 120 0 1 1 0-240 120 120 0 1 1 0 240zm344-96c13.3 0 24 10.7 24 24s-10.7 24-24 24l-144 0c-13.3 0-24-10.7-24-24s10.7-2 … [truncated]
-     Qe.b = {
+       Rt = "e5d6",
+       At = "M278.5 15.6C275 6.2 266 0 256 0s-19 6.2-22.5 15.6L174.2 174.2 15.6 233.5C6.2 237 0 246 0 256s6.2 19 15.6 22.5l158.6 59.4 59.4 158.6C237 505.8 246 512 256 512s19-6.2 22.5-15.6l59.4-158.6 158.6-59.4C505.8 275 512 266 512 256s-6.2-19-15.6-22.5L337.8 174.2 278.5 15.6z";
+     pt.c = {
```

#### 36. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2755-L2756` → after: `L182-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L182-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/180.js#L182-L183) · [Before (L2755-L2756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/180.js#L2755-L2756)

```diff
-       icon: [640, 512, le, Me, ae]
-     }, Qe.c = Qe.b
+       icon: [512, 512, Lt, Rt, At]
+     }, pt.e = pt.c
```

#### 37. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2758-L2762` → after: `L185-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L185-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/180.js#L185-L189) · [Before (L2758-L2762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/180.js#L2758-L2762)

```diff
-   10202: (ee, Qe) => {
-     var je = "user-plus",
-       le = [],
-       Me = "f234",
-       ae = "M285.7 304c98.5 0 178.3 79.8 178.3 178.3 0 16.4-13.3 29.7-29.7 29.7L77.7 512C61.3 512 48 498.7 48 482.3 48 383.8 127.8 304 226.3 304l59.4 0zM528 80c13.3 0 24 10.7 24 24l0 48 48 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-48 0 0 48c0 13.3-10.7 24-24 24s-24-10.7-24-24l0-48-4 … [truncated]
+   39870: (tt, pt) => {
+     var ht = "square",
+       Lt = [9632, 9723, 9724, 61590],
+       Rt = "f0c8",
+       At = "M64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96C0 60.7 28.7 32 64 32z";
```

#### 38. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2778-L2789` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/180.js#L194) · [Before (L2778-L2789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/180.js#L2778-L2789)

```diff
-     }, Qe.h = Qe.e
-   },
-   10207: (ee, Qe) => {
-     var je = "user-slash",
-       le = [62714, "user-alt-slash", "user-large-slash"],
-       Me = "f506",
-       ae = "M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9L311.5 245.7c55-10.9 96.5-59.5 96.5-117.7 0-66.3-53.7-120-120-120-58.2 0-106.8 41.5-117.7 96.5L41-24.9zM235.6 305.4C147.9 316.6 80 391.5 80 482.3 80 498.7 93.3 512 109.7 512 … [truncated]
-     Qe.d = {
-       prefix: "fas",
-       iconName: je,
-       icon: [576, 512, le, Me, ae]
-     }, Qe.h = Qe.d
+     }, pt.c = pt.b
```

#### 39. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2791-L2796` → after: `L196-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L196-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/180.js#L196-L201) · [Before (L2791-L2796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/180.js#L2791-L2796)

```diff
-   10214: (ee, Qe) => {
-     var je = "user-unlock",
-       le = [],
-       Me = "e058",
-       ae = "M224 248a120 120 0 1 0 0-240 120 120 0 1 0 0 240zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l259.6 0c-.9-5.2-1.3-10.6-1.3-16.1l0-96c0-28.5 12.4-54 32-71.5l0-4.3c-24.6-12.8-52.6-20.1-82.3-20.1l-59.4 0zM496 304l48 0c0-44.2-35.8-80-80-80s-80 35.8-80 8 … [truncated]
-     Qe.b = {
+   10396: (tt, pt) => {
+     var ht = "star",
+       Lt = [11088, 61446],
+       Rt = "f005",
+       At = "M309.5-18.9c-4.1-8-12.4-13.1-21.4-13.1s-17.3 5.1-21.4 13.1L193.1 125.3 33.2 150.7c-8.9 1.4-16.3 7.7-19.1 16.3s-.5 18 5.8 24.4l114.4 114.5-25.2 159.9c-1.4 8.9 2.3 17.9 9.6 23.2s16.9 6.1 25 2L288.1 417.6 432.4 491c8 4.1 17.7 3.3 25-2s11-14.2 9.6-23.2L441.7 305.9 556.1 1 … [truncated]
+     pt.e = {
```

#### 40. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2800-L2808` → after: `L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/180.js#L205) · [Before (L2800-L2808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/180.js#L2800-L2808)

```diff
-     }, Qe.e = Qe.b
-   },
-   10220: (ee, Qe, je) => {
-     var le = je(10191);
-     Qe.d = {
-       prefix: le.prefix,
-       iconName: le.iconName,
-       icon: [le.width, le.height, le.aliases, le.unicode, le.svgPathData]
-     }, Qe.h = Qe.d, le.prefix, le.iconName, le.width, le.height, le.aliases, le.unicode, le.svgPathData, le.aliases
+     }, pt.i = pt.e
```

#### 41. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2810-L2814` → after: `L207-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L207-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/180.js#L207-L210) · [Before (L2810-L2814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/180.js#L2810-L2814)

```diff
-   10227: (ee, Qe) => {
-     var je = "users-gear",
-       le = ["users-cog"],
-       Me = "f509",
-       ae = "M320 224a104 104 0 1 0 0-208 104 104 0 1 0 0 208zM96 232a72 72 0 1 0 0-144 72 72 0 1 0 0 144zM0 416l0 32c0 17.7 14.3 32 32 32l86.7 0c-4.3-9.8-6.7-20.6-6.7-32l0-16c0-53.2 20-101.8 52.9-138.6-11.7-3.5-24.1-5.4-36.9-5.4-70.7 0-128 57.3-128 128zM616 160a72 72 0 1 0 -144 0 … [truncated]
+   39875: (tt, pt) => {
+     var ht = [9728],
+       Lt = "f185",
+       Rt = "M288-32c8.4 0 16.3 4.4 20.6 11.7L364.1 72.3 468.9 46c8.2-2 16.9 .4 22.8 6.3S500 67 498 75.1l-26.3 104.7 92.7 55.5c7.2 4.3 11.7 12.2 11.7 20.6s-4.4 16.3-11.7 20.6L471.7 332.1 498 436.8c2 8.2-.4 16.9-6.3 22.8S477 468 468.9 466l-104.7-26.3-55.5 92.7c-4.3 7.2-12.2 11.7-20 … [truncated]
```

#### 42. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2817-L2831` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/180.js#L213) · [Before (L2817-L2831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/180.js#L2817-L2831)

```diff
-       iconName: je,
-       icon: [640, 512, le, Me, ae]
-     }, Qe.h = Qe.e
-   },
-   10230: (ee, Qe) => {
-     Object.defineProperty(Qe, "__esModule", {
-       value: !0
-     });
-     var je = "video",
-       le = ["video-camera"],
-       Me = "f03d",
-       ae = "M96 64c-35.3 0-64 28.7-64 64l0 256c0 35.3 28.7 64 64 64l256 0c35.3 0 64-28.7 64-64l0-256c0-35.3-28.7-64-64-64L96 64zM464 336l73.5 58.8c4.2 3.4 9.4 5.2 14.8 5.2 13.1 0 23.7-10.6 23.7-23.7l0-240.6c0-13.1-10.6-23.7-23.7-23.7-5.4 0-10.6 1.8-14.8 5.2L464 176 464 336z";
-     Qe.definition = {
-       prefix: "fas",
-       iconName: je,
+       iconName: "sun",
```

#### 43. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2833-L2841` → after: `L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/180.js#L215) · [Before (L2833-L2841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/180.js#L2833-L2841)

```diff
-     }, Qe.faVideo = Qe.definition, Qe.prefix = "fas", Qe.iconName = je, Qe.width = 576, Qe.height = 512, Qe.ligatures = le, Qe.unicode = Me, Qe.svgPathData = ae, Qe.aliases = le
-   },
-   10236: (ee, Qe, je) => {
-     var le = je(10230);
-     Qe.d = {
-       prefix: le.prefix,
-       iconName: le.iconName,
-       icon: [le.width, le.height, le.aliases, le.unicode, le.svgPathData]
-     }, Qe.h = Qe.d, le.prefix, le.iconName, le.width, le.height, le.aliases, le.unicode, le.svgPathData, le.aliases
+     }, pt.g = pt.e
```

#### 44. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2843-L2851` → after: `L217-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L217-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/180.js#L217-L222) · [Before (L2843-L2851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/180.js#L2843-L2851)

```diff
-   10239: (ee, Qe) => {
-     Object.defineProperty(Qe, "__esModule", {
-       value: !0
-     });
-     var je = "volume",
-       le = [128265, "volume-medium"],
-       Me = "f6a8",
-       ae = "M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM441.1 107c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C443.3 170.7 … [truncated]
-     Qe.definition = {
+   39883: (tt, pt) => {
+     var ht = "triangle",
+       Lt = [9650],
+       Rt = "f2ec",
+       At = "M291.2 21C284.2 8.1 270.7 0 256 0s-28.2 8.1-35.2 21L4.8 421c-6.7 12.4-6.4 27.4 .8 39.5S25.9 480 40 480l432 0c14.1 0 27.1-7.4 34.4-19.5s7.5-27.1 .8-39.5L291.2 21z";
+     pt.c = {
```

#### 45. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2855-L2863` → after: `L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/180.js#L226) · [Before (L2855-L2863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/180.js#L2855-L2863)

```diff
-     }, Qe.faVolume = Qe.definition, Qe.prefix = "fas", Qe.iconName = je, Qe.width = 512, Qe.height = 512, Qe.ligatures = le, Qe.unicode = Me, Qe.svgPathData = ae, Qe.aliases = le
-   },
-   10246: (ee, Qe, je) => {
-     var le = je(10250);
-     Qe.b = {
-       prefix: le.prefix,
-       iconName: le.iconName,
-       icon: [le.width, le.height, le.aliases, le.unicode, le.svgPathData]
-     }, Qe.c = Qe.b, le.prefix, le.iconName, le.width, le.height, le.aliases, le.unicode, le.svgPathData, le.aliases
+     }, pt.f = pt.c
```

#### 46. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2865-L2873` → after: `L228-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L228-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/180.js#L228-L233) · [Before (L2865-L2873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/180.js#L2865-L2873)

```diff
-   10250: (ee, Qe) => {
-     Object.defineProperty(Qe, "__esModule", {
-       value: !0
-     });
-     var je = "volume-low",
-       le = [128264, "volume-down"],
-       Me = "f027",
-       ae = "M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM380.6 181.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227 … [truncated]
-     Qe.definition = {
+   10481: (tt, pt) => {
+     var ht = "trophy",
+       Lt = [127942],
+       Rt = "f091",
+       At = "M144.3 0l224 0c26.5 0 48.1 21.8 47.1 48.2-.2 5.3-.4 10.6-.7 15.8l49.6 0c26.1 0 49.1 21.6 47.1 49.8-7.5 103.7-60.5 160.7-118 190.5-15.8 8.2-31.9 14.3-47.2 18.8-20.2 28.6-41.2 43.7-57.9 51.8l0 73.1 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14 … [truncated]
+     pt.c = {
```

#### 47. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2876-L2885` → after: `L236-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L236-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/180.js#L236-L237) · [Before (L2876-L2885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/180.js#L2876-L2885)

```diff
-       icon: [448, 512, le, Me, ae]
-     }, Qe.faVolumeLow = Qe.definition, Qe.prefix = "fas", Qe.iconName = je, Qe.width = 448, Qe.height = 512, Qe.ligatures = le, Qe.unicode = Me, Qe.svgPathData = ae, Qe.aliases = le
-   },
-   10252: (ee, Qe, je) => {
-     var le = je(10239);
-     Qe.b = {
-       prefix: le.prefix,
-       iconName: le.iconName,
-       icon: [le.width, le.height, le.aliases, le.unicode, le.svgPathData]
-     }, Qe.c = Qe.b, le.prefix, le.iconName, le.width, le.height, le.aliases, le.unicode, le.svgPathData, le.aliases
+       icon: [512, 512, Lt, Rt, At]
+     }, pt.e = pt.c
```

#### 48. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2887-L2892` → after: `L239-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L239-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/180.js#L239-L244) · [Before (L2887-L2892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/180.js#L2887-L2892)

```diff
-   10258: (ee, Qe) => {
-     var je = "volume-slash",
-       le = [128263],
-       Me = "f2e2",
-       ae = "M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-249-249 0-187.3c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L179.8 114 41-24.9zM90.2 160L80 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48l48 0 134.1 119.2c6.4  … [truncated]
-     Qe.b = {
+   10501: (tt, pt) => {
+     var ht = "user",
+       Lt = [128100, 62144, 62470, "user-alt", "user-large"],
+       Rt = "f007",
+       At = "M224 248a120 120 0 1 0 0-240 120 120 0 1 0 0 240zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l356.6 0c16.4 0 29.7-13.3 29.7-29.7 0-98.5-79.8-178.3-178.3-178.3l-59.4 0z";
+     pt.d = {
```

#### 49. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2895-L2904` → after: `L247-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L247-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/180.js#L247-L248) · [Before (L2895-L2904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/180.js#L2895-L2904)

```diff
-       icon: [576, 512, le, Me, ae]
-     }, Qe.f = Qe.b
-   },
-   10266: (ee, Qe, je) => {
-     var le = je(9294);
-     Qe.e = {
-       prefix: le.prefix,
-       iconName: le.iconName,
-       icon: [le.width, le.height, le.aliases, le.unicode, le.svgPathData]
-     }, Qe.f = Qe.e, le.prefix, le.iconName, le.width, le.height, le.aliases, le.unicode, le.svgPathData, le.aliases
+       icon: [448, 512, Lt, Rt, At]
+     }, pt.g = pt.d
```

#### 50. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2906` → after: `L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/180.js#L250) · [Before (L2906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/180.js#L2906)

```diff
-   10275: (ee, Qe) => {
+   10630: (tt, pt) => {
```

#### 51. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2920-L2936` → after: `L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/180.js#L264) · [Before (L2920-L2936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/180.js#L2920-L2936)

```diff
-   10278: (ee, Qe, je) => {
-     var le = je(10275);
-     Qe.b = {
-       prefix: le.prefix,
-       iconName: le.iconName,
-       icon: [le.width, le.height, le.aliases, le.unicode, le.svgPathData]
-     }, Qe.f = Qe.b, le.prefix, le.iconName, le.width, le.height, le.aliases, le.unicode, le.svgPathData, le.aliases
-   },
-   10287: (ee, Qe, je) => {
-     var le = je(10275);
-     Qe.c = {
-       prefix: le.prefix,
-       iconName: le.iconName,
-       icon: [le.width, le.height, le.aliases, le.unicode, le.svgPathData]
-     }, Qe.d = Qe.c, le.prefix, le.iconName, le.width, le.height, le.aliases, le.unicode, le.svgPathData, le.aliases
-   },
- ... (1 more removed lines; see GitHub link above)
+   10645: (tt, pt) => {
```

#### 52. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2941` → after: `L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/180.js#L269) · [Before (L2941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/180.js#L2941)

```diff
-     Qe.e = {
+     pt.b = {
```

#### 53. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2945` → after: `L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/180.js#L273) · [Before (L2945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/180.js#L2945)

```diff
-     }, Qe.g = Qe.e
+     }, pt.e = pt.b
```

#### 54. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2947-L2949` → after: `L275-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L275-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/180.js#L275-L276) · [Before (L2947-L2949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/180.js#L2947-L2949)

```diff
-   10302: (ee, Qe) => {
-     var je = [120],
-       le = "M376.6 84.5c11.3-13.6 9.5-33.8-4.1-45.1s-33.8-9.5-45.1 4.1L192 206 56.6 43.5C45.3 29.9 25.1 28.1 11.5 39.4S-3.9 70.9 7.4 84.5L150.3 256 7.4 427.5c-11.3 13.6-9.5 33.8 4.1 45.1s33.8 9.5 45.1-4.1L192 306 327.4 468.5c11.3 13.6 31.5 15.4 45.1 4.1s15.4-31.5 4.1-45.1L233.7 2 … [truncated]
+   10653: (tt, pt, ht) => {
+     var Lt = ht(9298);
```

#### 55. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2973-L2986` → after: `L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/180.js#L281) · [Before (L2973-L2986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/180.js#L2973-L2986)

```diff
-     }, Qe.h = Qe.d, le.prefix, le.iconName, le.width, le.height, le.aliases, le.unicode, le.svgPathData, le.aliases
-   },
-   10317: (ee, Qe, je) => {
-     je.d(Qe, {
-       b: () => Me,
-       c: () => ae
-     });
-     var le = {
-         prefix: "fas",
-         iconName: "shirt",
-         icon: [640, 512, [128085, "t-shirt", "tshirt"], "f553", "M320.2 112c44.2 0 80-35.8 80-80l53.5 0c17 0 33.3 6.7 45.3 18.7L617.6 169.4c12.5 12.5 12.5 32.8 0 45.3l-50.7 50.7c-12.5 12.5-32.8 12.5-45.3 0l-41.4-41.4 0 224c0 35.3-28.7 64-64 64l-192 0c-35.3 0-64-28.7-64-64l0-224-4 … [truncated]
-       },
-       Me = le,
-       ae = le
+     }, pt.e = pt.c, Lt.prefix, Lt.iconName, Lt.width, Lt.height, Lt.aliases, Lt.unicode, Lt.svgPathData, Lt.aliases
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/181.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/181.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8)

#### 1. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L4-L15` → after: `L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/181.js#L5) · [Before (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/181.js#L4-L15)

```diff
-   10443: (ee, Qe) => {
-     var je = "youtube",
-       le = [61802],
-       Me = "f167",
-       ae = "M549.7 124.1C543.5 100.4 524.9 81.8 501.4 75.5 458.9 64 288.1 64 288.1 64S117.3 64 74.7 75.5C51.2 81.8 32.7 100.4 26.4 124.1 15 167 15 256.4 15 256.4s0 89.4 11.4 132.3c6.3 23.6 24.8 41.5 48.3 47.8 42.6 11.5 213.4 11.5 213.4 11.5s170.8 0 213.4-11.5c23.5-6.3 42-24.2 48. … [truncated]
-     Qe.b = {
-       prefix: "fab",
-       iconName: je,
-       icon: [576, 512, le, Me, ae]
-     }, Qe.f = Qe.b
-   },
-   39497: (ee, Qe) => {
+   39833: (tt, pt) => {
```

#### 2. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L24-L26` → after: `L14-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L14-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/181.js#L14-L16) · [Before (L24-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/181.js#L24-L26)

```diff
-     }, Qe.g = Qe.e
-   },
-   8970: (ee, Qe) => {
+     }, pt.h = pt.e
+   },
+   9298: (tt, pt) => {
```

#### 3. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L40` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/181.js#L30) · [Before (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/181.js#L40)

```diff
-   9058: (ee, Qe) => {
+   9393: (tt, pt) => {
```

#### 4. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L45-L51` → after: `L35-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L35-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/181.js#L35-L41) · [Before (L45-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/181.js#L45-L51)

```diff
-     Qe.c = {
-       prefix: "fas",
-       iconName: je,
-       icon: [512, 512, le, Me, ae]
-     }, Qe.g = Qe.c
-   },
-   39500: (ee, Qe) => {
+     pt.d = {
+       prefix: "fas",
+       iconName: ht,
+       icon: [512, 512, Lt, Rt, At]
+     }, pt.g = pt.d
+   },
+   39840: (tt, pt) => {
```

#### 5. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L56` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/181.js#L46) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/181.js#L56)

```diff
-     Qe.b = {
+     pt.d = {
```

#### 6. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L60-L62` → after: `L50-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L50-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/181.js#L50-L52) · [Before (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/181.js#L60-L62)

```diff
-     }, Qe.c = Qe.b
-   },
-   39502: (ee, Qe) => {
+     }, pt.h = pt.d
+   },
+   39849: (tt, pt) => {
```

#### 7. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L67-L73` → after: `L57-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L57-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/181.js#L57-L63) · [Before (L67-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/181.js#L67-L73)

```diff
-     Qe.c = {
-       prefix: "fas",
-       iconName: je,
-       icon: [512, 512, le, Me, ae]
-     }, Qe.e = Qe.c
-   },
-   39509: (ee, Qe) => {
+     pt.b = {
+       prefix: "fas",
+       iconName: ht,
+       icon: [512, 512, Lt, Rt, At]
+     }, pt.f = pt.b
+   },
+   39856: (tt, pt) => {
```

#### 8. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L84` → after: `L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/181.js#L74) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/181.js#L84)

```diff
-   9418: (ee, Qe) => {
+   9748: (tt, pt) => {
```

#### 9. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L89` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/181.js#L79) · [Before (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/181.js#L89)

```diff
-     Qe.e = {
+     pt.b = {
```

#### 10. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L93-L95` → after: `L83-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L83-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/181.js#L83-L85) · [Before (L93-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/181.js#L93-L95)

```diff
-     }, Qe.i = Qe.e
-   },
-   9553: (ee, Qe) => {
+     }, pt.c = pt.b
+   },
+   9876: (tt, pt) => {
```

#### 11. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L100-L106` → after: `L90-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L90-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/181.js#L90-L96) · [Before (L100-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/181.js#L100-L106)

```diff
-     Qe.e = {
-       prefix: "fas",
-       iconName: je,
-       icon: [512, 512, le, Me, ae]
-     }, Qe.g = Qe.e
-   },
-   39512: (ee, Qe) => {
+     pt.d = {
+       prefix: "fas",
+       iconName: ht,
+       icon: [512, 512, Lt, Rt, At]
+     }, pt.e = pt.d
+   },
+   39862: (tt, pt) => {
```

#### 12. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L111` → after: `L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/181.js#L101) · [Before (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/181.js#L111)

```diff
-     Qe.b = {
+     pt.e = {
```

#### 13. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L115-L117` → after: `L105-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L105-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/181.js#L105-L107) · [Before (L115-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/181.js#L115-L117)

```diff
-     }, Qe.e = Qe.b
-   },
-   9791: (ee, Qe) => {
+     }, pt.f = pt.e
+   },
+   10083: (tt, pt) => {
```

#### 14. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L139` → after: `L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/181.js#L118) · [Before (L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/181.js#L139)

```diff
-   8828: (ee, Qe) => {
+   9141: (tt, pt) => {
```

#### 15. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L152` → after: `L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/181.js#L131) · [Before (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/181.js#L152)

```diff
-   10038: (ee, Qe) => {
+   10367: (tt, pt) => {
```

#### 16. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L157-L163` → after: `L136-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L136-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/181.js#L136-L142) · [Before (L157-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/181.js#L157-L163)

```diff
-     Qe.b = {
-       prefix: "fas",
-       iconName: je,
-       icon: [512, 512, le, Me, ae]
-     }, Qe.c = Qe.b
-   },
-   39515: (ee, Qe) => {
+     pt.e = {
+       prefix: "fas",
+       iconName: ht,
+       icon: [512, 512, Lt, Rt, At]
+     }, pt.i = pt.e
+   },
+   39865: (tt, pt) => {
```

#### 17. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L172-L185` → after: `L151-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L151-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/181.js#L151-L153) · [Before (L172-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/181.js#L172-L185)

```diff
-     }, Qe.h = Qe.d
-   },
-   10047: (ee, Qe) => {
-     var je = "sparkle",
-       le = [],
-       Me = "e5d6",
-       ae = "M278.5 15.6C275 6.2 266 0 256 0s-19 6.2-22.5 15.6L174.2 174.2 15.6 233.5C6.2 237 0 246 0 256s6.2 19 15.6 22.5l158.6 59.4 59.4 158.6C237 505.8 246 512 256 512s19-6.2 22.5-15.6l59.4-158.6 158.6-59.4C505.8 275 512 266 512 256s-6.2-19-15.6-22.5L337.8 174.2 278.5 15.6z";
-     Qe.b = {
-       prefix: "fas",
-       iconName: je,
-       icon: [512, 512, le, Me, ae]
-     }, Qe.e = Qe.b
-   },
-   39520: (ee, Qe) => {
+     }, pt.f = pt.d
+   },
+   39870: (tt, pt) => {
```

#### 18. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L196` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/181.js#L164) · [Before (L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/181.js#L196)

```diff
-   10059: (ee, Qe) => {
+   10396: (tt, pt) => {
```

#### 19. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L205-L207` → after: `L173-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L173-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/181.js#L173-L175) · [Before (L205-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/181.js#L205-L207)

```diff
-     }, Qe.f = Qe.e
-   },
-   39524: (ee, Qe) => {
+     }, pt.i = pt.e
+   },
+   39875: (tt, pt) => {
```

#### 20. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L211` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/181.js#L179) · [Before (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/181.js#L211)

```diff
-     Qe.c = {
+     pt.e = {
```

#### 21. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L215-L217` → after: `L183-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L183-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/181.js#L183-L185) · [Before (L215-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/181.js#L215-L217)

```diff
-     }, Qe.f = Qe.c
-   },
-   39533: (ee, Qe) => {
+     }, pt.g = pt.e
+   },
+   39883: (tt, pt) => {
```

#### 22. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L222-L252` → after: `L190-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L190-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/181.js#L190-L295) · [Before (L222-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/181.js#L222-L252)

```diff
-     Qe.e = {
-       prefix: "fas",
-       iconName: je,
-       icon: [512, 512, le, Me, ae]
-     }, Qe.g = Qe.e
-   },
-   10142: (ee, Qe) => {
-     var je = "trophy",
-       le = [127942],
-       Me = "f091",
-       ae = "M144.3 0l224 0c26.5 0 48.1 21.8 47.1 48.2-.2 5.3-.4 10.6-.7 15.8l49.6 0c26.1 0 49.1 21.6 47.1 49.8-7.5 103.7-60.5 160.7-118 190.5-15.8 8.2-31.9 14.3-47.2 18.8-20.2 28.6-41.2 43.7-57.9 51.8l0 73.1 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14 … [truncated]
-     Qe.d = {
-       prefix: "fas",
-       iconName: je,
-       icon: [512, 512, le, Me, ae]
-     }, Qe.e = Qe.d
- ... (15 more removed lines; see GitHub link above)
+     pt.c = {
+       prefix: "fas",
+       iconName: ht,
+       icon: [512, 512, Lt, Rt, At]
+     }, pt.f = pt.c
+   },
+   40602: (tt, pt) => {
+     function ht(tt) {
+       if (tt && "object" === typeof tt) {
+         var pt = tt.which || tt.keyCode || tt.charCode;
+         pt && (tt = pt)
+       }
+       if ("number" === typeof tt) return bt[tt];
+       var ht, At = String(tt);
+       return (ht = Lt[At.toLowerCase()]) ? ht : (ht = Rt[At.toLowerCase()]) || (1 === At.length ? At.charCodeAt(0) : void 0)
+     }
+ ... (90 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L254-L281` → after: `L297-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L297-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/181.js#L297-L432) · [Before (L254-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/181.js#L254-L281)

```diff
-     var je = "wifi",
-       le = ["wifi-3", "wifi-strong"],
-       Me = "f1eb",
-       ae = "M288 96c-90.9 0-173.2 36-233.7 94.6-12.7 12.3-33 12-45.2-.7s-12-33 .7-45.2C81.7 74.9 179.9 32 288 32S494.3 74.9 566.3 144.7c12.7 12.3 13 32.6 .7 45.2s-32.6 13-45.2 .7C461.2 132 378.9 96 288 96zM240 432a48 48 0 1 1 96 0 48 48 0 1 1 -96 0zM168 326.2c-11.7 13.3-31.9 14.5 … [truncated]
-     Qe.definition = {
-       prefix: "fas",
-       iconName: je,
-       icon: [576, 512, le, Me, ae]
-     }, Qe.faWifi = Qe.definition, Qe.prefix = "fas", Qe.iconName = je, Qe.width = 576, Qe.height = 512, Qe.ligatures = le, Qe.unicode = Me, Qe.svgPathData = ae, Qe.aliases = le
-   },
-   10295: (ee, Qe) => {
-     var je = "wrench",
-       le = [128295],
-       Me = "f0ad",
-       ae = "M509.4 98.6c7.6-7.6 20.3-5.7 24.1 4.3 6.8 17.7 10.5 37 10.5 57.1 0 88.4-71.6 160-160 160-17.5 0-34.4-2.8-50.2-8L146.9 498.9c-28.1 28.1-73.7 28.1-101.8 0s-28.1-73.7 0-101.8L232 210.2c-5.2-15.8-8-32.6-8-50.2 0-88.4 71.6-160 160-160 20.1 0 39.4 3.7 57.1 10.5 10 3.8 11.8  … [truncated]
-     Qe.e = {
- ... (12 more removed lines; see GitHub link above)
+     var Lt = ht(64);
+     const Rt = Lt.useLayoutEffect;
+     const At = function(tt) {
+       var pt = (0, Lt.useRef)(tt);
+       return Rt((function() {
+         pt.current = tt
+       })), pt
+     };
+     var bt = function(tt) {
+       var pt = At(tt);
+       (0, Lt.useEffect)((function() {
+         var tt = function(tt) {
+           var ht;
+           if (null != pt.current && (ht = pt.current(tt)), tt.defaultPrevented && (tt.returnValue = ""), "string" === typeof ht) return tt.returnValue = ht, ht
+         };
+         return window.addEventListener("beforeunload", tt),
+ ... (120 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/182.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/182.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa)

#### 1. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L5-L56` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/182.js#L4-L8) · [Before (L5-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/182.js#L5-L56)

```diff
-   39497: (ee, Qe) => {
-     var je = "anchor",
-       le = [9875],
-       Me = "f13d",
-       ae = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
-     Qe.e = {
-       prefix: "fas",
-       iconName: je,
-       icon: [576, 512, le, Me, ae]
-     }, Qe.g = Qe.e
-   },
-   8970: (ee, Qe) => {
-     Object.defineProperty(Qe, "__esModule", {
-       value: !0
-     });
-     var je = "bolt",
- ... (36 more removed lines; see GitHub link above)
+   10481: (tt, pt) => {
+     var ht = "trophy",
+       Lt = [127942],
+       Rt = "f091",
+       At = "M144.3 0l224 0c26.5 0 48.1 21.8 47.1 48.2-.2 5.3-.4 10.6-.7 15.8l49.6 0c26.1 0 49.1 21.6 47.1 49.8-7.5 103.7-60.5 160.7-118 190.5-15.8 8.2-31.9 14.3-47.2 18.8-20.2 28.6-41.2 43.7-57.9 51.8l0 73.1 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14 … [truncated]
```

#### 2. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L63-L105` → after: `L15-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L15-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/182.js#L15-L62) · [Before (L63-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/182.js#L63-L105)

```diff
-   39509: (ee, Qe) => {
-     var je = "diamond",
-       le = [9830],
-       Me = "f219",
-       ae = "M17 215L215 17C225.9 6.1 240.6 0 256 0s30.1 6.1 41 17L495 215c10.9 10.9 17 25.6 17 41s-6.1 30.1-17 41L297 495c-10.9 10.9-25.6 17-41 17s-30.1-6.1-41-17L17 297C6.1 286.1 0 271.4 0 256s6.1-30.1 17-41z";
-     Qe.c = {
-       prefix: "fas",
-       iconName: je,
-       icon: [512, 512, le, Me, ae]
-     }, Qe.d = Qe.c
-   },
-   9418: (ee, Qe) => {
-     var je = "flag",
-       le = [127988, 61725],
-       Me = "f024",
-       ae = "M64 32C64 14.3 49.7 0 32 0S0 14.3 0 32L0 480c0 17.7 14.3 32 32 32s32-14.3 32-32l0-121.6 62.7-18.8c41.9-12.6 87.1-8.7 126.2 10.9 42.7 21.4 92.5 24 137.2 7.2l37.1-13.9c12.5-4.7 20.8-16.6 20.8-30l0-247.7c0-23-24.2-38-44.8-27.7l-11.8 5.9c-44.9 22.5-97.8 22.5-142.8 0-36.4- … [truncated]
- ... (27 more removed lines; see GitHub link above)
+   44155: (tt, pt, ht) => {
+     tt.exports = Rt;
+     var Lt = ht(441);
+ 
+     function Rt(tt, pt) {
+       if (!(this instanceof Rt)) return new Rt(tt, pt);
+       var ht = Lt.create();
+       Lt.add(ht, tt, pt), this.base = Lt.min(Lt.create(), tt, ht), this.vec = Lt.clone(pt), this.max = Lt.max(Lt.create(), tt, ht), this.mag = Lt.length(this.vec)
+     }
+     var At = Rt.prototype;
+     At.width = function() {
+       return this.vec[0]
+     }, At.height = function() {
+       return this.vec[1]
+     }, At.depth = function() {
+       return this.vec[2]
+ ... (32 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L107-L116` → after: `L64-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L64-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/182.js#L64-L82) · [Before (L107-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/182.js#L107-L116)

```diff
-   9791: (ee, Qe) => {
-     var je = "moon",
-       le = [127769, 9214],
-       Me = "f186",
-       ae = "M256 0C114.6 0 0 114.6 0 256S114.6 512 256 512c68.8 0 131.3-27.2 177.3-71.4 7.3-7 9.4-17.9 5.3-27.1s-13.7-14.9-23.8-14.1c-4.9 .4-9.8 .6-14.8 .6-101.6 0-184-82.4-184-184 0-72.1 41.5-134.6 102.1-164.8 9.1-4.5 14.3-14.3 13.1-24.4S322.6 8.5 312.7 6.3C294.4 2.2 275.4 0 256 … [truncated]
-     Qe.c = {
-       prefix: "fas",
-       iconName: je,
-       icon: [512, 512, le, Me, ae]
-     }, Qe.e = Qe.c
+   44149: tt => {
+     tt.exports = function(tt, pt, ht, Lt, Rt, At) {
+       var bt = +pt[0],
+         Ut = +pt[1],
+         Gt = +pt[2],
+         et = +ht[0],
+         kt = +ht[1],
+         mt = +ht[2],
+         Tt = Math.sqrt(et * et + kt * kt + mt * mt);
+       if (0 === Tt) throw new Error("Can't raycast along a zero vector");
+       return function(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt, et) {
+         for (var kt = 0, mt = Math.floor, Tt = 0 | mt(pt), Ot = 0 | mt(ht), rt = 0 | mt(Lt), ft = Rt > 0 ? 1 : -1, Kt = At > 0 ? 1 : -1, it = bt > 0 ? 1 : -1, qt = Math.abs(1 / Rt), ot = Math.abs(1 / At), It = Math.abs(1 / bt), Qt = qt < 1 / 0 ? qt * (ft > 0 ? Tt + 1 - pt : pt -  … [truncated]
+           var Mt = tt(Tt, Ot, rt);
+           if (Mt) return Gt && (Gt[0] = pt + kt * Rt, Gt[1] = ht + kt * At, Gt[2] = Lt + kt * bt), et && (et[0] = et[1] = et[2] = 0, 0 === Dt && (et[0] = -ft), 1 === Dt && (et[1] = -Kt), 2 === Dt && (et[2] = -it)), Mt;
+           Qt < Yt ? Qt < Bt ? (Tt += ft, kt = Qt, Qt += qt, Dt = 0) : (rt += it, kt = Bt, Bt += It, Dt = 2) : Yt < Bt ? (Ot += Kt, kt = Yt, Yt += ot, Dt = 1) : (rt += it, kt = Bt, Bt += It, Dt = 2)
+         }
+ ... (3 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L118-L120` → after: `L84-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L84-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/182.js#L84-L86) · [Before (L118-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/182.js#L118-L120)

```diff
-   8828: (ee, Qe) => {
-     Object.defineProperty(Qe, "__esModule", {
-       value: !0
+   44138: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => Lt
```

#### 5. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L122-L151` → after: `L88-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L88-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/182.js#L88-L174) · [Before (L122-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/182.js#L122-L151)

```diff
-     var je = "plus",
-       le = [10133, 61543, "add"],
-       Me = "M256 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 160-160 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0 0 160c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160 160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-160 0 0-160z";
-     Qe.definition = {
-       prefix: "fas",
-       iconName: je,
-       icon: [448, 512, le, "2b", Me]
-     }, Qe.faPlus = Qe.definition, Qe.prefix = "fas", Qe.iconName = je, Qe.width = 448, Qe.height = 512, Qe.ligatures = le, Qe.unicode = "2b", Qe.svgPathData = Me, Qe.aliases = le
-   },
-   10038: (ee, Qe) => {
-     var je = "snowflake",
-       le = [10052, 10054],
-       Me = "f2dc",
-       ae = "M288.2 0c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 62.1-15-15c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l49 49 0 70.6-61.2-35.3-17.9-66.9c-3.4-12.8-16.6-20.4-29.4-17S95.3 98 98.7 110.8l5.5 20.5-53.7-31C35.2 91.5 15.6 96.7 6.8 112s-3.6 34.9 11.7 43.7l53.7 31-20.5 5.5c-12.8  … [truncated]
-     Qe.b = {
-       prefix: "fas",
- ... (14 more removed lines; see GitHub link above)
+     class Lt {
+       constructor() {
+         let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
+           pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10;
+         this.k_ = !1, this.m_ = !1, this.Ri = 30, this.L_ = 0, this.T_ = 100, this.oi = !1, this.fullscreen = !1, this.ZY = function(tt) {}, this.r_ = function(tt, pt, ht) {}, this.nm = function() {}, this.FY = function() {}, this.f_ = function() {}, this.onFullscreenChanged = fu … [truncated]
+           function(tt) {
+             if ("loading" === document.readyState) {
+               var pt = () => {
+                 document.removeEventListener("readystatechange", pt), tt()
+               };
+               document.addEventListener("readystatechange", pt)
+             } else setTimeout(tt, 0)
+           }((() => {
+             ! function(tt) {
+               var pt = tt._data,
+                 ht = pt.nowObject.now();
+ ... (71 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L153-L162` → after: `L176-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L176-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/182.js#L176-L217) · [Before (L153-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/182.js#L153-L162)

```diff
-   39520: (ee, Qe) => {
-     var je = "square",
-       le = [9632, 9723, 9724, 61590],
-       Me = "f0c8",
-       ae = "M64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96C0 60.7 28.7 32 64 32z";
-     Qe.b = {
-       prefix: "fas",
-       iconName: je,
-       icon: [448, 512, le, Me, ae]
-     }, Qe.c = Qe.b
+   42956: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => At
+     });
+     var Lt = ht(42964);
+     const Rt = (tt, pt, ht) => tt ? tt.getClassName && "Mesh" === tt.getClassName() ? null : !tt.getClassName || "SubMesh" !== tt.getClassName() && "PhysicsBody" !== tt.getClassName() ? tt.clone ? tt.clone() : Array.isArray(tt) ? tt.slice() : ht && "object" === typeof tt ? {
+       ...tt
+     } : null : tt.clone(pt) : null;
+     class At {
+       static DeepCopy(tt, pt, ht, At) {
+         let bt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+         const Ut = function(tt) {
+           const pt = [];
+           do {
+             const ht = Object.getOwnPropertyNames(tt);
+             for (const tt of ht) - 1 === pt.indexOf(tt) && pt.push(tt)
+ ... (26 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L164-L173` → after: `L219-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L219-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/182.js#L219-L261) · [Before (L164-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/182.js#L164-L173)

```diff
-   10059: (ee, Qe) => {
-     var je = "star",
-       le = [11088, 61446],
-       Me = "f005",
-       ae = "M309.5-18.9c-4.1-8-12.4-13.1-21.4-13.1s-17.3 5.1-21.4 13.1L193.1 125.3 33.2 150.7c-8.9 1.4-16.3 7.7-19.1 16.3s-.5 18 5.8 24.4l114.4 114.5-25.2 159.9c-1.4 8.9 2.3 17.9 9.6 23.2s16.9 6.1 25 2L288.1 417.6 432.4 491c8 4.1 17.7 3.3 25-2s11-14.2 9.6-23.2L441.7 305.9 556.1 1 … [truncated]
-     Qe.e = {
-       prefix: "fas",
-       iconName: je,
-       icon: [576, 512, le, Me, ae]
-     }, Qe.f = Qe.e
+   43006: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => Rt,
+       d: () => At,
+       e: () => bt,
+       i: () => Ut
+     });
+     var Lt = ht(41329);
+     class Rt {
+       constructor(tt, pt, ht) {
+         this.gradient = tt, this.color1 = pt, this.color2 = ht
+       }
+       getColorToRef(tt) {
+         this.color2 ? Lt.e.LerpToRef(this.color1, this.color2, Math.random(), tt) : tt.Jw(this.color1)
+       }
+     }
+ ... (27 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L175-L183` → after: `L263-L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L263-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/182.js#L263-L332) · [Before (L175-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/182.js#L175-L183)

```diff
-   39524: (ee, Qe) => {
-     var je = [9728],
-       le = "f185",
-       Me = "M288-32c8.4 0 16.3 4.4 20.6 11.7L364.1 72.3 468.9 46c8.2-2 16.9 .4 22.8 6.3S500 67 498 75.1l-26.3 104.7 92.7 55.5c7.2 4.3 11.7 12.2 11.7 20.6s-4.4 16.3-11.7 20.6L471.7 332.1 498 436.8c2 8.2-.4 16.9-6.3 22.8S477 468 468.9 466l-104.7-26.3-55.5 92.7c-4.3 7.2-12.2 11.7-20 … [truncated]
-     Qe.c = {
-       prefix: "fas",
-       iconName: "sun",
-       icon: [576, 512, je, le, Me]
-     }, Qe.f = Qe.c
+   42964: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => Lt
+     });
+     class Lt {
+       static _CheckLimit(tt, pt) {
+         let ht = Lt._LogLimitOutputs[tt];
+         return ht ? ht.current++ : (ht = {
+           limit: pt,
+           current: 1
+         }, Lt._LogLimitOutputs[tt] = ht), ht.current <= ht.limit
+       }
+       static _GenerateLimitMessage(tt) {
+         let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         const ht = Lt._LogLimitOutputs[tt];
+         if (!ht || !Lt.MessageLimitReached) return;
+ ... (54 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L185-L194` → after: `L334-L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L334-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/182.js#L334-L382) · [Before (L185-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/182.js#L185-L194)

```diff
-   39533: (ee, Qe) => {
-     var je = "triangle",
-       le = [9650],
-       Me = "f2ec",
-       ae = "M291.2 21C284.2 8.1 270.7 0 256 0s-28.2 8.1-35.2 21L4.8 421c-6.7 12.4-6.4 27.4 .8 39.5S25.9 480 40 480l432 0c14.1 0 27.1-7.4 34.4-19.5s7.5-27.1 .8-39.5L291.2 21z";
-     Qe.e = {
-       prefix: "fas",
-       iconName: je,
-       icon: [512, 512, le, Me, ae]
-     }, Qe.g = Qe.e
+   43015: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => bt
+     });
+     var Lt = ht(41225),
+       Rt = ht(41267),
+       At = ht(42956);
+     class bt {
+       constructor() {
+         this.direction1 = new Lt.s(0, 1, 0), this.direction2 = new Lt.s(0, 1, 0), this.minEmitBox = new Lt.s(-.5, -.5, -.5), this.maxEmitBox = new Lt.s(.5, .5, .5)
+       }
+       startDirectionFunction(tt, pt, ht, At) {
+         const bt = (0, Rt.RandomRange)(this.direction1.x, this.direction2.x),
+           Ut = (0, Rt.RandomRange)(this.direction1.y, this.direction2.y),
+           Gt = (0, Rt.RandomRange)(this.direction1.z, this.direction2.z);
+         if (At) return pt.x = bt, pt.y = Ut, void(pt.z = Gt);
+ ... (33 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L196-L200` → after: `L384-L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L384-L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/182.js#L384-L475) · [Before (L196-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/182.js#L196-L200)

```diff
-   40274: (ee, Qe) => {
-     function je(ee) {
-       if (ee && "object" === typeof ee) {
-         var Qe = ee.which || ee.keyCode || ee.charCode;
-         Qe && (ee = Qe)
+   42951: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => Ut,
+       c: () => bt
+     });
+     var Lt = ht(41225),
+       Rt = ht(41267),
+       At = ht(42956);
+     class bt {
+       constructor() {
+         let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
+           pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
+           ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
+           Rt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+         this.radius = tt, this.height = pt, this.radiusRange = ht, this.directionRandomizer = Rt, this._tempVector = Lt.s.Zero()
+       }
+ ... (76 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L293` → after: `L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/182.js#L479) · [Before (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/182.js#L293)

```diff
-   40523: (ee, Qe, je) => {
+   43090: (tt, pt, ht) => {
```

#### 12. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L295` → after: `L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/182.js#L481) · [Before (L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/182.js#L295)

```diff
-       b: () => Re
+       e: () => mt
```

#### 13. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L297-L314` → after: `L483-L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L483-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/182.js#L483-L516) · [Before (L297-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/182.js#L297-L314)

```diff
-     var le = je(69);
-     const Me = le.useLayoutEffect;
-     const ae = function(ee) {
-       var Qe = (0, le.useRef)(ee);
-       return Me((function() {
-         Qe.current = ee
-       })), Qe
-     };
-     var Re = function(ee) {
-       var Qe = ae(ee);
-       (0, le.useEffect)((function() {
-         var ee = function(ee) {
-           var je;
-           if (null != Qe.current && (je = Qe.current(ee)), ee.defaultPrevented && (ee.returnValue = ""), "string" === typeof je) return ee.returnValue = je, je
-         };
-         return window.addEventListener("beforeunload", ee),
- ... (2 more removed lines; see GitHub link above)
+     const Lt = .5 * (Math.sqrt(3) - 1),
+       Rt = (3 - Math.sqrt(3)) / 6,
+       At = 1 / 3,
+       bt = 1 / 6,
+       Ut = (Math.sqrt(5) - 1) / 4,
+       Gt = (5 - Math.sqrt(5)) / 20,
+       et = new Float32Array([1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1, 0, 1, 0, 1, -1, 0, 1, 1, 0, -1, -1, 0, -1, 0, 1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1]),
+       kt = new Float32Array([0, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 1, 0, 1, 1, 1, 0, 1, -1, 1, 0, -1, 1, 1, 0, -1, -1, -1, 0, 1, 1, -1, 0, 1, -1, -1, 0, -1, 1, -1, 0, -1, -1, 1, 1, 0, 1, 1, 1, 0, -1, 1, -1, 0,  … [truncated]
+     const mt = class {
+       constructor() {
+         let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
+         const pt = "function" == typeof tt ? tt : function(tt) {
+           let pt = 0,
+             ht = 0,
+             Lt = 0,
+             Rt = 1;
+ ... (18 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L316` → after: `L518-L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L518-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/182.js#L518-L701) · [Before (L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/182.js#L316)

```diff
-       }), [])
+         }(tt);
+         this.p = function(tt) {
+           const pt = new Uint8Array(256);
+           for (let ht = 0; ht < 256; ht++) pt[ht] = ht;
+           for (let ht = 0; ht < 255; ht++) {
+             const Lt = ht + ~~(tt() * (256 - ht)),
+               Rt = pt[ht];
+             pt[ht] = pt[Lt], pt[Lt] = Rt
+           }
+           return pt
+         }(pt), this.perm = new Uint8Array(512), this.permMod12 = new Uint8Array(512);
+         for (let ht = 0; ht < 512; ht++) this.perm[ht] = this.p[255 & ht], this.permMod12[ht] = this.perm[ht] % 12
+       }
+       noise2D(tt, pt) {
+         const ht = this.permMod12,
+           At = this.perm;
+ ... (168 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/183.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/183.js` (40 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad)

#### 1. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L4-L17` → after: `L4-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L4-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/183.js#L4-L27) · [Before (L4-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/183.js#L4-L17)

```diff
-   10142: (ee, Qe) => {
-     var je = "trophy",
-       le = [127942],
-       Me = "f091",
-       ae = "M144.3 0l224 0c26.5 0 48.1 21.8 47.1 48.2-.2 5.3-.4 10.6-.7 15.8l49.6 0c26.1 0 49.1 21.6 47.1 49.8-7.5 103.7-60.5 160.7-118 190.5-15.8 8.2-31.9 14.3-47.2 18.8-20.2 28.6-41.2 43.7-57.9 51.8l0 73.1 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14 … [truncated]
-     Qe.d = {
-       prefix: "fas",
-       iconName: je,
-       icon: [512, 512, le, Me, ae]
-     }, Qe.e = Qe.d
-   },
-   43799: (ee, Qe, je) => {
-     ee.exports = Me;
-     var le = je(458);
+   11412: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => nt,
+       e: () => Pt,
+       h: () => gt
+     });
+     var Lt = ht(64),
+       Rt = ht(6450),
+       At = ht(1345),
+       bt = ht(1760),
+       Ut = ht(26),
+       Gt = ht(5803),
+       et = ht(2951),
+       kt = ht(752),
+       mt = ht(2391),
+       Tt = ht(2444),
+ ... (8 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L19-L61` → after: `L29-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L29-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/183.js#L29-L30) · [Before (L19-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/183.js#L19-L61)

```diff
-     function Me(ee, Qe) {
-       if (!(this instanceof Me)) return new Me(ee, Qe);
-       var je = le.create();
-       le.add(je, ee, Qe), this.base = le.min(le.create(), ee, je), this.vec = le.clone(Qe), this.max = le.max(le.create(), ee, je), this.mag = le.length(this.vec)
-     }
-     var ae = Me.prototype;
-     ae.width = function() {
-       return this.vec[0]
-     }, ae.height = function() {
-       return this.vec[1]
-     }, ae.depth = function() {
-       return this.vec[2]
-     }, ae.x0 = function() {
-       return this.base[0]
-     }, ae.y0 = function() {
-       return this.base[1]
- ... (27 more removed lines; see GitHub link above)
+     function Qt(tt) {
+       return (0, ot.u)(tt, kt.m, ot.c, ot.g, ot.i)
```

#### 3. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L63-L81` → after: `L32-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L32-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/183.js#L32-L96) · [Before (L63-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/183.js#L63-L81)

```diff
-   },
-   43793: ee => {
-     ee.exports = function(ee, Qe, je, le, Me, ae) {
-       var Re = +Qe[0],
-         ne = +Qe[1],
-         Ye = +Qe[2],
-         re = +je[0],
-         oe = +je[1],
-         Ke = +je[2],
-         ie = Math.sqrt(re * re + oe * oe + Ke * Ke);
-       if (0 === ie) throw new Error("Can't raycast along a zero vector");
-       return function(ee, Qe, je, le, Me, ae, Re, ne, Ye, re) {
-         for (var oe = 0, Ke = Math.floor, ie = 0 | Ke(Qe), Ae = 0 | Ke(je), we = 0 | Ke(le), fe = Me > 0 ? 1 : -1, Ne = ae > 0 ? 1 : -1, Pe = Re > 0 ? 1 : -1, me = Math.abs(1 / Me), pe = Math.abs(1 / ae), ce = Math.abs(1 / Re), ve = me < 1 / 0 ? me * (fe > 0 ? ie + 1 - Qe : Qe -  … [truncated]
-           var Fe = ee(ie, Ae, we);
-           if (Fe) return Ye && (Ye[0] = Qe + oe * Me, Ye[1] = je + oe * ae, Ye[2] = le + oe * Re), re && (re[0] = re[1] = re[2] = 0, 0 === Ge && (re[0] = -fe), 1 === Ge && (re[1] = -Ne), 2 === Ge && (re[2] = -Pe)), Fe;
-           ve < Se ? ve < he ? (ie += fe, oe = ve, ve += me, Ge = 0) : (we += Pe, oe = he, he += ce, Ge = 2) : Se < he ? (Ae += Ne, oe = Se, Se += pe, Ge = 1) : (we += Pe, oe = he, he += ce, Ge = 2)
- ... (3 more removed lines; see GitHub link above)
+ 
+     function Yt(tt) {
+       let {
+         slots: pt,
+         highlightedSlotIdx: ht,
+         centreLabel: Lt,
+         onSelect: Rt
+       } = tt;
+       const {
+         t: At
+       } = (0, Ot.A)();
+       return (0, It.jsxs)("div", {
+         className: "EmoteWheel",
+         style: {
+           width: 2 * ot.r + "rem",
+           height: 2 * ot.r + "rem"
+ ... (49 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L83-L96` → after: `L98-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L98-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/183.js#L98-L147) · [Before (L83-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/183.js#L83-L96)

```diff
-   },
-   43775: (ee, Qe, je) => {
-     je.d(Qe, {
-       b: () => le
-     });
-     class le {
-       constructor() {
-         let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
-           Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10;
-         this.K4 = !1, this.f4 = !1, this.QP = 30, this.bD = 0, this.q4 = 100, this.mP = !1, this.fullscreen = !1, this.QG = function(ee) {}, this.O4 = function(ee, Qe, je) {}, this.bK = function() {}, this.kS = function() {}, this.E1 = function() {}, this.onFullscreenChanged = fu … [truncated]
-           function(ee) {
-             if ("loading" === document.readyState) {
-               var Qe = () => {
-                 document.removeEventListener("readystatechange", Qe), ee()
+     var Bt = ht(11419),
+       Dt = ht(11424),
+       Mt = ht(11316),
+       Ct = ht(11428),
+       jt = ht(4198),
+       lt = ht(11433),
+       Xt = ht(11436),
+       st = ht(11442),
+       dt = ht(2792);
+ 
+     function Wt(tt, pt) {
+       const [ht, Rt] = (0, Lt.useState)(!1), [At, bt] = (0, Lt.useState)(!1), [Ut, Gt] = (0, Lt.useState)(null), [et, kt] = (0, Lt.useState)(0), mt = (0, Lt.useRef)(null), Tt = (0, Lt.useRef)(tt);
+       Tt.current = tt;
+       const Ot = (0, Lt.useRef)(pt);
+       Ot.current = pt;
+       const ft = (0, Lt.useCallback)((() => {
+ ... (34 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L98-L156` → after: `L149-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L149-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/183.js#L149-L167) · [Before (L98-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/183.js#L98-L156)

```diff
-               document.addEventListener("readystatechange", Qe)
-             } else setTimeout(ee, 0)
-           }((() => {
-             ! function(ee) {
-               var Qe = ee._data,
-                 je = Qe.nowObject.now();
-               Qe.lastTickStarted = je, Qe.lastFrameStarted = je, Qe.lastRenderStarted = je, Qe.frameCB = () => function(ee) {
-                 var Qe = ee._data;
-                 requestAnimationFrame(Qe.frameCB), ne(ee);
-                 var je = Qe.nowObject.now(),
-                   le = je - Qe.lastFrameStarted;
-                 if (Qe.lastFrameStarted = je, ee.bD > 0) {
-                   Qe.renderAccum += le;
-                   var Me = 1e3 / ee.bD;
-                   if (Qe.renderAccum < Me) return;
-                   Qe.renderAccum -= Me, Qe.renderAccum > Me && (Qe.renderAccum = Me)
- ... (43 more removed lines; see GitHub link above)
+               mt.current = () => {
+                 ft(), ht(), ot()
+               }, bt(pt), Gt(tt), kt = (0, Xt.d)((() => {
+                 At = setTimeout((() => {
+                   ht(), Kt("with its highlight")
+                 }), 150)
+               }))
+             }))
+           };
+         return it((() => {
+           Rt(!0), bt(pt), kt = (0, Xt.d)((() => {
+             bt(!1), (0, Xt.e)(function(tt) {
+               return tt.flatMap((tt => {
+                 const pt = null !== tt ? (0, qt.h)("emote", tt) : null;
+                 return null !== pt ? [pt] : []
+               }))
+ ... (3 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L162-L163` → after: `L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/183.js#L184) · [Before (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/183.js#L162-L163)

```diff
-       let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
-       this.nowObject = performance || Date, this.pollTime = ee, this.renderAccum = 0, this.lastTickStarted = 0, this.lastFrameStarted = 0, this.lastRenderStarted = 0, this.avgTickTime = 2, this.frameCB = null, this.intervalCB = null, this.intervalID = -1
+       return null !== ut
```

#### 7. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L168-L173` → after: `L187-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L187-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/183.js#L187-L192) · [Before (L168-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/183.js#L168-L173)

```diff
-     function ne(ee) {
-       for (var Qe = ee._data, je = 1e3 / ee.QP, le = Qe.nowObject.now() + Re, Me = 0; Qe.nowObject.now() >= Qe.lastTickStarted + je && Qe.nowObject.now() < le && ++Me <= ae;) ee.QG(je), Qe.lastTickStarted += je;
-       var ne = 5 * (je + 5),
-         Ye = Qe.nowObject.now();
-       if (Ye - Qe.lastTickStarted > ne)
-         for (; Ye >= Qe.lastTickStarted + je;) Qe.lastTickStarted += je
+     function gt() {
+       return "pad" === ut
+     }
+ 
+     function Ft() {
+       return "inGame" === rt.b.get("gameState") && !(0, ft.q)()
```

#### 8. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L176` → after: `L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/183.js#L354) · [Before (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/183.js#L176)

```diff
-   42664: (ee, Qe, je) => {
+   11358: (tt, pt, ht) => {
```

#### 9. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L180-L216` → after: `L359-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L359-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/183.js#L359-L371) · [Before (L180-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/183.js#L180-L216)

```diff
-     var le = je(42668);
-     const Me = (ee, Qe, je) => ee ? ee.getClassName && "Mesh" === ee.getClassName() ? null : !ee.getClassName || "SubMesh" !== ee.getClassName() && "PhysicsBody" !== ee.getClassName() ? ee.clone ? ee.clone() : Array.isArray(ee) ? ee.slice() : je && "object" === typeof ee ? {
-       ...ee
-     } : null : ee.clone(Qe) : null;
-     class ae {
-       static DeepCopy(ee, Qe, je, ae) {
-         let Re = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         const ne = function(ee) {
-           const Qe = [];
-           do {
-             const je = Object.getOwnPropertyNames(ee);
-             for (const ee of je) - 1 === Qe.indexOf(ee) && Qe.push(ee)
-           } while (ee = Object.getPrototypeOf(ee));
-           return Qe
-         }(ee);
-         for (const re of ne) {
- ... (21 more removed lines; see GitHub link above)
+     var Lt = ht(2370);
+     const Rt = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
+       At = tt => "string" === typeof tt.icon && "" !== tt.icon && "string" === typeof tt.keycode && Rt.test(tt.keycode),
+       bt = tt => "Space" === tt ? "_" : Lt.g[tt]
+   },
+   11419: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => Rt
+     });
+     var Lt = ht(22);
+ 
+     function Rt() {
+       return !Lt.b.get("isTouchScreen") && null !== document.pointerLockElement
```

#### 10. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L219` → after: `L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/183.js#L374) · [Before (L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/183.js#L219)

```diff
-   42697: (ee, Qe, je) => {
+   11436: (tt, pt, ht) => {
```

#### 11. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L224` → after: `L379-L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L379-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/183.js#L379-L380) · [Before (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/183.js#L224)

```diff
-       h: () => ne
+       i: () => Kt,
+       j: () => ft
```

#### 12. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L226-L233` → after: `L382-L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L382-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/183.js#L382-L408) · [Before (L226-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/183.js#L226-L233)

```diff
-     var le = je(41046);
-     class Me {
-       constructor(ee, Qe, je) {
-         this.gradient = ee, this.color1 = Qe, this.color2 = je
-       }
-       getColorToRef(ee) {
-         this.color2 ? le.h.LerpToRef(this.color1, this.color2, Math.random(), ee) : ee.fC(this.color1)
-       }
+     var Lt = ht(64),
+       Rt = ht(3945),
+       At = ht(26),
+       bt = ht(22),
+       Ut = ht(11442),
+       Gt = ht(11433),
+       et = ht(886);
+     const kt = 2e3,
+       mt = 2,
+       Tt = 8;
+ 
+     function Ot(tt, pt) {
+       let {
+         lowPriority: ht = !1
+       } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const Lt = tt.map((tt => {
+ ... (11 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L235-L237` → after: `L410-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L410-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/183.js#L410-L418) · [Before (L235-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/183.js#L235-L237)

```diff
-     class ae {
-       constructor(ee, Qe) {
-         this.gradient = ee, this.color = Qe
+ 
+     function rt(tt) {
+       let pt = 0,
+         ht = 0;
+       const Lt = () => {
+         pt++, pt > mt ? tt() : ht = requestAnimationFrame(Lt)
+       };
+       return ht = requestAnimationFrame(Lt), () => {
+         cancelAnimationFrame(ht)
```

#### 14. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L240-L245` → after: `L421-L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L421-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/183.js#L421-L433) · [Before (L240-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/183.js#L240-L245)

```diff
-     class Re {
-       constructor(ee, Qe, je) {
-         this.gradient = ee, this.factor1 = Qe, this.factor2 = je
-       }
-       getFactor() {
-         return void 0 === this.factor2 || this.factor2 === this.factor1 ? this.factor1 : this.factor1 + (this.factor2 - this.factor1) * Math.random()
+ 
+     function ft(tt, pt) {
+       let ht, Lt = !1,
+         Rt = () => {};
+       const At = () => {
+         if (Lt) return;
+         const bt = tt.pollMsUntilIdle();
+         bt > 0 ? ht = setTimeout(At, bt) : Rt = (0, et.e)((ht => {
+           Lt || (ht.timeRemaining() < Tt || tt.pollMsUntilIdle() > 0 ? At() : pt())
+         }))
+       };
+       return At(), () => {
+         Lt = !0, clearTimeout(ht), Rt()
```

#### 15. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L248-L256` → after: `L436-L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L436-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/183.js#L436-L497) · [Before (L248-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/183.js#L248-L256)

```diff
-     class ne {
-       static GetCurrentGradient(ee, Qe, je) {
-         if (Qe[0].gradient > ee) return void je(Qe[0], Qe[0], 1);
-         for (let Me = 0; Me < Qe.length - 1; Me++) {
-           const le = Qe[Me],
-             ae = Qe[Me + 1];
-           if (ee >= le.gradient && ee <= ae.gradient) {
-             return void je(le, ae, (ee - le.gradient) / (ae.gradient - le.gradient))
-           }
+ 
+     function Kt(tt, pt) {
+       let {
+         drawsOnShow: ht = !1
+       } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const et = (0, Rt.j)(),
+         [kt, mt] = (0, Lt.useState)((() => et.shown || !ht && bt.b.get("isAppSkipped")));
+       return (0, Lt.useEffect)((() => {
+         if (kt) return;
+         let Lt, Rt = !1,
+           Tt = () => {},
+           Ot = performance.now(),
+           Kt = () => {},
+           it = !ht,
+           qt = null,
+           ot = null,
+ ... (46 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L258-L260` → after: `L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/183.js#L499) · [Before (L258-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/183.js#L258-L260)

```diff
-         const le = Qe.length - 1;
-         je(Qe[le], Qe[le], 1)
-       }
+       }), []), !kt
```

#### 17. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L263` → after: `L502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/183.js#L502) · [Before (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/183.js#L263)

```diff
-   42668: (ee, Qe, je) => {
+   11415: (tt, pt, ht) => {
```

#### 18. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L265` → after: `L504-L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L504-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/183.js#L504-L515) · [Before (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/183.js#L265)

```diff
-       d: () => le
+       A: () => Tt,
+       E: () => Ot,
+       b: () => At,
+       c: () => Ut,
+       g: () => et,
+       i: () => Gt,
+       l: () => bt,
+       p: () => Rt,
+       r: () => Lt,
+       u: () => rt,
+       v: () => mt,
+       y: () => kt
```

#### 19. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L267-L283` → after: `L517-L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L517-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/183.js#L517-L537) · [Before (L267-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/183.js#L267-L283)

```diff
-     class le {
-       static _CheckLimit(ee, Qe) {
-         let je = le._LogLimitOutputs[ee];
-         return je ? je.current++ : (je = {
-           limit: Qe,
-           current: 1
-         }, le._LogLimitOutputs[ee] = je), je.current <= je.limit
-       }
-       static _GenerateLimitMessage(ee) {
-         let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-         const je = le._LogLimitOutputs[ee];
-         if (!je || !le.MessageLimitReached) return;
-         const Me = this._Levels[Qe];
-         je.current === je.limit && le[Me.name](le.MessageLimitReached.replace(/%LIMIT%/g, "" + je.limit).replace(/%TYPE%/g, Me.name ?? ""))
-       }
-       static _AddLogEntry(ee) {
- ... (1 more removed lines; see GitHub link above)
+     const Lt = 14,
+       Rt = 6,
+       At = (Lt + Rt) / 2,
+       bt = 200,
+       Ut = bt / 2,
+       Gt = bt / 2 - 1,
+       et = Rt / Lt * (bt / 2),
+       kt = (tt, pt) => -Math.PI / 2 + 2 * tt * Math.PI / pt,
+       mt = (tt, pt, ht) => {
+         const Lt = 2 * Math.PI / ht;
+         return (Math.round((Math.atan2(pt, tt) + Math.PI / 2) / Lt) % ht + ht) % ht
+       },
+       Tt = .5,
+       Ot = (tt, pt, ht) => Math.hypot(tt.x, tt.y) < Tt ? ht : mt(tt.x, tt.y, pt),
+       rt = (tt, pt, ht, Lt, Rt) => {
+         const At = Math.PI / pt,
+ ... (5 more added lines; see GitHub link above)
```
