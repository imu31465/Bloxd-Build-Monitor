# Changed — Bundle Modifications Report (Part 010 / 082)

- **Updated at**: `2026-12-09T00:42 JST`
- **Part**: `10 / 82` (**317** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 009](part-009.md) · [Part 011 →](part-011.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/165.js` (0b7cto.2022fe5f → i61msn.7a9e44af · continued)

- **File**: `bundles/bloxd.io/chunks/js/165.js` (75 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c)

#### 22. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L4048-L4110` → after: `L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/165.js#L184) · [Before (L4048-L4110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/165.js#L4048-L4110)

```diff
-             return Zx.push({
-               name: xx,
-               url: zx,
-               error: sx
-             }), null
-           }
-         }))),
-         bx = Px.filter((xx => null !== xx)),
-         Fx = new Uint32Array(2 * bx.length);
-       bx.forEach(((xx, px) => {
-         let {
-           texture: gx
-         } = xx;
-         Fx[2 * px] = gx.width, Fx[2 * px + 1] = gx.height
-       }));
-       return {
- ... (47 more removed lines; see GitHub link above)
+             throw new Error(`${PP} could not be streamed into a compile: ${(0,lP.h)(JP)}`)
```

#### 23. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L4112-L4123` → after: `L186-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L186-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/165.js#L186-L195) · [Before (L4112-L4123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/165.js#L4112-L4123)

```diff
-         })
-       }
-       restore(xx) {
-         var px;
-         const gx = this.current;
-         if (null === gx) return Promise.resolve(null);
-         if ((null === (px = this.restoring) || void 0 === px ? void 0 : px.mine) === gx.mine) return this.restoring.done;
-         const Zx = {
-           mine: gx.mine,
-           done: this.restoreLanded(gx, xx).finally((() => {
-             this.restoring === Zx && (this.restoring = null)
-           }))
+         }(PP),
+         {
+           enqueue: vP,
+           close: yP,
+           error: zP
+         } = mP,
+         pP = PP => {
+           try {
+             aP(zP, gP, [PP])
+           } catch {}
```

#### 24. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L4125-L4147` → after: `L197-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L197-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/165.js#L197-L210) · [Before (L4125-L4147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/165.js#L4125-L4147)

```diff
-         return this.restoring = Zx, Zx.done
-       }
-       async restoreLanded(xx, px) {
-         const gx = () => this.landed !== xx.mine,
-           {
-             gs: Zx
-           } = xx;
-         if (null !== Zx) return this.stopped() ? null : this.core.setTerrainTextures(Zx.names, Zx.textures, Zx.sizes);
-         let Px = px;
-         for (let Ux = 0;; Ux++) {
-           const px = this.retryMs.at(Ux),
-             Zx = {
-               allOrNothingExcept: void 0 === px ? void 0 : xx.failed
-             },
-             bx = await this.loadAndHandOver(xx.sources, xx.load, Px, gx, Zx);
-           if (!1 !== bx || void 0 === px || this.stopped()) return bx;
- ... (7 more removed lines; see GitHub link above)
+       let xP = 0;
+       const LP = (RP, AP) => {
+         if (xP + AP > JP) throw new Error(`${PP} decoded past its module's ${JP} bytes`);
+         aP(wP.W, new wP.l(IP), [new wP.l(RP), xP]);
+         try {
+           aP(vP, gP, [new wP.l(IP, xP, AP)])
+         } catch {}
+         xP += AP
+       };
+       let HP, ZP;
+       try {
+         HP = new TP(PP, JP, LP, AP, GP)
+       } catch (OP) {
+         throw pP(OP), OP
```

#### 25. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L4149-L4155` → after: `L212-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L212-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/165.js#L212-L222) · [Before (L4149-L4155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/165.js#L4149-L4155)

```diff
-       async loadAndHandOver(xx, px, gx, Zx) {
-         let Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
-         if (this.stopped()) return null;
-         const Ux = this.core.terrainTextureNames();
-         var bx;
-         if (0 === Ux.length) return null === (bx = Px.onTaken) || void 0 === bx || bx.call(Px, null, new Set), !0;
-         let Fx, zx;
+       const nP = PP => {
+         HP.fail(PP), void 0 !== ZP && XP(ZP)
+       };
+       let DP = !1;
+       RP.addEventListener("abort", (() => {
+         DP && HP.markWorkerFailed(), nP(new Error(`${PP} stalled`))
+       }), {
+         once: !0
+       }), (0, fP.t)(jP, (() => {}), nP);
+       try {
+         let SP;
```

#### 26. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L4157` → after: `L224-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L224-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/165.js#L224-L226) · [Before (L4157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/165.js#L4157)

```diff
-           Fx = await xx(), zx = await wx(Ux, Fx, px.decode)
+           SP = await fetch(PP, {
+             signal: RP
+           })
```

#### 27. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L4159-L4163` → after: `L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/165.js#L228) · [Before (L4159-L4163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/165.js#L4159-L4163)

```diff
-           return Zx() ? null : (gx({
-             name: null,
-             url: null,
-             error: Ix
-           }), !1)
+           throw new Error(`Fetching ${PP} failed: ${(0,lP.h)(OP)}`)
```

#### 28. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L4180-L4200` → after: `L231-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L231-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/165.js#L231-L238) · [Before (L4180-L4200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/165.js#L4180-L4200)

```diff
-           handOver: sx
-         } = zx, ax = function(xx) {
-           return xx.textures.reduce(((xx, px) => xx + px.byteLength), 0)
-         }(sx) < this.keepBelow, Nx = this.core.setTerrainTextures(sx.names, sx.textures, sx.sizes, ax ? void 0 : () => {
-           !async function(xx, px) {
-             await px;
-             for (const {
-                 buffer: Zx
-               }
-               of xx) {
-               const xx = Zx;
-               var gx;
-               if (!xx.detached) null === (gx = xx.transfer) || void 0 === gx || gx.call(xx, 0)
-             }
-           }(sx.textures, Fx.heldUntil)
-         });
- ... (5 more removed lines; see GitHub link above)
+           ok: GP,
+           status: IP,
+           body: gP
+         } = function(PP, JP) {
+           try {
+             const {
+               ok: PP,
+               status: RP
```

#### 29. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L4202-L4204` → after: `L240-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L240-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/165.js#L240-L264) · [Before (L4202-L4204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/165.js#L4202-L4204)

```diff
-             return null === px ? [] : [px]
-           })));
-           null === (lx = Px.onTaken) || void 0 === lx || lx.call(Px, ax ? sx : null, xx)
+             return {
+               ok: PP,
+               status: RP,
+               body: aP(wP.U, JP, [])
+             }
+           } catch {
+             throw new Error(`${PP} came in a response a page script made`)
+           }
+         }(PP, SP);
+         if (!GP) throw new Error(`Fetching ${PP} failed: HTTP ${IP}`);
+         AP();
+         const jP = aP(wP.I, gP, []);
+         ZP = jP;
+         const vP = () => {
+           XP(jP)
+         };
+ ... (9 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L4206` → after: `L266-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L266-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/165.js#L266-L268) · [Before (L4206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/165.js#L4206)

```diff
-         return Nx
+         if (DP = !0, HP.end(), await HP.decoded, sP(), xP !== JP) throw new Error(`${PP} ended before its module did`)
+       } catch (OP) {
+         throw pP(OP), nP(OP), OP
```

#### 31. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L4222-L4223` → after: `L281-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L281-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/165.js#L281-L284) · [Before (L4222-L4223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/165.js#L4222-L4223)

```diff
-     function fx() {
-       return !1
+     function XP(PP) {
+       try {
+         (0, wP.P)(PP.cancel())
+       } catch {}
```

#### 32. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L4226-L4232` → after: `L290-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L290-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/165.js#L290-L358) · [Before (L4226-L4232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/165.js#L4226-L4232)

```diff
-     function zx() {
-       if (bx.e) return;
-       const xx = (0, Px.pageOperatingSystem)();
-       if ("android" !== xx && "windows" !== xx) return;
-       if ("windows" === xx) {
-         if ((0, bx.c)("webgl_default")) return;
-         return xx => "qualcomm" === (0, Px.normaliseGpuVendor)((0, Ux.c)(xx).vendor)
+     function FP(PP) {
+       return cP ??= function() {
+         const PP = new Map,
+           JP = "bloxd_wasm_webgpu:5779932,bloxd_wasm_webgl:6213972,bloxd_wasm_webgl1:5191237,bloxd_wasm_workers:222024,bloxd_wasm_models:479401,bloxd_wasm_client:3842500";
+         for (const RP of JP?.split(",") ?? []) {
+           const [JP = "", AP] = RP.split(":"), fP = Number(AP);
+           Number.isInteger(fP) && fP > 0 && PP.set(JP, fP)
+         }
+         return PP
+       }(), cP.get(PP)
+     }
+     async function kP(PP, JP) {
+       let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const AP = FP(PP.name);
+       if (void 0 === AP) return qP(await eP(PP, JP, RP), "cold-wasm");
+       const sP = OP ? new DP : null;
+ ... (53 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L4234-L4235` → after: `L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/165.js#L360) · [Before (L4234-L4235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/165.js#L4234-L4235)

```diff
-       const px = (0, Zx.y)();
-       return null !== px && Fx.has(px) ? (0, bx.c)("bifrost_webgl2") ? void 0 : xx => (0, Zx.w)((0, Ux.c)(xx).vendor, px) : (0, bx.c)("webgl_default") ? void 0 : fx
+       return null !== SP ? ((0, IP.l)(PP), qP(SP, "cold-worker")) : qP(await eP(PP, JP, RP), "cold-wasm")
```

#### 34. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L4239` → after: `L364-L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L364-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/165.js#L364-L368) · [Before (L4239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/165.js#L4239)

```diff
-       return "override" === xx ? () => !0 : "setting" === xx ? sx : px()
+       return {
+         __proto__: null,
+         module: PP,
+         path: JP
+       }
```

#### 35. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L4242-L4247` → after: `L371-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L371-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/165.js#L371-L378) · [Before (L4242-L4247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/165.js#L4242-L4247)

```diff
-     function sx(xx) {
-       const {
-         vendor: px,
-         architecture: gx
-       } = (0, Ux.c)(xx);
-       return "powervr_rogue" !== (0, Zx.k)(px, gx) || "powervr_b_d" === (0, Zx.y)()
+     function eP(PP, JP, RP) {
+       return void 0 === FP(PP.name) ? (0, wP.F)(PP.url(), JP, RP) : (0, wP.F)(PP.url(), JP, {
+         ...RP,
+         hideThen: !0,
+         onDownloaded: () => {
+           (0, gP.l)(PP.url()), RP.onDownloaded?.()
+         }
+       })
```

#### 36. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L4249` → after: `L380-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L380-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/165.js#L380-L383) · [Before (L4249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/165.js#L4249)

```diff
-     async function ax(xx) {
+     async function dP(PP, JP, RP, AP) {
+       if (!OP || !nP()) return null;
+       const fP = PP.url(),
+         sP = `${fP.href}${oP}`;
```

#### 37. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L4251-L4258` → after: `L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/165.js#L385) · [Before (L4251-L4258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/165.js#L4251-L4258)

```diff
-         const px = kx(xx ? "setting" : "default", zx),
-           gx = navigator.gpu;
-         if (void 0 === px || px === fx || void 0 === gx) return !1;
-         const Zx = await (0, Ux.q)(gx, {
-           seed: !1,
-           compatibility: px
-         });
-         return "string" !== typeof Zx && Zx.compatibility && !(0, Ux.k)(Zx.adapter)
+         return await (0, wP.X)(sP, ((PP, fP, SP) => rP(sP, JP, PP, fP, SP, RP, AP)))
```

#### 38. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L4260` → after: `L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/165.js#L387) · [Before (L4260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/165.js#L4260)

```diff
-         return console.error("WebGPU compatibility-mode adapter request failed.", px), !1
+         return console.warn(`${(0,lP.h)(SP)}: loading ${fP.href} instead`), null
```

#### 39. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L4263-L4271` → after: `L390-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L390-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/165.js#L390-L394) · [Before (L4263-L4271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/165.js#L4263-L4271)

```diff
-   },
-   39513: (xx, px, gx) => {
-     gx.d(px, {
-       c: () => fx,
-       e: () => zx
-     });
-     var Zx = gx(110),
-       Px = gx(5950);
-     const Ux = "webgpuPipeline";
+     let KP = null,
+       BP = !1;
+     const QP = new Map,
+       CP = new Map;
+     let MP = null;
```

#### 40. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L4274` → after: `L397-L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L397-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/165.js#L397-L399) · [Before (L4274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/165.js#L4274)

```diff
-       return xx.split(".").slice(0, 2).join("_").replace(/[^0-9_]/g, "")
+       const JP = JP => PP.filter((PP => QP.get(PP)?.state === JP)).length,
+         RP = JP("compiled");
+       return RP > 0 && RP === PP.length ? "compiled" : RP + JP("compiling") > 0 ? "compiling" : "none"
```

#### 41. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L4279-L4285` → after: `L403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/165.js#L403) · [Before (L4279-L4285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/165.js#L4279-L4285)

```diff
-       if (null === Fx) try {
-         xx = (0, Zx.getBrowserName)(), px = (0, Zx.getBrowserVersion)(), gx = (0, Zx.getOperatingSystem)(), Px = (0, Zx.getOperatingSystemVersion)(), Fx = `${xx.toLowerCase().replace(/[^a-z0-9]/g,"")}_${void 0===px?"unknown":bx(px)}-${gx}${void 0===Px?"":`_${bx(Px)}`}`
-       } catch (Ux) {
-         console.warn("The user agent couldn't be read for its browser code", Ux), Fx = "unknown"
-       }
-       var xx, px, gx, Px;
-       return Fx
+       return MP ?? UP([...QP.keys()])
```

#### 42. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L4288-L4300` → after: `L406-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L406-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/165.js#L406-L437) · [Before (L4288-L4300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/165.js#L4288-L4300)

```diff
-     function zx() {
-       let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GPUDevice.prototype;
-       const px = `WGPU-${fx()}`,
-         Zx = (xx, Zx) => {
-           const {
-             reason: bx,
-             message: Fx
-           } = Zx, fx = String(Fx);
-           if ((0, Px.x)(bx, fx)) return;
-           const zx = {
-             pipeline: null !== xx && void 0 !== xx ? xx : "",
-             reason: String(bx),
-             browserMessage: fx
+     function bP(PP, JP, RP) {
+       return null === KP ? KP = uP(PP, JP, RP?.memoryMaximumBytes) : PP !== KP.build ? console.warn(`Bloxd wasm: ${PP.name} was asked for after ${KP.build.name} started loading, which this thread keeps`) : JP.name !== KP.workers.name && console.warn(`Bloxd wasm: ${JP.name} was as … [truncated]
+     }
+ 
+     function VP(PP) {
+       return null === KP ? (0, fP.f)((PP => {
+         PP(!1)
+       })) : ((0, AP.ab)() && (KP = uP(KP.build, KP.workers, PP ?? KP.memoryMaximumBytes)), KP.loaded)
+     }
+ 
+     function EP(PP, JP) {
+       if (null !== KP) return (0, fP.e)([]);
+       const RP = PP.filter((PP => !QP.has(PP.name))).map((PP => {
+         const RP = new AbortController,
+           AP = () => {
+             GP.downloaded = !1, null !== KP && RP.abort()
+ ... (16 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L4302-L4316` → after: `L439-L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L439-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/165.js#L439-L443) · [Before (L4302-L4316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/165.js#L4302-L4316)

```diff
-           Promise.resolve().then((() => gx(39504))).then((xx => {
-             let {
-               reportCrash: gx
-             } = xx;
-             gx({
-               kind: "coreError",
-               code: px,
-               site: Ux,
-               fatal: !1,
-               message: `${zx.pipeline} ${zx.reason}: ${zx.browserMessage}`,
-               details: zx,
-               error: Zx
-             })
-           })).catch((xx => {
-             console.warn("A rejected WebGPU pipeline compile couldn't be reported", xx)
+         return QP.set(PP.name, GP), (0, fP.f)((JP => {
+           (0, fP.t)(GP.compiled, (() => {
+             GP.downloaded = !0, GP.state = "compiled", JP()
+           }), (AP => {
+             GP.state = "failed", RP.signal.aborted || console.warn(`Bloxd wasm: ${PP.name}'s compile ahead of the load failed: the load compiles it afresh`, AP), JP()
```

#### 44. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L4330` → after: `L446-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L446-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/165.js#L446-L447) · [Before (L4330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/165.js#L4330)

```diff
-       }
+       }));
+       return (0, fP.e)(RP)
```

#### 45. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L4341-L4351` → after: `L450-L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L450-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/165.js#L450-L472) · [Before (L4341-L4351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/165.js#L4341-L4351)

```diff
-     function Ux() {
-       let xx = null;
-       try {
-         return xx = document.createElement("canvas").getContext("webgl2"), null !== xx
-       } catch {
-         return !1
-       } finally {
-         try {
-           var px, gx;
-           null === (px = xx) || void 0 === px || null === (gx = px.getExtension("WEBGL_lose_context")) || void 0 === gx || gx.loseContext()
-         } catch {}
+     function uP(PP, JP, RP) {
+       MP ??= UP(JP.name === PP.name ? [PP.name] : [PP.name, JP.name]);
+       const sP = (0, AP.I)((async () => {
+         (0, GP.F)(), CP.clear();
+         const RP = JJ(PP),
+           AP = JP.name === PP.name ? RP : JJ(JP);
+         for (const {
+             cancel: PP
+           }
+           of QP.values()) PP.abort();
+         QP.clear(), await (0, fP.e)([RP, AP]);
+         const sP = await RP,
+           SP = await AP;
+         return (0, GP.F)(), {
+           module: sP,
+           workerModule: SP
+ ... (7 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L4355-L4356` → after: `L476-L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L476-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/165.js#L476-L477) · [Before (L4355-L4356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/165.js#L4355-L4356)

```diff
-     function bx() {
-       "hidden" === document.visibilityState && (Px = !1, document.removeEventListener("visibilitychange", bx))
+     function PJ(PP) {
+       return CP.get(PP)
```

#### 47. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L4359-L4360` → after: `L480-L506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L480-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/165.js#L480-L506) · [Before (L4359-L4360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/165.js#L4359-L4360)

```diff
-     function Fx() {
-       Px || "visible" !== document.visibilityState || !(0, Zx.u)() && !Ux() || (Px = !0, document.addEventListener("visibilitychange", bx))
+     function JJ(PP) {
+       let JP = performance.now();
+       const RP = QP.get(PP.name);
+       QP.delete(PP.name);
+       const AP = !0 === RP?.downloaded ? RP : void 0;
+       return void 0 !== RP && void 0 === AP && RP.cancel.abort(), (0, fP.f)(((RP, SP) => {
+         const GP = (AP, fP) => {
+             CP.set(PP.name, {
+               path: fP,
+               ms: performance.now() - JP
+             }), RP(AP)
+           },
+           lP = () => {
+             (0, fP.t)(AJ(PP, "load", {}, (() => {
+               (0, sP.j)() && (JP = performance.now())
+             })), (PP => {
+ ... (11 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L4362-L4364` → after: `L508-L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L508-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/165.js#L508-L520) · [Before (L4362-L4364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/165.js#L4362-L4364)

```diff
- 
-     function fx() {
-       return Px || Ux()
+     async function RJ(PP, JP) {
+       const {
+         module: RP
+       } = await AJ(PP, "optional", {
+         retries: JP
+       });
+       return RP
+     }
+     async function AJ(PP, JP) {
+       let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
+         AP = arguments.length > 3 ? arguments[3] : void 0;
+       const fP = () => (AP?.(), kP(PP, (0, SP.e)(PP.name, JP), RP));
+       return await ("optional" === JP ? (0, sP.f)(fP) : (0, sP.c)(fP))
```

#### 49. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L4367` → after: `L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/165.js#L523) · [Before (L4367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/165.js#L4367)

```diff
-   8708: (xx, px, gx) => {
+   39427: (PP, JP, RP) => {
```

#### 50. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L4371-L4372` → after: `L527-L528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L527-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/165.js#L527-L528) · [Before (L4371-L4372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/165.js#L4371-L4372)

```diff
-       h: () => ox,
-       k: () => nx
+       j: () => IP,
+       l: () => sP
```

#### 51. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L4374-L4398` → after: `L530-L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L530-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/165.js#L530-L531) · [Before (L4374-L4398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/165.js#L4374-L4398)

```diff
-     var Zx = gx(8713);
-     const Px = 8,
-       Ux = 3,
-       bx = 1,
-       Fx = 2,
-       fx = 4,
-       zx = 8,
-       kx = 16,
-       sx = 32,
-       ax = 64,
-       wx = 128,
-       Nx = 256,
-       lx = 512,
-       Ix = 1024,
-       cx = 2048,
-       vx = 16384,
- ... (9 more removed lines; see GitHub link above)
+     var AP = RP(3053);
+     let fP = null;
```

#### 52. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L4400-L4404` → after: `L533-L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L533-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/165.js#L533-L542) · [Before (L4400-L4404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/165.js#L4400-L4404)

```diff
-     function hx(xx) {
-       if (0 === xx) return null;
-       const px = Yx[xx];
-       if (void 0 === px) throw new Error(`${xx} is not a shader pack hook function id`);
-       return px
+     function sP() {
+       if (null === fP) {
+         const PP = (0, AP.f)((PP => {
+           PP()
+         }));
+         fP = {
+           core: PP,
+           optional: PP
+         }
+       }
```

#### 53. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L4408-L4412` → after: `L546-L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L546-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/165.js#L546-L551) · [Before (L4408-L4412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/165.js#L4408-L4412)

```diff
-       const px = Zx.e.length;
-       return {
-         strict: xx >= px,
-         program: Zx.e[xx % px]
-       }
+       return (0, AP.f)((JP => {
+         const RP = () => {
+           JP()
+         };
+         (0, AP.t)(PP, RP, RP)
+       }))
```

#### 54. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L4415-L4416` → after: `L554-L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L554-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/165.js#L554-L565) · [Before (L4415-L4416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/165.js#L4415-L4416)

```diff
-     function ox(xx) {
-       return Number(xx.strict) * Zx.e.length + Zx.e.indexOf(xx.program)
+     function GP(PP, JP) {
+       return (0, AP.f)(((RP, fP) => {
+         const sP = () => {
+           let PP;
+           try {
+             PP = JP()
+           } catch (sP) {
+             return void fP(sP)
+           }(0, AP.t)(PP, RP, fP)
+         };
+         (0, AP.t)(PP, sP, sP)
+       }))
```

#### 55. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L4420` → after: `L569-L571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L569-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/165.js#L569-L571) · [Before (L4420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/165.js#L4420)

```diff
-       return "" === xx ? [] : xx.split(" ")
+       if (null === fP) return PP();
+       const JP = GP(fP.core, PP);
+       return fP.core = SP(JP), JP
```

#### 56. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L4424-L4427` → after: `L575-L596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L575-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/165.js#L575-L596) · [Before (L4424-L4427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/165.js#L4424-L4427)

```diff
-       if (null === xx) return 0;
-       if (xx === Zx.l) return Nx;
-       if (xx === Zx.h) return lx;
-       throw new Error(`"${xx}" is not what bloxdSky calls`)
+       if (null === fP) return PP();
+       const JP = fP.optional,
+         RP = GP((0, AP.f)((PP => {
+           const RP = () => {
+               PP()
+             },
+             sP = () => {
+               (0, AP.t)((0, AP.f)((PP => {
+                 const JP = () => {
+                   const RP = fP?.core;
+                   if (void 0 === RP) return void PP();
+                   const sP = () => {
+                     fP?.core === RP ? PP() : JP()
+                   };
+                   (0, AP.t)(RP, sP, sP)
+                 };
+ ... (6 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L4430-L4447` → after: `L599-L600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L599-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/165.js#L599-L600) · [Before (L4430-L4447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/165.js#L4430-L4447)

```diff
-     function Cx(xx) {
-       const px = {
-         variantFlags: new Uint16Array(Px),
-         hooks: new Uint8Array(Px * Ux),
-         moduleCodes: Array(Px).fill(""),
-         reads: Array(2 * Px).fill("")
-       };
-       for (const gx of xx) {
-         const xx = ox(gx.key),
-           Zx = (xx, px) => null === gx.hooks.surface || gx.reads.fragment.includes(xx) ? 0 : px;
-         px.variantFlags[xx] = (gx.sceneDepth ? bx : 0) | (gx.movesVertices ? Fx : 0) | (gx.sunShadow ? fx : 0) | (gx.airShadow ? zx : 0) | (gx.discards ? kx : 0) | Zx("localPosition", sx) | Zx("enchantSpeed", ax) | Zx("enchantTier", wx) | Tx(gx.sky) | (gx.noise ? Ix : 0) | (gx.st … [truncated]
-       }
-       if (xx.some((xx => void 0 !== xx.retryModuleCode))) {
-         const gx = Array(Px).fill("");
-         for (const px of xx) gx[ox(px.key)] = px.retryModuleCode ?? "";
-         px.moduleCodes.push(...gx)
- ... (2 more removed lines; see GitHub link above)
+     function IP() {
+       return null !== fP
```

#### 58. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L4450-L4484` → after: `L611-L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L611-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/165.js#L611-L619) · [Before (L4450-L4484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/165.js#L4450-L4484)

```diff
-     function Hx(xx) {
-       const {
-         hooks: px,
-         moduleCodes: gx,
-         reads: sx
-       } = xx;
-       return Array.from(xx.variantFlags, ((xx, ax) => {
-         const wx = ax * Ux,
-           Yx = gx[Px + ax];
-         return {
-           key: nx(ax),
-           hooks: {
-             vertex: hx(px[wx]),
-             surface: hx(px[wx + 1]),
-             light: hx(px[wx + 2])
-           },
- ... (19 more removed lines; see GitHub link above)
+     function SP(PP, JP) {
+       const RP = Object.prototype.hasOwnProperty.call(fP.d, PP) ? fP.d[PP]() : void 0;
+       if (void 0 !== RP) return {
+         sha256: RP,
+         onMismatch: () => {
+           (0, sP.B)(PP, JP)
+         },
+         onReloaded: () => {
+           (0, sP.B)(PP, "reload")
```

#### 59. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L4486` → after: `L621-L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L621-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/165.js#L621-L622) · [Before (L4486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/165.js#L4486)

```diff
-       }))
+       };
+       throw new AP.h(`${PP} has no release digest, so this build refuses it`)
```

#### 60. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L4489` → after: `L625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/165.js#L625) · [Before (L4489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/165.js#L4489)

```diff
-   39596: (xx, px, gx) => {
+   39448: (PP, JP, RP) => {
```

#### 61. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L4499-L4501` → after: `L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/165.js#L628) · [Before (L4499-L4501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/165.js#L4499-L4501)

```diff
-       d: () => Zx,
-       f: () => lx,
-       h: () => wx,
+       g: () => gP,
```

#### 62. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L4503-L4506` → after: `L630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/165.js#L630) · [Before (L4503-L4506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/165.js#L4503-L4506)

```diff
-       n: () => kx,
-       p: () => sx,
-       s: () => Ux,
-       w: () => zx
+       l: () => lP
```

#### 63. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L4508-L4561` → after: `L632-L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L632-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/165.js#L632-L636) · [Before (L4508-L4561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/165.js#L4508-L4561)

```diff
-     const Zx = 3,
-       Px = 0,
-       Ux = 1,
-       bx = 2,
-       Fx = {
-         uniform: 3,
-         fw: 4,
-         special: 5,
-         volume: 6,
-         sampler: 7,
-         entities: 8,
-         entityGrids: 9
-       },
-       fx = 10,
-       zx = {
-         uniform: 11,
- ... (38 more removed lines; see GitHub link above)
+     var AP = RP(3049),
+       fP = RP(3042),
+       sP = RP(39451);
+     const SP = new Map;
+     let GP = null;
```

#### 64. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L4563-L4573` → after: `L638-L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L638-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/165.js#L638-L643) · [Before (L4563-L4573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/165.js#L4563-L4573)

```diff
-     function Ix() {
-       const xx = Nx.map((xx => {
-           let {
-             name: px,
-             type: gx
-           } = xx;
-           return `    ${px}: ${gx},\n`
-         })).join(""),
-         px = `@group(${Zx})`,
-         gx = kx;
-       return `struct ${ax} {\n${xx}}\n${px} @binding(${Px}) var<uniform> ${wx}: ${ax};\n${px} @binding(${gx.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${px} @binding(${gx.sampler}) var bloxdNoiseSampler: sampler;\n`
+     function lP(PP) {
+       const JP = PP.url();
+       SP.set(JP.href, {
+         url: JP,
+         replace: !0 === SP.get(JP.href)?.replace
+       })
```

#### 65. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L4576-L4582` → after: `L646-L651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L646-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/165.js#L646-L651) · [Before (L4576-L4582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/165.js#L4576-L4582)

```diff
-     function cx() {
-       const xx = new Uint8Array(sx * sx * 4);
-       for (let px = 0; px < xx.length; px++) {
-         let gx = px ^ px >>> 16;
-         gx = Math.imul(gx, 2146121005), gx ^= gx >>> 15, gx = Math.imul(gx, 2221713035), xx[px] = (gx ^ gx >>> 16) >>> 24
-       }
-       return xx
+     function wP(PP) {
+       const JP = PP.url();
+       (0, sP.i)(JP), SP.set(JP.href, {
+         url: JP,
+         replace: !0
+       })
```

#### 66. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L4585-L4589` → after: `L654-L664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L654-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/165.js#L654-L664) · [Before (L4585-L4589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/165.js#L4585-L4589)

```diff
-     function vx(xx, px) {
-       const gx = new DataView(xx, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, lx),
-         [Zx, Px, Ux, bx, Fx, fx] = Nx;
-       gx.setFloat32(Zx.offset, px.seconds, !0), gx.setUint32(Px.offset, px.lit ? 1 : 0, !0);
-       for (let zx = 0; zx < 3; zx++) gx.setInt32(Ux.offset + 4 * zx, px.renderOffset[zx], !0), gx.setFloat32(bx.offset + 4 * zx, px.sunDirection[zx], !0), gx.setFloat32(Fx.offset + 4 * zx, px.eyePosition[zx], !0), gx.setFloat32(fx.offset + 4 * zx, px.shadowDirection[zx], !0)
+     function IP() {
+       let PP = 0;
+       for (const {
+           url: JP,
+           replace: RP
+         }
+         of SP.values())(0, sP.e)(JP, RP) && PP++;
+       return {
+         due: SP.size - PP,
+         filledBefore: PP
+       }
```

#### 67. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L4592-L4599` → after: `L667-L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L667-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/165.js#L667-L692) · [Before (L4592-L4599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/165.js#L4592-L4599)

```diff
-     function dx(xx) {
-       const px = new Uint32Array(Math.max(1, xx.length));
-       return xx.forEach(((xx, gx) => {
-         let {
-           id: Zx,
-           rotation: Px
-         } = xx;
-         px[gx] = 65535 & Zx | (3 & Px) << 16
+     function gP() {
+       return GP ??= async function() {
+         const PP = {
+           downloaded: 0,
+           failed: 0
+         };
+         for (const [RP, {
+             url: GP,
+             replace: lP
+           }] of [...SP])
+           if ((0, sP.e)(GP, lP)) SP.delete(RP);
+           else {
+             try {
+               await (0, fP.G)(GP, {
+                 priority: "low",
+                 cache: lP ? "reload" : "default",
+ ... (10 more added lines; see GitHub link above)
```

#### 68. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L4608` → after: `L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/165.js#L696) · [Before (L4608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/165.js#L4608)

```diff
-   8713: (xx, px, gx) => {
+   39451: (PP, JP, RP) => {
```

#### 69. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L4611-L4612` → after: `L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/165.js#L700) · [Before (L4611-L4612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/165.js#L4611-L4612)

```diff
-       g: () => Ux,
-       h: () => bx,
+       i: () => vP,
```

#### 70. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L4614-L4617` → after: `L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/165.js#L702) · [Before (L4614-L4617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/165.js#L4614-L4617)

```diff
-       o: () => zx,
-       r: () => kx,
-       s: () => Fx,
-       t: () => fx
+       o: () => pP
```

#### 71. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L4619-L4622` → after: `L704-L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L704-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/165.js#L704-L706) · [Before (L4619-L4622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/165.js#L4619-L4622)

```diff
-     const Zx = ["terrain", "liquid", "model", "sky"],
-       Px = "bloxdSkyLight",
-       Ux = "bloxdSky",
-       bx = "bloxdDefaultSkyLight";
+     const AP = "bloxd-wasmDownloaded",
+       fP = "bloxd-wasmFilled",
+       sP = 12;
```

#### 72. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L4624-L4631` → after: `L708-L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L708-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/165.js#L708-L742) · [Before (L4624-L4631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/165.js#L4624-L4631)

```diff
-     function Fx() {
-       const xx = [];
-       for (const px of [!1, !0])
-         for (const gx of Zx) xx.push({
-           strict: px,
-           program: gx
-         });
-       return xx
+     function SP(PP) {
+       return PP.pathname.slice(PP.pathname.lastIndexOf("/") + 1)
+     }
+ 
+     function GP(PP) {
+       try {
+         if ("undefined" === typeof localStorage) return null;
+         const JP = JSON.parse(localStorage.getItem(PP) ?? "[]");
+         return Array.isArray(JP) ? JP.filter((PP => "string" === typeof PP)) : []
+       } catch (JP) {
+         return console.warn(`Bloxd wasm: the record ${PP} could not be read: taking it as empty`, JP), null
+       }
+     }
+ 
+     function lP(PP, JP, RP) {
+       try {
+ ... (19 more added lines; see GitHub link above)
```

#### 73. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L4635` → after: `L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/165.js#L746) · [Before (L4635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/165.js#L4635)

```diff
-       return `${xx.strict?"strict":"allow"}.${xx.program}`
+       IP(AP, SP(PP), `${SP(PP)} could not be recorded as downloaded: a later join asks the HTTP cache nothing for it`)
```

#### 74. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L4639` → after: `L750-L760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L750-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/165.js#L750-L760) · [Before (L4639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/165.js#L4639)

```diff
-       return !xx.hooks.vertex && !xx.hooks.surface && !xx.hooks.light
+       const JP = GP(AP),
+         RP = SP(PP);
+       !0 === JP?.includes(RP) && lP(AP, wP(JP, RP), `${RP} could not be dropped from the record of downloads: a later join asks the HTTP cache for it`)
+     }
+ 
+     function yP(PP, JP) {
+       return JP ? `${SP(PP)}#replace` : SP(PP)
+     }
+ 
+     function zP(PP, JP) {
+       return GP(fP)?.includes(yP(PP, JP)) ?? !1
```

#### 75. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L4643` → after: `L764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/165.js#L764) · [Before (L4643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/165.js#L4643)

```diff
-       return "off" !== px && (null === xx || xx.some((xx => xx.key.strict === ("strict" === px) && !zx(xx))))
+       IP(fP, yP(PP, JP), `${SP(PP)} could not be recorded as downloaded for the HTTP cache: a later session may download it again`), jP(PP)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/166.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/166.js` (25 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122)

#### 1. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L4` → after: `L4-L4293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L4-L4293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/166.js#L4-L4293) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/166.js#L4)

```diff
-   8708: (xx, px, gx) => {
+   36886: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => GP,
+       g: () => SP
+     });
+     var AP = RP(940),
+       fP = RP(825),
+       sP = RP(36888);
+ 
+     function SP() {
+       var PP, JP, RP;
+       return null !== (PP = (0, AP.i)(null !== (JP = null === (RP = (0, fP.o)()) || void 0 === RP ? void 0 : RP.renderer) && void 0 !== JP ? JP : null, (0, fP.k)())) && void 0 !== PP ? PP : "unknown"
+     }
+ 
+     function GP(PP, JP, RP, AP, fP) {
+       const SP = null === JP ? "untimed" : `${Math.round(JP)} ms`;
+ ... (4274 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L9` → after: `L4401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R4401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L4401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/166.js#L4401) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/166.js#L9)

```diff
-       k: () => nx
+       j: () => TP
```

#### 3. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L11` → after: `L4403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R4403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L4403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/166.js#L4403) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/166.js#L11)

```diff
-     var Zx = gx(8713);
+     var AP = RP(8741);
```

#### 4. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L28` → after: `L4420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R4420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L4420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/166.js#L4420) · [Before (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/166.js#L28)

```diff
-       Yx = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", Zx.l, Zx.h];
+       ZP = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", AP.l, AP.i];
```

#### 5. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L33` → after: `L4425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R4425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L4425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/166.js#L4425) · [Before (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/166.js#L33)

```diff
-       if (px <= 0) throw new Error(`"${xx}" is not a shader pack hook function`);
+       if (JP <= 0) throw new Error(`"${PP}" is not a shader pack hook function`);
```

#### 6. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L40` → after: `L4432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R4432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L4432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/166.js#L4432) · [Before (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/166.js#L40)

```diff
-       if (void 0 === px) throw new Error(`${xx} is not a shader pack hook function id`);
+       if (void 0 === JP) throw new Error(`${PP} is not a shader pack hook function id`);
```

#### 7. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L45` → after: `L4437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R4437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L4437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/166.js#L4437) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/166.js#L45)

```diff
-       const px = Zx.e.length;
+       const JP = AP.c.length;
```

#### 8. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L48` → after: `L4440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R4440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L4440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/166.js#L4440) · [Before (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/166.js#L48)

```diff
-         program: Zx.e[xx % px]
+         program: AP.c[PP % JP]
```

#### 9. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L53` → after: `L4445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R4445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L4445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/166.js#L4445) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/166.js#L53)

```diff
-       return Number(xx.strict) * Zx.e.length + Zx.e.indexOf(xx.program)
+       return Number(PP.strict) * AP.c.length + AP.c.indexOf(PP.program)
```

#### 10. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L63-L64` → after: `L4455-L4456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R4455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L4455-L4456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/166.js#L4455-L4456) · [Before (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/166.js#L63-L64)

```diff
-       if (xx === Zx.h) return lx;
-       throw new Error(`"${xx}" is not what bloxdSky calls`)
+       if (PP === AP.i) return zP;
+       throw new Error(`"${PP}" is not what bloxdSky calls`)
```

#### 11. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L77` → after: `L4469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R4469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L4469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/166.js#L4469) · [Before (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/166.js#L77)

```diff
-         px.variantFlags[xx] = (gx.sceneDepth ? bx : 0) | (gx.movesVertices ? Fx : 0) | (gx.sunShadow ? fx : 0) | (gx.airShadow ? zx : 0) | (gx.discards ? kx : 0) | Zx("localPosition", sx) | Zx("enchantSpeed", ax) | Zx("enchantTier", wx) | Tx(gx.sky) | (gx.noise ? Ix : 0) | (gx.st … [truncated]
+         JP.variantFlags[PP] = (RP.sceneDepth ? SP : 0) | (RP.movesVertices ? GP : 0) | (RP.sunShadow ? lP : 0) | (RP.airShadow ? wP : 0) | (RP.discards ? IP : 0) | AP("localPosition", gP) | AP("enchantSpeed", jP) | AP("enchantTier", vP) | YP(RP.sky) | (RP.noise ? pP : 0) | (RP.st … [truncated]
```

#### 12. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L109` → after: `L4501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R4501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L4501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/166.js#L4501) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/166.js#L109)

```diff
-           sky: 0 !== (xx & Nx) ? Zx.l : 0 !== (xx & lx) ? Zx.h : null,
+           sky: 0 !== (PP & yP) ? AP.l : 0 !== (PP & zP) ? AP.i : null,
```

#### 13. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L126` → after: `L4518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R4518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L4518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/166.js#L4518) · [Before (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/166.js#L126)

```diff
-   39596: (xx, px, gx) => {
+   39813: (PP, JP, RP) => {
```

#### 14. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L128-L130` → after: `L4520-L4522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R4520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L4520-L4522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/166.js#L4520-L4522) · [Before (L128-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/166.js#L128-L130)

```diff
-       A: () => Fx,
-       D: () => fx,
-       G: () => bx,
+       C: () => HP,
+       F: () => pP,
+       I: () => xP,
```

#### 15. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L132-L136` → after: `L4524-L4525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R4524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L4524-L4525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/166.js#L4524-L4525) · [Before (L132-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/166.js#L132-L136)

```diff
-       K: () => Ix,
-       L: () => cx,
-       M: () => vx,
-       c: () => Px,
-       d: () => Zx,
+       b: () => fP,
+       e: () => AP,
```

#### 16. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L138` → after: `L4527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R4527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L4527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/166.js#L4527) · [Before (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/166.js#L138)

```diff
-       h: () => wx,
+       g: () => vP,
```

#### 17. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L141-L143` → after: `L4531-L4535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R4531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L4531-L4535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/166.js#L4531-L4535) · [Before (L141-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/166.js#L141-L143)

```diff
-       p: () => sx,
-       s: () => Ux,
-       w: () => zx
+       q: () => sP,
+       u: () => wP,
+       w: () => GP,
+       x: () => lP,
+       z: () => SP
```

#### 18. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L151` → after: `L4543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R4543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L4543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/166.js#L4543) · [Before (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/166.js#L151)

```diff
-         fw: 4,
+         uj: 4,
```

#### 19. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L206` → after: `L4598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R4598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L4598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/166.js#L4598) · [Before (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/166.js#L206)

```diff
-           return `    ${px}: ${gx},\n`
+           return `    ${JP}: ${RP},\n`
```

#### 20. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L208` → after: `L4600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R4600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L4600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/166.js#L4600) · [Before (L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/166.js#L208)

```diff
-         px = `@group(${Zx})`,
+         JP = `@group(${AP})`,
```

#### 21. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L210` → after: `L4602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R4602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L4602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/166.js#L4602) · [Before (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/166.js#L210)

```diff
-       return `struct ${ax} {\n${xx}}\n${px} @binding(${Px}) var<uniform> ${wx}: ${ax};\n${px} @binding(${gx.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${px} @binding(${gx.sampler}) var bloxdNoiseSampler: sampler;\n`
+       return `struct ${jP} {\n${PP}}\n${JP} @binding(${fP}) var<uniform> ${vP}: ${jP};\n${JP} @binding(${RP.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${JP} @binding(${RP.sampler}) var bloxdNoiseSampler: sampler;\n`
```

#### 22. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L245` → after: `L4637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R4637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L4637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/166.js#L4637) · [Before (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/166.js#L245)

```diff
-   8713: (xx, px, gx) => {
+   8741: (PP, JP, RP) => {
```

#### 23. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L248-L249` → after: `L4641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R4641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L4641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/166.js#L4641) · [Before (L248-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/166.js#L248-L249)

```diff
-       g: () => Ux,
-       h: () => bx,
+       i: () => SP,
```

#### 24. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L254` → after: `L4645-L4646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R4645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L4645-L4646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/166.js#L4645-L4646) · [Before (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/166.js#L254)

```diff
-       t: () => fx
+       t: () => GP,
+       x: () => lP
```

#### 25. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L272` → after: `L4664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R4664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L4664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/166.js#L4664) · [Before (L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/166.js#L272)

```diff
-       return `${xx.strict?"strict":"allow"}.${xx.program}`
+       return `${PP.strict?"strict":"allow"}.${PP.program}`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/167.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/167.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9)

#### 1. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L4` → after: `L4-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L4-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/167.js#L4-L283) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/167.js#L4)

```diff
-   8724: (xx, px, gx) => {
+   8736: (PP, JP, RP) => {
+     RP.d(JP, {
+       b: () => iP,
+       f: () => WP,
+       h: () => hP,
+       j: () => TP
+     });
+     var AP = RP(8741);
+     const fP = 8,
+       sP = 3,
+       SP = 1,
+       GP = 2,
+       lP = 4,
+       wP = 8,
+       IP = 16,
+       gP = 32,
+ ... (264 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L6-L22` → after: `L285-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L285-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/167.js#L285-L309) · [Before (L6-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/167.js#L6-L22)

```diff
-       forgetOwnShaderPack: () => Yx,
-       forgetShaderPackActiveHint: () => yx,
-       isOtherApiVersion: () => Hx,
-       isShaderPackActive: () => Tx,
-       loadOwnShaderPack: () => dx,
-       pageShaderPackValidationVersion: () => Bx,
-       reconcileStoredShaderPackHint: () => Xx,
-       removeShaderPack: () => Lx,
-       replaceShaderPack: () => hx,
-       restoreOwnShaderPack: () => vx,
-       saveShaderPack: () => Ix,
-       saveShaderPackIfNone: () => qx,
-       shaderPackNeedsCheck: () => ex,
-       storedPackOutcome: () => Cx,
-       storedShaderPackFiles: () => wx,
-       switchShaderPack: () => cx,
- ... (1 more removed lines; see GitHub link above)
+       SHADER_PACK_INPUTS_BINDING: () => sP.b,
+       SHADER_PACK_INPUTS_GROUP: () => sP.e,
+       SHADER_PACK_INPUTS_SIZE: () => sP.f,
+       SHADER_PACK_INPUTS_VAR: () => sP.g,
+       SHADER_PACK_MODES: () => sP.k,
+       SHADER_PACK_NOISE_BINDINGS: () => sP.l,
+       SHADER_PACK_NOISE_SIZE: () => sP.n,
+       SHADER_PACK_PROGRAMS: () => AP.c,
+       SHADER_PACK_SCENE_DEPTH_BINDING: () => sP.q,
+       SHADER_PACK_SKY_BINDINGS: () => sP.u,
+       SHADER_PACK_SUN_SHADOW_BINDINGS: () => sP.w,
+       SHADER_PACK_SUN_SHADOW_MASK_BINDING: () => sP.x,
+       SHADER_PACK_TEXTURES_BINDING: () => sP.z,
+       SKY_ACCESSOR: () => AP.e,
+       SKY_DEFAULT_ACCESSOR: () => AP.i,
+       SKY_HOOK: () => AP.l,
+ ... (9 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L24-L170` → after: `L311-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L311-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/167.js#L311-L313) · [Before (L24-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/167.js#L24-L170)

```diff
-     var Zx = gx(4897),
-       Px = gx(4890),
-       Ux = gx(47),
-       bx = gx(1179),
-       Fx = gx(4909),
-       fx = gx(4902),
-       zx = gx(4916);
-     const kx = "shaderPackOwn";
-     let sx = null;
- 
-     function ax(xx, px, gx) {
-       return {
-         manifest: xx.manifest,
-         files: (0, Zx.w)(xx.files),
-         validation: px,
-         ...gx && {
- ... (131 more removed lines; see GitHub link above)
+     var AP = RP(8741),
+       fP = RP(8736),
+       sP = RP(39813)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/168.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/168.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf)

#### 1. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L4-L6` → after: `L4-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L4-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/168.js#L4-L22) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/168.js#L4-L6)

```diff
-   8747: (xx, px, gx) => {
-     gx.d(px, {
-       encodeBinaryMessageWithMetricsCookies: () => Px
+   8754: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       forgetOwnShaderPack: () => ZP,
+       forgetShaderPackActiveHint: () => XP,
+       isOtherApiVersion: () => WP,
+       isShaderPackActive: () => YP,
+       loadOwnShaderPack: () => HP,
+       pageShaderPackValidationVersion: () => mP,
+       reconcileStoredShaderPackHint: () => rP,
+       removeShaderPack: () => aP,
+       replaceShaderPack: () => DP,
+       restoreOwnShaderPack: () => LP,
+       saveShaderPack: () => pP,
+       saveShaderPackIfNone: () => nP,
+       shaderPackNeedsCheck: () => OP,
+       storedPackOutcome: () => iP,
+ ... (3 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L8` → after: `L24-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L24-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/168.js#L24-L43) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/168.js#L8)

```diff
-     var Zx = gx(3107);
+     var AP = RP(5006),
+       fP = RP(5002),
+       sP = RP(36),
+       SP = RP(1170),
+       GP = RP(5030),
+       lP = RP(5023),
+       wP = RP(5037);
+     const IP = "shaderPackOwn";
+     let gP = null;
+ 
+     function jP(PP, JP, RP) {
+       return {
+         manifest: PP.manifest,
+         files: (0, AP.y)(PP.files),
+         validation: JP,
+         ...RP && {
+ ... (4 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L11` → after: `L46-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L46-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/168.js#L46-L169) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/168.js#L11)

```diff
-       return Zx.i.toBuffer(xx)
+       return Object.keys(PP.files).map((JP => ({
+         path: JP,
+         source: PP.files[JP]
+       })))
+     }
+     let yP = Promise.resolve();
+ 
+     function zP(PP) {
+       const JP = yP.then(PP);
+       return yP = JP.catch((() => {})), JP
+     }
+ 
+     function pP(PP, JP) {
+       return zP((async () => {
+         const RP = await TP(PP, JP);
+         return RP && void 0 === PP.preset && await sP.g.removeItem(IP), RP
+ ... (108 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/169.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/169.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2)

#### 1. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L4-L8` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/169.js#L4-L6) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/169.js#L4-L8)

```diff
-   8758: (xx, px, gx) => {
-     gx.r(px), gx.d(px, {
-       BloxdDiscordSDK: () => Ix,
-       DiscordLoginCancelledError: () => lx,
-       discordPopupTimeoutMs: () => Nx
+   8772: (PP, JP, RP) => {
+     RP.d(JP, {
+       encodeBinaryMessageWithMetricsCookies: () => fP
```

#### 2. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L10-L141` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/169.js#L8) · [Before (L10-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/169.js#L10-L141)

```diff
-     var Zx = gx(739),
-       Px = gx(468),
-       Ux = gx(1376),
-       bx = gx(1391),
-       Fx = gx.n(bx),
-       fx = gx(1444),
-       zx = gx(47),
-       kx = gx(757),
-       sx = gx(2292),
-       ax = gx(1648),
-       wx = gx(1449);
-     const Nx = 6e5;
-     class lx extends Error {
-       constructor() {
-         super(...arguments), this.name = Ux.discordLoginCancelledErrorName
-       }
- ... (116 more removed lines; see GitHub link above)
+     var AP = RP(3127);
```

#### 3. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L144` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/169.js#L11) · [Before (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/169.js#L144)

```diff
-       return xx instanceof Zx.b && 435 === xx.httpCode && !(0, sx.b)(xx)
+       return AP.h.toBuffer(PP)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/170.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/170.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251)

#### 1. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L4-L7` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/170.js#L4-L8) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/170.js#L4-L7)

```diff
-   8774: (xx, px, gx) => {
-     gx.d(px, {
-       d: () => bx,
-       e: () => Fx
+   8790: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       BloxdDiscordSDK: () => pP,
+       DiscordLoginCancelledError: () => zP,
+       discordPopupTimeoutMs: () => yP
```

#### 2. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L9-L14` → after: `L10-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L10-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/170.js#L10-L140) · [Before (L9-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/170.js#L9-L14)

```diff
-     var Zx = gx(110);
-     const Px = "AW-16469618203",
-       Ux = !(0, Zx.isMobileApp)();
- 
-     function bx() {
-       Ux && window.gtag("config", Px)
+     var AP = RP(756),
+       fP = RP(436),
+       sP = RP(1364),
+       SP = RP(1377),
+       GP = RP.n(SP),
+       lP = RP(1453),
+       wP = RP(36),
+       IP = RP(766),
+       gP = RP(2292),
+       jP = RP(1658),
+       vP = RP(1462);
+     const yP = 6e5;
+     class zP extends Error {
+       constructor() {
+         super(...arguments), this.name = sP.discordLoginCancelledErrorName
+       }
+ ... (115 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L17-L181` → after: `L143-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L143-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/170.js#L143-L144) · [Before (L17-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/170.js#L17-L181)

```diff
-     function Fx() {
-       Ux && (window.gtag ? window.gtag("event", "conversion", {
-         send_to: `${Px}/ipUBCJKWoJUZEJvcqa09`
-       }) : console.error("window.gtag not defined"))
-     }
-   },
-   8766: (xx, px, gx) => {
-     gx.r(px), gx.d(px, {
-       BloxdFirebaseSdk: () => wx
-     });
-     var Zx = gx(1423),
-       Px = gx(5011),
-       Ux = gx(8774),
-       bx = gx(127),
-       Fx = gx(110),
-       fx = gx(2087),
- ... (149 more removed lines; see GitHub link above)
+     function xP(PP) {
+       return PP instanceof AP.d && 435 === PP.httpCode && !(0, gP.e)(PP)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/171.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/171.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d)

#### 1. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L4` → after: `L4-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L4-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/171.js#L4-L23) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/171.js#L4)

```diff
-   8778: (xx, px, gx) => {
+   8801: (PP, JP, RP) => {
+     RP.d(JP, {
+       d: () => SP,
+       f: () => GP
+     });
+     var AP = RP(115);
+     const fP = "AW-16469618203",
+       sP = !(0, AP.isMobileApp)();
+ 
+     function SP() {
+       sP && window.gtag("config", fP)
+     }
+ 
+     function GP() {
+       sP && (window.gtag ? window.gtag("event", "conversion", {
+         send_to: `${fP}/ipUBCJKWoJUZEJvcqa09`
+ ... (4 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L6` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/171.js#L25) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/171.js#L6)

```diff
-       BloxdDiscordActivitySdk: () => nx
+       BloxdFirebaseSdk: () => vP
```

#### 3. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L8-L18` → after: `L27-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L27-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/171.js#L27-L33) · [Before (L8-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/171.js#L8-L18)

```diff
-     var Zx = gx(8785),
-       Px = gx(468),
-       Ux = gx(757),
-       bx = gx(2157),
-       Fx = gx(1626),
-       fx = gx(24),
-       zx = gx(1449),
-       kx = gx(135),
-       sx = gx(1429),
-       ax = gx(1480),
-       wx = gx(3826);
+     var AP = RP(1426),
+       fP = RP(5129),
+       sP = RP(8801),
+       SP = RP(127),
+       GP = RP(115),
+       lP = RP(2084),
+       wP = RP(2589);
```

#### 4. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L20-L92` → after: `L35-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L35-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/171.js#L35-L43) · [Before (L20-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/171.js#L20-L92)

```diff
-         Minigames: "Playing",
-         Puzzle: "Solving",
-         Escape: "Escaping",
-         Parkour: "Parkouring",
-         "Cool Parkour": "Parkouring",
-         "Two Player Parkour": "Parkouring",
-         "Clutch Parkour": "Parkouring",
-         "Challenging Parkour": "Parkouring",
-         "Progressive Parkour": "Parkouring",
-         "Themed Parkour": "Parkouring",
-         Obby: "Parkouring",
-         Tower: "Climbing",
-         Roleplay: "Roleplaying",
-         Arena: "Battling",
-         Duels: "Duelling",
-         Shooting: "Shooting",
- ... (57 more removed lines; see GitHub link above)
+       apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
+       authDomain: "bloxd-ee1aa.firebaseapp.com",
+       projectId: "bloxd-ee1aa",
+       storageBucket: "bloxd-ee1aa.appspot.com",
+       messagingSenderId: "758847442742",
+       appId: "1:758847442742:web:7bb74eb261641e30f02d97"
+     };
+     var gP = RP(2216),
+       jP = RP(2129);
```

#### 5. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L94-L102` → after: `L45-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/171.js#L45-L46) · [Before (L94-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/171.js#L94-L102)

```diff
-       constructor(xx, px, gx) {
-         this.fetchCount = xx, this.subscribeToCount = px, this.onChange = gx, this.count = null
-       }
-       async start() {
-         this.subscribeToCount((xx => {
-           this.set(xx)
-         })).catch((xx => {
-           console.error("Failed to follow the Discord Activity's participants:", xx)
-         }));
+       constructor() {}
+       static async setup() {
```

#### 6. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L104-L105` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/171.js#L48) · [Before (L104-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/171.js#L104-L105)

```diff
-           const xx = await this.fetchCount();
-           null === this.count && (this.count = xx)
+           return await vP.setupInternal()
```

#### 7. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L107` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/171.js#L50) · [Before (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/171.js#L107)

```diff
-           console.error("Failed to get the Discord Activity's participants:", xx)
+           return console.error("Failed to setup Firebase SDK:", PP), null
```

#### 8. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L110-L133` → after: `L53-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L53-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/171.js#L53-L97) · [Before (L110-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/171.js#L110-L133)

```diff
-       getCount() {
-         return this.count
-       }
-       set(xx) {
-         xx !== this.count && (this.count = xx, this.onChange())
-       }
-     }
-     var dx = gx(2298);
-     class Yx {
-       constructor(xx) {
-         this.discordSdk = xx
-       }
-       async getSkus() {
-         const {
-           skus: xx
-         } = await (0, dx.e)("getSkus", this.discordSdk.commands.getSkus()), px = ax.g.get().getCurrentLanguageCode();
- ... (8 more removed lines; see GitHub link above)
+       static async setupInternal() {
+         const PP = await Promise.all([RP.e(339), RP.e(338)]).then((() => RP(45046))),
+           JP = await Promise.all([RP.e(339), RP.e(340)]).then((() => RP(45075))),
+           yP = await Promise.all([RP.e(339), RP.e(341)]).then((() => RP(45080))),
+           zP = PP.initializeApp({
+             ...IP,
+             measurementId: fP.bloxdGa4MeasurementId
+           });
+         (0, fP.setUpGtag)(), window.gtag("config", fP.bloxdGa4MeasurementId), (0, fP.markBloxdGa4Configured)(), (0, sP.d)();
+         const pP = JP.getAnalytics(zP),
+           xP = {
+             portal: SP.currentUrl.getSearchParam("portal") || "root",
+             loggedIn: !1
+           };
+         JP.setUserProperties(pP, xP);
+         const LP = yP.initializeAuth(zP, {
+ ... (29 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L135-L155` → after: `L99-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L99-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/171.js#L99-L120) · [Before (L135-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/171.js#L135-L155)

```diff
-         }))
-       }
-       async getEntitlements() {
-         return (await (0, dx.e)("getEntitlements", this.discordSdk.commands.getEntitlements())).entitlements
-       }
-       startPurchase(xx) {
-         return (0, dx.e)("startPurchase", this.discordSdk.commands.startPurchase({
-           sku_id: xx
-         }))
-       }
-       async onEntitlementCreated(xx) {
-         const px = px => {
-           let {
-             entitlement: gx
-           } = px;
-           xx(gx)
- ... (5 more removed lines; see GitHub link above)
+           onIdTokenChanged(PP) {
+             yP.onIdTokenChanged(LP, PP)
+           }
+           canSignIn() {
+             return !0
+           }
+           async signInWithPopup(PP) {
+             var JP;
+             const RP = await yP.signInWithPopup(LP, DP[PP]);
+             return null !== (JP = null === RP || void 0 === RP ? void 0 : RP.user) && void 0 !== JP ? JP : null
+           }
+           async getCurrentUser(PP) {
+             const JP = LP.currentUser;
+             if (!JP) return null;
+             const {
+               signInProvider: RP
+ ... (6 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L157-L202` → after: `L122-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L122-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/171.js#L122-L128) · [Before (L157-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/171.js#L157-L202)

```diff
-       }
-     }
-     var qx = function(xx) {
-         return xx.APPLICATION_COMMANDS = "applications.commands", xx.IDENTIFY = "identify", xx.GUILDS = "guilds", xx.READ_DM_CHANNELS = "dm_channels.read", xx.WRITE_ACTIVITIES = "rpc.activities.write", xx
-       }(qx || {}),
-       hx = function(xx) {
-         return xx[xx.PLAYING = 0] = "PLAYING", xx
-       }(hx || {});
-     class nx {
-       constructor(xx) {
-         this.discordSdk = xx, this.guildNameCache = {}, this.startTime = Date.now(), this.cachedAccessToken = null, this.activityUpdateId = 0, this.authenticatedAccessToken = null, this.presence = null, this.participants = new vx((async () => {
-           const {
-             participants: xx
-           } = await (0, dx.e)("getActivityInstanceConnectedParticipants", this.discordSdk.commands.getActivityInstanceConnectedParticipants());
-           return xx.length
-         }), (xx => (0, dx.e)("subscribe", this.discordSdk.subscribe("ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", (px => {
- ... (30 more removed lines; see GitHub link above)
+         async function hP(PP, JP) {
+           const RP = await lP.appBridge.request(`${PP}.${JP}`, {});
+           if (null === RP) return null;
+           const AP = "google" === PP ? yP.GoogleAuthProvider.credential(RP.idToken) : ZP.credential({
+             idToken: RP.idToken
+           });
+           return (await yP.signInWithCredential(LP, AP)).user
```

#### 11. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L204-L242` → after: `L130-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L130-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/171.js#L130-L147) · [Before (L204-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/171.js#L204-L242)

```diff
-       }
-       async updateActivityDescription(xx) {
-         const px = ++this.activityUpdateId,
-           {
-             primary: gx,
-             secondary: Zx
-           } = "homePage" === xx ? {
-             primary: "Chilling in the Main Menu",
-             secondary: void 0
-           } : await Ix();
-         var Px, Ux;
-         px === this.activityUpdateId && (this.presence = {
-           details: gx,
-           state: Zx,
-           partyCap: (Px = "homePage" === xx, Ux = (0, Fx.f)((0, Fx.c)()), Px || Ux ? cx.e : null)
-         }, await this.sendPresence())
- ... (23 more removed lines; see GitHub link above)
+         class aP extends vP {
+           setUserProperties(PP) {
+             JP.setUserProperties(pP, PP)
+           }
+           onIdTokenChanged(PP) {
+             yP.onIdTokenChanged(LP, PP)
+           }
+           canSignIn(PP) {
+             return null !== (0, wP.d)(PP)
+           }
+           async signInWithPopup(PP) {
+             const JP = (0, wP.d)(PP);
+             if (null === JP) return console.warn(`The app can't sign in with ${PP}; check canSignIn first`), null;
+             try {
+               return await hP(JP, "signIn")
+             } catch (RP) {
+ ... (2 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L245-L253` → after: `L150-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L150-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/171.js#L150-L178) · [Before (L245-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/171.js#L245-L253)

```diff
-         })).catch((px => {
-           console.error(`Failed to update Discord activity rich presence with description="${xx}":`, px)
-         }))
-       }
-       async invite(xx, px) {
-         try {
-           return await (0, dx.e)("openInviteDialog", this.discordSdk.commands.openInviteDialog()), "dialog"
-         } catch (Zx) {
-           console.log("Discord's invite dialog didn't open, so sharing a link instead:", Zx)
+           async getCurrentUser(PP) {
+             const JP = LP.currentUser;
+             if (JP) {
+               const {
+                 signInProvider: RP
+               } = await JP.getIdTokenResult(!1);
+               if (RP === AP.l[PP]) return JP
+             }
+             const RP = (0, wP.d)(PP);
+             if (null === RP) return null;
+             try {
+               return await hP(RP, "getCurrentUser")
+             } catch (fP) {
+               return console.error(`Failed to get the current ${PP} user from the app:`, fP), null
+             }
+           }
+ ... (13 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L255-L388` → after: `L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/171.js#L180) · [Before (L255-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/171.js#L255-L388)

```diff
-         const {
-           success: gx
-         } = await (0, dx.e)("shareLink", this.discordSdk.commands.shareLink({
-           message: px,
-           custom_id: null !== xx && void 0 !== xx ? xx : void 0
-         }));
-         return gx ? "share_link" : "share_link_closed"
-       }
-       getLaunchCustomId() {
-         return this.discordSdk.customId
-       }
-       getCurrentChannelType() {
-         const {
-           channelId: xx,
-           guildId: px
-         } = this.getCurrentChannelAndGuild();
- ... (118 more removed lines; see GitHub link above)
+         return (0, GP.isMobileApp)() ? (await lP.appBridge.ready, new aP) : new TP
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/172.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/172.js` (41 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413)

#### 1. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L4-L11` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/172.js#L4) · [Before (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/172.js#L4-L11)

```diff
-   8785: (xx, px, gx) => {
-     gx.d(px, {
-       d: () => JU,
-       h: () => Ag,
-       j: () => Ib,
-       m: () => Eg
-     });
-     var Zx = {};
+   8805: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L13-L200` → after: `L6-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L6-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/172.js#L6-L49) · [Before (L13-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/172.js#L13-L200)

```diff
-       d: () => WZ,
-       i: () => VZ,
-       e: () => OZ,
-       l: () => CZ,
-       m: () => TZ,
-       n: () => kP,
-       r: () => XZ,
-       o: () => yZ,
-       v: () => wP,
-       z: () => PP,
-       A: () => aP,
-       C: () => HZ,
-       F: () => BZ,
-       J: () => bP,
-       L: () => zP,
-       N: () => sP,
- ... (172 more removed lines; see GitHub link above)
+       BloxdDiscordActivitySdk: () => TP
+     });
+     var AP = RP(8812),
+       fP = RP(436),
+       sP = RP(766),
+       SP = RP(2160),
+       GP = RP(1637),
+       lP = RP(16),
+       wP = RP(1462),
+       IP = RP(143),
+       gP = RP(1442),
+       jP = RP(1486),
+       vP = RP(3812);
+     const yP = {
+         Minigames: "Playing",
+         Puzzle: "Solving",
+ ... (28 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L202-L344` → after: `L51-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L51-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/172.js#L51-L55) · [Before (L202-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/172.js#L202-L344)

```diff
-       Nx = fx.arrayToEnum(["invalid_type", "invalid_literal", "custom", "invalid_union", "invalid_union_discriminator", "invalid_enum_value", "unrecognized_keys", "invalid_arguments", "invalid_return_type", "invalid_date", "invalid_string", "too_small", "too_big", "invalid_inters … [truncated]
-     class lx extends Error {
-       constructor(xx) {
-         var px;
-         super(), px = this, this.issues = [], this.addIssue = xx => {
-           this.issues = [...this.issues, xx]
-         }, this.addIssues = function() {
-           let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
-           px.issues = [...px.issues, ...xx]
-         };
-         const gx = new.target.prototype;
-         Object.setPrototypeOf ? Object.setPrototypeOf(this, gx) : this.__proto__ = gx, this.name = "ZodError", this.issues = xx
-       }
-       get errors() {
-         return this.issues
-       }
- ... (127 more removed lines; see GitHub link above)
+       zP = {
+         goalRush: "Playing",
+         heroesvbrainrots: "Battling",
+         hideseek: "Playing",
+         bingo: "Playing"
```

#### 4. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L346-L349` → after: `L57-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L57-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/172.js#L57-L82) · [Before (L346-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/172.js#L346-L349)

```diff
-       if (void 0 !== Px.message) return {
-         ...Px,
-         path: Ux,
-         message: Px.message
+     async function pP() {
+       const PP = (0, GP.c)(),
+         {
+           verb: JP,
+           title: RP
+         } = await async function(PP) {
+           var JP;
+           const RP = "Playing";
+           if ((0, sP.J)(PP)) return {
+             verb: RP,
+             title: "Bloxd"
+           };
+           const AP = (0, IP.n)(PP);
+           var fP;
+           if (null !== AP) return {
+             verb: null !== (fP = zP[PP]) && void 0 !== fP ? fP : yP[AP.type],
+ ... (10 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L351-L360` → after: `L84-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L84-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/172.js#L84-L89) · [Before (L351-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/172.js#L351-L360)

```diff
-       let Fx = "";
-       const fx = Zx.filter((xx => !!xx)).slice().reverse();
-       for (const zx of fx) Fx = zx(bx, {
-         data: px,
-         defaultError: Fx
-       }).message;
-       return {
-         ...Px,
-         path: Ux,
-         message: Fx
+       const AP = `${JP} in ${RP}`;
+       return (0, sP.J)(PP.lobbyName) ? {
+         primary: AP
+       } : {
+         primary: AP,
+         secondary: `Lobby ${PP.lobbyName}`
```

#### 6. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L375-L392` → after: `L94-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L94-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/172.js#L94-L107) · [Before (L375-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/172.js#L375-L392)

```diff
-       constructor() {
-         this.value = "valid"
-       }
-       AN() {
-         "valid" === this.value && (this.value = "AN")
-       }
-       abort() {
-         "aborted" !== this.value && (this.value = "aborted")
-       }
-       static mergeArray(xx, px) {
-         const gx = [];
-         for (const Zx of px) {
-           if ("aborted" === Zx.status) return hx;
-           "AN" === Zx.status && xx.AN(), gx.push(Zx.value)
-         }
-         return {
- ... (2 more removed lines; see GitHub link above)
+       constructor(PP, JP, RP) {
+         this.fetchCount = PP, this.subscribeToCount = JP, this.onChange = RP, this.count = null
+       }
+       async start() {
+         this.subscribeToCount((PP => {
+           this.set(PP)
+         })).catch((PP => {
+           console.error("Failed to follow the Discord Activity's participants:", PP)
+         }));
+         try {
+           const PP = await this.fetchCount();
+           null === this.count && (this.count = PP)
+         } catch (PP) {
+           console.error("Failed to get the Discord Activity's participants:", PP)
```

#### 7. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L395-L405` → after: `L110-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L110-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/172.js#L110-L111) · [Before (L395-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/172.js#L395-L405)

```diff
-       static async mergeObjectAsync(xx, px) {
-         const gx = [];
-         for (const Zx of px) {
-           const xx = await Zx.key,
-             px = await Zx.value;
-           gx.push({
-             key: xx,
-             value: px
-           })
-         }
-         return qx.mergeObjectSync(xx, gx)
+       getCount() {
+         return this.count
```

#### 8. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L407-L421` → after: `L113-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L113-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/172.js#L113-L114) · [Before (L407-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/172.js#L407-L421)

```diff
-       static mergeObjectSync(xx, px) {
-         const gx = {};
-         for (const Zx of px) {
-           const {
-             key: px,
-             value: Px
-           } = Zx;
-           if ("aborted" === px.status) return hx;
-           if ("aborted" === Px.status) return hx;
-           "AN" === px.status && xx.AN(), "AN" === Px.status && xx.AN(), "__proto__" === px.value || "undefined" === typeof Px.value && !Zx.alwaysSet || (gx[px.value] = Px.value)
-         }
-         return {
-           status: xx.value,
-           value: gx
-         }
+       set(PP) {
+         PP !== this.count && (this.count = PP, this.onChange())
```

#### 9. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L424-L455` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/172.js#L117) · [Before (L424-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/172.js#L424-L455)

```diff
-     const hx = Object.freeze({
-         status: "aborted"
-       }),
-       nx = xx => ({
-         status: "AN",
-         value: xx
-       }),
-       ox = xx => ({
-         status: "valid",
-         value: xx
-       }),
-       Lx = xx => "aborted" === xx.status,
-       Tx = xx => "AN" === xx.status,
-       Cx = xx => "valid" === xx.status,
-       Hx = xx => "undefined" !== typeof Promise && xx instanceof Promise;
- 
- ... (16 more removed lines; see GitHub link above)
+     var HP = RP(2298);
```

#### 10. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L457-L476` → after: `L119-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L119-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/172.js#L119-L120) · [Before (L457-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/172.js#L457-L476)

```diff
-       constructor(xx, px, gx, Zx) {
-         this._cachedPath = [], this.parent = xx, this.data = px, this._path = gx, this._key = Zx
-       }
-       get path() {
-         return this._cachedPath.length || (this._key instanceof Array ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath
-       }
-     }
-     const Qx = (xx, px) => {
-       if (Cx(px)) return {
-         success: !0,
-         data: px.value
-       };
-       if (!xx.common.issues.length) throw new Error("Validation failed but no issues detected.");
-       return {
-         success: !1,
-         get error() {
- ... (4 more removed lines; see GitHub link above)
+       constructor(PP) {
+         this.discordSdk = PP
```

#### 11. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L478-L497` → after: `L122-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L122-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/172.js#L122-L129) · [Before (L478-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/172.js#L478-L497)

```diff
-     };
- 
-     function Kx(xx) {
-       if (!xx) return {};
-       const {
-         errorMap: px,
-         invalid_type_error: gx,
-         required_error: Zx,
-         description: Px
-       } = xx;
-       if (px && (gx || Zx)) throw new Error('Can\'t use "invalid_type_error" or "required_error" in conjunction with custom error map.');
-       if (px) return {
-         errorMap: px,
-         description: Px
-       };
-       return {
- ... (4 more removed lines; see GitHub link above)
+       async getSkus() {
+         const {
+           skus: PP
+         } = await (0, HP.h)("getSkus", this.discordSdk.commands.getSkus()), JP = jP.g.get().getCurrentLanguageCode();
+         return PP.map((PP => {
+           let {
+             id: RP,
+             price: fP
```

#### 12. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L499-L506` → after: `L131-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L131-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/172.js#L131-L133) · [Before (L499-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/172.js#L499-L506)

```diff
-           return "invalid_enum_value" === px.code ? {
-             message: null !== Fx && void 0 !== Fx ? Fx : Px.defaultError
-           } : "undefined" === typeof Px.data ? {
-             message: null !== (Ux = null !== Fx && void 0 !== Fx ? Fx : Zx) && void 0 !== Ux ? Ux : Px.defaultError
-           } : "invalid_type" !== px.code ? {
-             message: Px.defaultError
-           } : {
-             message: null !== (bx = null !== Fx && void 0 !== Fx ? Fx : gx) && void 0 !== bx ? bx : Px.defaultError
+           return {
+             id: RP,
+             displayPrice: AP.k.formatPrice(fP, JP)
```

#### 13. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L508-L514` → after: `L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/172.js#L135) · [Before (L508-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/172.js#L508-L514)

```diff
-         },
-         description: Px
-       }
-     }
-     class Wx {
-       constructor(xx) {
-         this.spa = this.safeParseAsync, this._def = xx, this.parse = this.parse.bind(this), this.safeParse = this.safeParse.bind(this), this.parseAsync = this.parseAsync.bind(this), this.safeParseAsync = this.safeParseAsync.bind(this), this.spa = this.spa.bind(this), this.refine  … [truncated]
+         }))
```

#### 14. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L516-L517` → after: `L137-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L137-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/172.js#L137-L138) · [Before (L516-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/172.js#L516-L517)

```diff
-       get description() {
-         return this._def.description
+       async getEntitlements() {
+         return (await (0, HP.h)("getEntitlements", this.discordSdk.commands.getEntitlements())).entitlements
```

#### 15. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L519-L520` → after: `L140-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L140-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/172.js#L140-L143) · [Before (L519-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/172.js#L519-L520)

```diff
-       _getType(xx) {
-         return wx(xx.data)
+       startPurchase(PP) {
+         return (0, HP.h)("startPurchase", this.discordSdk.commands.startPurchase({
+           sku_id: PP
+         }))
```

#### 16. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L522-L529` → after: `L145-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L145-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/172.js#L145-L155) · [Before (L522-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/172.js#L522-L529)

```diff
-       _getOrReturnCtx(xx, px) {
-         return px || {
-           common: xx.parent.common,
-           data: xx.data,
-           parsedType: wx(xx.data),
-           schemaErrorMap: this._def.errorMap,
-           path: xx.path,
-           parent: xx.parent
+       async onEntitlementCreated(PP) {
+         const JP = JP => {
+           let {
+             entitlement: RP
+           } = JP;
+           PP(RP)
+         };
+         return await (0, HP.h)("subscribe", this.discordSdk.subscribe("ENTITLEMENT_CREATE", JP)), () => {
+           (0, HP.h)("unsubscribe", this.discordSdk.unsubscribe("ENTITLEMENT_CREATE", JP)).catch((PP => {
+             console.error("Billing: unsubscribing from Discord's ENTITLEMENT_CREATE failed:", PP)
+           }))
```

#### 17. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L532-L542` → after: `L158-L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L158-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/172.js#L158-L202) · [Before (L532-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/172.js#L532-L542)

```diff
-       _processInputParams(xx) {
-         return {
-           status: new qx,
-           ctx: {
-             common: xx.parent.common,
-             data: xx.data,
-             parsedType: wx(xx.data),
-             schemaErrorMap: this._def.errorMap,
-             path: xx.path,
-             parent: xx.parent
-           }
+     }
+     var nP = function(PP) {
+         return PP.APPLICATION_COMMANDS = "applications.commands", PP.IDENTIFY = "identify", PP.GUILDS = "guilds", PP.READ_DM_CHANNELS = "dm_channels.read", PP.WRITE_ACTIVITIES = "rpc.activities.write", PP
+       }(nP || {}),
+       DP = function(PP) {
+         return PP[PP.PLAYING = 0] = "PLAYING", PP
+       }(DP || {});
+     class TP {
+       constructor(PP) {
+         this.discordSdk = PP, this.guildNameCache = {}, this.startTime = Date.now(), this.cachedAccessToken = null, this.activityUpdateId = 0, this.authenticatedAccessToken = null, this.presence = null, this.participants = new LP((async () => {
+           const {
+             participants: PP
+           } = await (0, HP.h)("getActivityInstanceConnectedParticipants", this.discordSdk.commands.getActivityInstanceConnectedParticipants());
+           return PP.length
+         }), (PP => (0, HP.h)("subscribe", this.discordSdk.subscribe("ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", (JP => {
+           let {
+ ... (29 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L545-L565` → after: `L205-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L205-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/172.js#L205-L236) · [Before (L545-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/172.js#L545-L565)

```diff
-       _parseSync(xx) {
-         const px = this._parse(xx);
-         if (Hx(px)) throw new Error("Synchronous parse encountered promise.");
-         return px
-       }
-       _parseAsync(xx) {
-         const px = this._parse(xx);
-         return Promise.resolve(px)
-       }
-       parse(xx, px) {
-         const gx = this.safeParse(xx, px);
-         if (gx.success) return gx.data;
-         throw gx.error
-       }
-       safeParse(xx, px) {
-         var gx;
- ... (5 more removed lines; see GitHub link above)
+       async updateActivityDescription(PP) {
+         const JP = ++this.activityUpdateId,
+           {
+             primary: RP,
+             secondary: AP
+           } = "homePage" === PP ? {
+             primary: "Chilling in the Main Menu",
+             secondary: void 0
+           } : await pP();
+         var fP, sP;
+         JP === this.activityUpdateId && (this.presence = {
+           details: RP,
+           state: AP,
+           partyCap: (fP = "homePage" === PP, sP = (0, GP.h)((0, GP.c)()), fP || sP ? xP.d : null)
+         }, await this.sendPresence())
+       }
+ ... (16 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L567-L590` → after: `L238-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L238-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/172.js#L238-L239) · [Before (L567-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/172.js#L567-L590)

```diff
-             path: (null === px || void 0 === px ? void 0 : px.path) || [],
-             schemaErrorMap: this._def.errorMap,
-             parent: null,
-             data: xx,
-             parsedType: wx(xx)
-           },
-           Px = this._parseSync({
-             data: xx,
-             path: Zx.path,
-             parent: Zx
-           });
-         return Qx(Zx, Px)
-       }
-       async parseAsync(xx, px) {
-         const gx = await this.safeParseAsync(xx, px);
-         if (gx.success) return gx.data;
- ... (8 more removed lines; see GitHub link above)
+             timestamps: {
+               start: this.startTime
```

#### 20. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L592-L663` → after: `L241-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L241-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/172.js#L241-L243) · [Before (L592-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/172.js#L592-L663)

```diff
-             path: (null === px || void 0 === px ? void 0 : px.path) || [],
-             schemaErrorMap: this._def.errorMap,
-             parent: null,
-             data: xx,
-             parsedType: wx(xx)
-           },
-           Zx = this._parse({
-             data: xx,
-             path: gx.path,
-             parent: gx
-           }),
-           Px = await (Hx(Zx) ? Zx : Promise.resolve(Zx));
-         return Qx(gx, Px)
-       }
-       refine(xx, px) {
-         const gx = xx => "string" === typeof px || "undefined" === typeof px ? {
- ... (56 more removed lines; see GitHub link above)
+             party: null === AP ? void 0 : {
+               size: AP
+             }
```

#### 21. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L665-L707` → after: `L245-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L245-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/172.js#L245-L247) · [Before (L665-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/172.js#L665-L707)

```diff
-         })
-       }
-       default (xx) {
-         const px = "function" === typeof xx ? xx : () => xx;
-         return new Wp({
-           ...Kx(this._def),
-           innerType: this,
-           defaultValue: px,
-           typeName: mp.ZodDefault
-         })
-       }
-       brand() {
-         return new Mp({
-           typeName: mp.ZodBranded,
-           type: this,
-           ...Kx(this._def)
- ... (27 more removed lines; see GitHub link above)
+         })).catch((JP => {
+           console.error(`Failed to update Discord activity rich presence with description="${PP}":`, JP)
+         }))
```

#### 22. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L709-L822` → after: `L249-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L249-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/172.js#L249-L251) · [Before (L709-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/172.js#L709-L822)

```diff
-     }
-     const tx = /^c[^\s-]{8,}$/i,
-       Ox = /^[0-9a-z]+$/,
-       Vx = /^[0-9A-HJKMNP-TV-Z]{26}$/,
-       Mx = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,
-       Gx = /^[a-z0-9_-]{21}$/i,
-       Sx = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(? … [truncated]
-       ux = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i;
-     let ix;
-     const rx = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
-       mx = /^(([a-f0-9]{1,4}:){7}|::([a-f0-9]{1,4}:){0,6}|([a-f0-9]{1,4}:){1}:([a-f0-9]{1,4}:){0,5}|([a-f0-9]{1,4}:){2}:([a-f0-9]{1,4}:){0,4}|([a-f0-9]{1,4}:){3}:([a-f0-9]{1,4}:){0,3}|([a-f0-9]{1,4}:){4}:([a-f0-9]{1,4}:){0,2}|([a-f0-9]{1,4}:){5}:([a-f0-9]{1,4}:){0,1})([a-f0-9]{1, … [truncated]
-       Ex = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,
-       jx = "((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))",
-       Rx = new RegExp(`^${jx}$`);
- 
-     function Ax(xx) {
- ... (98 more removed lines; see GitHub link above)
+       async invite(PP, JP) {
+         try {
+           return await (0, HP.h)("openInviteDialog", this.discordSdk.commands.openInviteDialog()), "dialog"
```

#### 23. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L824-L894` → after: `L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/172.js#L253) · [Before (L824-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/172.js#L824-L894)

```diff
-           gx = this._getOrReturnCtx(xx, gx), Yx(gx, {
-             validation: "url",
-             code: Nx.invalid_string,
-             message: Px.message
-           }), px.AN()
-         } else if ("regex" === Px.kind) {
-           Px.regex.lastIndex = 0;
-           Px.regex.test(xx.data) || (gx = this._getOrReturnCtx(xx, gx), Yx(gx, {
-             validation: "regex",
-             code: Nx.invalid_string,
-             message: Px.message
-           }), px.AN())
-         } else if ("trim" === Px.kind) xx.data = xx.data.trim();
-         else if ("includes" === Px.kind) xx.data.includes(Px.value, Px.position) || (gx = this._getOrReturnCtx(xx, gx), Yx(gx, {
-           code: Nx.invalid_string,
-           validation: {
- ... (55 more removed lines; see GitHub link above)
+           console.log("Discord's invite dialog didn't open, so sharing a link instead:", AP)
```

#### 24. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L897-L1157` → after: `L263-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L263-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/172.js#L263-L264) · [Before (L897-L1157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/172.js#L897-L1157)

```diff
-       _regex(xx, px, gx) {
-         return this.refinement((px => xx.test(px)), {
-           validation: px,
-           code: Nx.invalid_string,
-           ...Xx.errToObj(gx)
-         })
-       }
-       _addCheck(xx) {
-         return new gp({
-           ...this._def,
-           checks: [...this._def.checks, xx]
-         })
-       }
-       email(xx) {
-         return this._addCheck({
-           kind: "email",
- ... (245 more removed lines; see GitHub link above)
+       getLaunchCustomId() {
+         return this.discordSdk.customId
```

#### 25. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1159-L1167` → after: `L266-L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L266-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/172.js#L266-L281) · [Before (L1159-L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/172.js#L1159-L1167)

```diff
-       _parse(xx) {
-         this._def.coerce && (xx.data = Number(xx.data));
-         if (this._getType(xx) !== ax.number) {
-           const px = this._getOrReturnCtx(xx);
-           return Yx(px, {
-             code: Nx.invalid_type,
-             expected: ax.number,
-             received: px.parsedType
-           }), hx
+       getCurrentChannelType() {
+         const {
+           channelId: PP,
+           guildId: JP
+         } = this.getCurrentChannelAndGuild();
+         return null !== JP ? fP.b.GUILD : null !== PP ? fP.b.DM : null
+       }
+       getRequiredScopeForCurrentChannel() {
+         const PP = this.getCurrentChannelType(),
+           JP = [nP.APPLICATION_COMMANDS, nP.IDENTIFY, nP.GUILDS, nP.WRITE_ACTIVITIES];
+         switch (PP) {
+           case fP.b.DM:
+           case fP.b.GUILD:
+             return [...JP];
+           default:
+             throw new Error(`Unknown Discord channel type: ${PP}`)
```

#### 26. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1169-L1203` → after: `L283-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L283-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/172.js#L283-L288) · [Before (L1169-L1203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/172.js#L1169-L1203)

```diff
-         let px;
-         const gx = new qx;
-         for (const Zx of this._def.checks)
-           if ("int" === Zx.kind) fx.isInteger(xx.data) || (px = this._getOrReturnCtx(xx, px), Yx(px, {
-             code: Nx.invalid_type,
-             expected: "integer",
-             received: "float",
-             message: Zx.message
-           }), gx.AN());
-           else if ("min" === Zx.kind) {
-           (Zx.inclusive ? xx.data < Zx.value : xx.data <= Zx.value) && (px = this._getOrReturnCtx(xx, px), Yx(px, {
-             code: Nx.too_small,
-             minimum: Zx.value,
-             type: "number",
-             inclusive: Zx.inclusive,
-             exact: !1,
- ... (19 more removed lines; see GitHub link above)
+       }
+       getCurrentChannelAndGuild() {
+         const {
+           channelId: PP,
+           guildId: JP
+         } = this.discordSdk;
```

#### 27. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1205-L1206` → after: `L290-L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L290-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/172.js#L290-L291) · [Before (L1205-L1206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/172.js#L1205-L1206)

```diff
-           status: gx.value,
-           value: xx.data
+           channelId: null !== PP && void 0 !== PP ? PP : null,
+           guildId: null !== JP && void 0 !== JP ? JP : null
```

#### 28. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1209-L1210` → after: `L294-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L294-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/172.js#L294-L305) · [Before (L1209-L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/172.js#L1209-L1210)

```diff
-       gte(xx, px) {
-         return this.setLimit("min", xx, !0, Xx.toString(px))
+       async askDiscordUserForAuthorization() {
+         const PP = this.getRequiredScopeForCurrentChannel(),
+           {
+             code: JP
+           } = await (0, HP.h)("authorize", this.discordSdk.commands.authorize({
+             client_id: wP.d.discordClientID,
+             response_type: "code",
+             state: "",
+             prompt: "none",
+             scope: PP
+           }));
+         return JP
```

#### 29. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1212-L1213` → after: `L307-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L307-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/172.js#L307-L308) · [Before (L1212-L1213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/172.js#L1212-L1213)

```diff
-       gt(xx, px) {
-         return this.setLimit("min", xx, !1, Xx.toString(px))
+       getCachedAccessToken() {
+         return this.cachedAccessToken
```

#### 30. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1215-L1216` → after: `L310-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L310-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/172.js#L310-L311) · [Before (L1215-L1216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/172.js#L1215-L1216)

```diff
-       lte(xx, px) {
-         return this.setLimit("max", xx, !0, Xx.toString(px))
+       setCachedAccessToken(PP) {
+         this.cachedAccessToken = PP
```

#### 31. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1218-L1219` → after: `L313-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L313-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/172.js#L313-L314) · [Before (L1218-L1219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/172.js#L1218-L1219)

```diff
-       lt(xx, px) {
-         return this.setLimit("max", xx, !1, Xx.toString(px))
+       isAuthenticatedWith(PP) {
+         return this.authenticatedAccessToken === PP
```

#### 32. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1221-L1230` → after: `L316-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L316-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/172.js#L316-L317) · [Before (L1221-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/172.js#L1221-L1230)

```diff
-       setLimit(xx, px, gx, Zx) {
-         return new Pp({
-           ...this._def,
-           checks: [...this._def.checks, {
-             kind: xx,
-             value: px,
-             inclusive: gx,
-             message: Xx.toString(Zx)
-           }]
-         })
+       registerGuild(PP, JP) {
+         this.guildNameCache[PP] = JP
```

#### 33. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1232-L1236` → after: `L319-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L319-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/172.js#L319-L324) · [Before (L1232-L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/172.js#L1232-L1236)

```diff
-       _addCheck(xx) {
-         return new Pp({
-           ...this._def,
-           checks: [...this._def.checks, xx]
-         })
+       async authenticate(PP) {
+         await (0, HP.h)("authenticate", this.discordSdk.commands.authenticate({
+           access_token: PP
+         }));
+         const JP = null === this.authenticatedAccessToken;
+         this.authenticatedAccessToken = PP, JP && this.participants.start().then((() => this.sendPresence()))
```

#### 34. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1238-L1242` → after: `L326-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L326-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/172.js#L326-L334) · [Before (L1238-L1242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/172.js#L1238-L1242)

```diff
-       int(xx) {
-         return this._addCheck({
-           kind: "int",
-           message: Xx.toString(xx)
-         })
+       async getUserLocale() {
+         try {
+           const {
+             locale: PP
+           } = await (0, HP.h)("userSettingsGetLocale", this.discordSdk.commands.userSettingsGetLocale());
+           return PP
+         } catch (PP) {
+           return console.error("Failed to get user locale from Discord:", PP), null
+         }
```

#### 35. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1244-L1250` → after: `L336-L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L336-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/172.js#L336-L339) · [Before (L1244-L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/172.js#L1244-L1250)

```diff
-       positive(xx) {
-         return this._addCheck({
-           kind: "min",
-           value: 0,
-           inclusive: !1,
-           message: Xx.toString(xx)
-         })
+       async getChannelName(PP) {
+         return (0, HP.h)("getChannel", this.discordSdk.commands.getChannel({
+           channel_id: PP
+         })).then((PP => PP.name)).catch((() => "Your Current Discord Chat"))
```

#### 36. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1252-L1257` → after: `L341-L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L341-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/172.js#L341-L346) · [Before (L1252-L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/172.js#L1252-L1257)

```diff
-       negative(xx) {
-         return this._addCheck({
-           kind: "max",
-           value: 0,
-           inclusive: !1,
-           message: Xx.toString(xx)
+       async getDiscordContextFromChannelId(PP) {
+         const JP = await this.getChannelName(PP);
+         return fP.g.from({
+           type: fP.b.DM,
+           channelId: PP,
+           channelName: JP
```

#### 37. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1260-L1265` → after: `L349-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L349-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/172.js#L349-L354) · [Before (L1260-L1265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/172.js#L1260-L1265)

```diff
-       nonpositive(xx) {
-         return this._addCheck({
-           kind: "max",
-           value: 0,
-           inclusive: !0,
-           message: Xx.toString(xx)
+       getDiscordContextFromGuildId(PP) {
+         const JP = this.guildNameCache[PP];
+         return (0, sP.J)(JP) ? null : fP.e.from({
+           type: fP.b.GUILD,
+           guildId: PP,
+           guildName: JP
```

#### 38. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1268-L1274` → after: `L357-L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L357-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/172.js#L357-L367) · [Before (L1268-L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/172.js#L1268-L1274)

```diff
-       nonnegative(xx) {
-         return this._addCheck({
-           kind: "min",
-           value: 0,
-           inclusive: !0,
-           message: Xx.toString(xx)
-         })
+       async getCurrentDiscordContext() {
+         const {
+           channelId: PP,
+           guildId: JP
+         } = this.getCurrentChannelAndGuild();
+         return null !== JP ? this.getDiscordContextFromGuildId(JP) : null !== PP ? this.getDiscordContextFromChannelId(PP) : null
+       }
+       async openExternalLink(PP) {
+         await (0, HP.h)("openExternalLink", this.discordSdk.commands.openExternalLink({
+           url: PP
+         }))
```

#### 39. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1276-L1281` → after: `L369-L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L369-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/172.js#L369-L370) · [Before (L1276-L1281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/172.js#L1276-L1281)

```diff
-       multipleOf(xx, px) {
-         return this._addCheck({
-           kind: "multipleOf",
-           value: xx,
-           message: Xx.toString(px)
-         })
+       exit(PP) {
+         console.log("Exiting Discord Activity:", PP), this.discordSdk.close(AP.o.CLOSE_NORMAL, PP)
```

#### 40. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1283-L1287` → after: `L372-L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L372-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/172.js#L372-L373) · [Before (L1283-L1287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/172.js#L1283-L1287)

```diff
-       finite(xx) {
-         return this._addCheck({
-           kind: "finite",
-           message: Xx.toString(xx)
-         })
+       isMobilePlatform() {
+         return this.discordSdk.platform === AP.g.MOBILE
```

#### 41. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1289-L1299` → after: `L375-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L375-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/172.js#L375-L387) · [Before (L1289-L1299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/172.js#L1289-L1299)

```diff
-       safe(xx) {
-         return this._addCheck({
-           kind: "min",
-           inclusive: !0,
-           value: Number.MIN_SAFE_INTEGER,
-           message: Xx.toString(xx)
-         })._addCheck({
-           kind: "max",
-           inclusive: !0,
-           value: Number.MAX_SAFE_INTEGER,
-           message: Xx.toString(xx)
+       applyDiscordSafeAreaNotch() {
+         const PP = getComputedStyle(document.documentElement),
+           JP = (JP, RP) => {
+             const AP = parseFloat(PP.getPropertyValue(`--discord-safe-area-inset-${JP}`));
+             return isNaN(AP) || 0 === RP ? 0 : AP / RP * 100
+           };
+         lP.e.set({
+           notchSize: {
+             top: JP("top", window.innerHeight),
+             right: Math.max(JP("right", window.innerWidth), 7),
+             bottom: 0,
+             left: JP("left", window.innerWidth)
+           }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/173.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/173.js` (29 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e)

#### 1. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L4` → after: `L4-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/173.js#L4-L11) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/173.js#L4)

```diff
-   8791: (xx, px, gx) => {
+   8812: (PP, JP, RP) => {
+     RP.d(JP, {
+       d: () => ks,
+       g: () => ER,
+       k: () => HS,
+       o: () => tR
+     });
+     var AP = {};
```

#### 2. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L6-L7` → after: `L13-L5253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L13-L5253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/173.js#L13-L5253) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/173.js#L6-L7)

```diff
-       BloxdMsnAccountSdk: () => sx,
-       MsnSdkAdaptor: () => lx
+       d: () => FA,
+       h: () => eA,
+       f: () => qA,
+       j: () => YA,
+       l: () => aA,
+       p: () => wf,
+       u: () => OA,
+       r: () => rA,
+       x: () => jf,
+       B: () => Af,
+       D: () => gf,
+       E: () => iA,
+       H: () => WA,
+       J: () => sf,
+       K: () => lf,
+       N: () => If,
+ ... (5225 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L9-L15` → after: `L5255-L5264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR5255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L5255-L5264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/173.js#L5255-L5264) · [Before (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/173.js#L9-L15)

```diff
-     var Zx = gx(1622),
-       Px = gx(1412),
-       Ux = gx(5568),
-       bx = gx(757),
-       Fx = gx(2135);
-     const fx = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
-     let zx = null;
+     const Cf = wR({
+         code: bJ(),
+         message: tJ().optional()
+       }),
+       Mf = wR({
+         evt: tJ().nullable(),
+         nonce: tJ().nullable(),
+         data: sR().nullable(),
+         cmd: tJ()
+       }).passthrough();
```

#### 4. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L17-L21` → after: `L5266-L5292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR5266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L5266-L5292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/173.js#L5266-L5292) · [Before (L17-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/173.js#L17-L21)

```diff
-     function kx() {
-       return zx ??= async function() {
-         await (0, Px.b)(fx, {}, !1);
-         for (let xx = 0; xx < 50 && !window.$msstart; xx++) await (0, bx.Z)(100)
-       }(), zx
+     function Uf(PP) {
+       const JP = Mf.parse(PP);
+       return null != JP.evt ? JP.evt === vf ? pf.parse(JP) : function(PP) {
+         const JP = PP.evt;
+         if (!(JP in yf)) throw new Error(`Unrecognized event type ${PP.evt}`);
+         return Hf[JP].payload.parse(PP)
+       }(Lf.parse(JP)) : function(PP) {
+         return Object.assign(Object.assign({}, PP), {
+           data: Qf(PP)
+         })
+       }(Bf.passthrough().parse(JP))
+     }
+ 
+     function tf(PP, JP, RP) {
+       let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {};
+       const fP = iA.extend({
+ ... (11 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L24-L30` → after: `L5433-L5558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR5433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L5433-L5558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/173.js#L5433-L5558) · [Before (L24-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/173.js#L24-L30)

```diff
-       constructor() {}
-       static async setup() {
-         if (null !== (0, Fx.e)()) return new sx;
-         try {
-           await Promise.race([kx(), (0, bx.Z)(1e4).then((() => {
-             throw new Error("Not loaded after 10000ms")
-           }))])
+       getTransfer(PP) {
+         var JP;
+         switch (PP.cmd) {
+           case YA.SUBSCRIBE:
+           case YA.UNSUBSCRIBE:
+             return;
+           default:
+             return null !== (JP = PP.transfer) && void 0 !== JP ? JP : void 0
+         }
+       }
+       constructor(PP, JP) {
+         var RP;
+         if (this.sdkVersion = "2.5.0", this.mobileAppVersion = null, this.source = null, this.sourceOrigin = "", this.eventBus = new gP, this.pendingCommands = new Map, this.sendCommand = PP => {
+             var JP;
+             if (null == this.source) throw new Error("Attempting to send message before initialization");
+             const RP = Ns();
+ ... (110 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L32` → after: `L5560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR5560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L5560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/173.js#L5560) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/173.js#L32)

```diff
-           return console.error("MSN Play SDK failed to load, so MSN Play accounts are unavailable:", xx), null
+           return -1
```

#### 7. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L34` → after: `L5562-L5578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR5562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L5562-L5578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/173.js#L5562-L5578) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/173.js#L34)

```diff
-         return window.$msstart ? new sx : (console.error("MSN Play SDK script loaded but window.$msstart is missing, so MSN Play accounts are unavailable"), null)
+         return -1
+       }
+       handshake() {
+         var PP;
+         const JP = {
+             v: 1,
+             encoding: "json",
+             client_id: this.clientId,
+             frame_id: this.frameId
+           },
+           RP = this.parseMajorMobileVersion();
+         (this.platform === ER.DESKTOP || RP >= 250) && (JP.sdk_version = this.sdkVersion), null === (PP = this.source) || void 0 === PP || PP.postMessage([cs.HANDSHAKE, JP], this.sourceOrigin)
+       }
+       addOnReadyListener() {
+         this.eventBus.once(yf.READY, (() => {
+           this.overrideConsoleLogging(), this.isReady = !0
+ ... (1 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L36-L38` → after: `L5580-L5606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR5580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L5580-L5606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/173.js#L5580-L5606) · [Before (L36-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/173.js#L36-L38)

```diff
-       async getSignedInUser() {
-         const xx = (0, Fx.e)();
-         if (null !== xx) return xx;
+       overrideConsoleLogging() {
+         if (this.configuration.disableConsoleLogOverride) return;
+         const PP = (PP, JP) => {
+           this.commands.captureLog({
+             level: PP,
+             message: JP
+           })
+         };
+         ms.forEach((JP => {
+           ! function(PP, JP, RP) {
+             const AP = PP[JP],
+               fP = PP;
+             AP && (PP[JP] = function() {
+               const PP = [].slice.call(arguments),
+                 sP = "" + PP.join(" ");
+               RP(JP, sP), AP.apply(fP, PP)
+ ... (11 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L40-L42` → after: `L5608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR5608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L5608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/173.js#L5608) · [Before (L40-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/173.js#L40-L42)

```diff
-           return await Promise.race([window.$msstart.getSignedInUserAsync(), (0, bx.Z)(1e4).then((() => {
-             throw new Error("No answer after 10000ms")
-           }))])
+           AP = Uf(PP)
```

#### 10. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L44` → after: `L5610-L5619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR5610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L5610-L5619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/173.js#L5610-L5619) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/173.js#L44)

```diff
-           return "USER_NOT_CONSENTED" !== (null === px || void 0 === px ? void 0 : px.code) && console.error("Failed to get the signed-in MSN Play player:", px), null
+           return console.error("Failed to parse", PP), void console.error(fP)
+         }
+         if ("DISPATCH" === AP.cmd) this.eventBus.emit(AP.evt, AP.data);
+         else {
+           if (AP.evt === vf) {
+             if (null != AP.nonce) return null === (JP = this.pendingCommands.get(AP.nonce)) || void 0 === JP || JP.reject(AP.data), void this.pendingCommands.delete(AP.nonce);
+             this.eventBus.emit("error", new Ws(AP.data.code, AP.data.message))
+           }
+           if (null == AP.nonce) return void console.error("Missing nonce", PP);
+           null === (RP = this.pendingCommands.get(AP.nonce)) || void 0 === RP || RP.resolve(AP), this.pendingCommands.delete(AP.nonce)
```

#### 11. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L47-L49` → after: `L5622-L5623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR5622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L5622-L5623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/173.js#L5622-L5623) · [Before (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/173.js#L47-L49)

```diff
-       async signIn() {
-         var xx;
-         return null !== (xx = (0, Fx.e)()) && void 0 !== xx ? xx : await window.$msstart.signInAsync()
+       _getSearch() {
+         return "undefined" === typeof window ? "" : window.location.search
```

#### 12. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L52-L89` → after: `L5626-L6243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR5626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L5626-L6243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/173.js#L5626-L6243) · [Before (L52-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/173.js#L52-L89)

```diff
-     const ax = 20,
-       wx = {
-         top: [{
-           width: 970,
-           height: 250
-         }, {
-           width: 728,
-           height: 90
-         }, {
-           width: 320,
-           height: 50
-         }],
-         right: [{
-           width: 300,
-           height: 600
-         }, {
- ... (22 more removed lines; see GitHub link above)
+     var qs, es = 1e9,
+       ds = !0,
+       Ks = "[DecimalError] ",
+       Bs = Ks + "Invalid argument: ",
+       Qs = Ks + "Exponent out of range: ",
+       Cs = Math.floor,
+       Ms = Math.pow,
+       Us = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
+       ts = 1e7,
+       bs = 9007199254740991,
+       Vs = Cs(1286742750677284.5),
+       Es = {};
+ 
+     function us(PP, JP) {
+       var RP, AP, fP, sP, SP, GP, lP, wP, IP = PP.constructor,
+         gP = IP.precision;
+ ... (602 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L92-L101` → after: `L6246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR6246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L6246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/173.js#L6246) · [Before (L92-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/173.js#L92-L101)

```diff
-         leaderboard: {
-           1: ["right", "left"],
-           5: ["top", "left"]
-         },
-         square: {
-           1: []
-         },
-         skyscraper: {
-           2: []
-         }
+         exports: {}
```

#### 14. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L103-L105` → after: `L6248-L6306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR6248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L6248-L6306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/173.js#L6248-L6306) · [Before (L103-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/173.js#L103-L105)

```diff
-     class lx extends Zx.d {
-       constructor() {
-         super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
+     LS || (LS = 1, function(PP, JP) {
+       var RP = "__lodash_hash_undefined__",
+         AP = 9007199254740991,
+         sP = "[object Arguments]",
+         SP = "[object Array]",
+         GP = "[object Boolean]",
+         lP = "[object Date]",
+         wP = "[object Error]",
+         IP = "[object Function]",
+         gP = "[object Map]",
+         jP = "[object Number]",
+         vP = "[object Object]",
+         yP = "[object Promise]",
+         zP = "[object RegExp]",
+         pP = "[object Set]",
+         xP = "[object String]",
+ ... (43 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L107-L108` → after: `L6308-L6314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR6308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L6308-L6314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/173.js#L6308-L6314) · [Before (L107-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/173.js#L107-L108)

```diff
-       static async setup() {
-         return await kx(), new lx
+ 
+       function KP(PP) {
+         var JP = -1,
+           RP = Array(PP.size);
+         return PP.forEach((function(PP, AP) {
+           RP[++JP] = [AP, PP]
+         })), RP
```

#### 16. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L110-L111` → after: `L6316-L6320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR6316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L6316-L6320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/173.js#L6316-L6320) · [Before (L110-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/173.js#L110-L111)

```diff
-       playVideoAd(xx, px) {
-         this.playVideoOrRewarded("video", xx, xx)
+ 
+       function BP(PP, JP) {
+         return function(RP) {
+           return PP(JP(RP))
+         }
```

#### 17. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L113-L114` → after: `L6322-L6328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR6322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L6322-L6328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/173.js#L6322-L6328) · [Before (L113-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/173.js#L113-L114)

```diff
-       playRewarded(xx, px) {
-         this.playVideoOrRewarded("rewarded", xx, px)
+ 
+       function QP(PP) {
+         var JP = -1,
+           RP = Array(PP.size);
+         return PP.forEach((function(PP) {
+           RP[++JP] = PP
+         })), RP
```

#### 18. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L116-L119` → after: `L6330-L6370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR6330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L6330-L6370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/173.js#L6330-L6370) · [Before (L116-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/173.js#L116-L119)

```diff
-       canShowBloxdAd(xx) {
-         for (const px in Nx)
-           if (xx.adId in Nx[px]) return !1;
-         return !0
+       var CP = Array.prototype,
+         MP = Function.prototype,
+         UP = Object.prototype,
+         tP = XP["__core-js_shared__"],
+         bP = function() {
+           var PP = /[^.]+$/.exec(tP && tP.keys && tP.keys.IE_PROTO || "");
+           return PP ? "Symbol(src)_1." + PP : ""
+         }(),
+         VP = MP.toString,
+         EP = UP.hasOwnProperty,
+         uP = UP.toString,
+         PJ = RegExp("^" + VP.call(EP).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
+         JJ = XP.Symbol,
+         RJ = XP.Uint8Array,
+         AJ = BP(Object.getPrototypeOf, Object),
+         fJ = Object.create,
+ ... (25 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L121-L135` → after: `L6372-L6575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR6372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L6372-L6575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/173.js#L6372-L6575) · [Before (L121-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/173.js#L121-L135)

```diff
-       async renderBanner(xx) {
-         if (null !== this.currentlyShowingBannerPlacement) return void console.log(`AD ${(0,Ux.b)(xx)}: msn placement is already showing so not requesting`);
-         const px = Nx[xx.adType][xx.adId];
-         if ((0, bx.P)(px)) return void console.warn(`AD ${(0,Ux.b)(xx)}: no msn placement is configured for this bloxd placement so not showing any ad`);
-         const gx = [];
-         for (const Zx of px)
-           for (const xx of wx[Zx])
-             if (xx.width <= window.innerWidth - 40 && xx.height <= window.innerHeight - 40) {
-               const px = {
-                 placement: Zx,
-                 width: xx.width,
-                 height: xx.height
-               };
-               if (!gx.some((xx => cx(px, xx)))) {
-                 gx.push(px);
+ 
+       function TJ(PP) {
+         var JP = -1,
+           RP = PP ? PP.length : 0;
+         for (this.clear(); ++JP < RP;) {
+           var AP = PP[JP];
+           this.set(AP[0], AP[1])
+         }
+       }
+ 
+       function hJ(PP) {
+         var JP = -1,
+           RP = PP ? PP.length : 0;
+         for (this.clear(); ++JP < RP;) {
+           var AP = PP[JP];
+           this.set(AP[0], AP[1])
+ ... (188 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L138-L147` → after: `L6578-L6639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR6578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L6578-L6639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/173.js#L6578-L6639) · [Before (L138-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/173.js#L138-L147)

```diff
-             } if (gx.length > 0) {
-           console.log(`AD ${(0,Ux.b)(xx)}: Attempting to show msn units: `, gx);
-           const px = gx.map((xx => `${xx.placement}:${xx.width}x${xx.height}`));
-           this.currentlyShowingBannerPlacement = {
-             placementId: (0, Ux.b)(xx),
-             renderPromise: window.$msstart.showDisplayAdsAsync(px).then((() => {
-               console.log(`AD ${(0,Ux.b)(xx)}: Successfully request msn banner ad`)
-             })).catch((px => {
-               console.log(`AD ${(0,Ux.b)(xx)}: Error while requesting msn banner ad`, px)
-             }))
+               zP || (zP = "constructor" == jP)
+             }
+             if (yP && !zP) {
+               var HP = PP.constructor,
+                 ZP = JP.constructor;
+               HP == ZP || !("constructor" in PP) || !("constructor" in JP) || "function" == typeof HP && HP instanceof HP && "function" == typeof ZP && ZP instanceof ZP || (yP = !1)
+             }
+             return sP.delete(PP), sP.delete(JP), yP
+           }(PP, JP, RP, AP, fP, IP))
+         }(PP, JP, oJ, RP, AP, fP))
+       }
+ 
+       function NJ(PP) {
+         return !(!fR(PP) || (JP = PP, bP && bP in JP)) && (RR(PP) || dP(PP) ? PJ : iP).test(bJ(PP));
+         var JP
+       }
+ ... (46 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L149` → after: `L6641-L6651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR6641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L6641-L6651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/173.js#L6641-L6651) · [Before (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/173.js#L149)

```diff
-         } else console.warn(`AD ${(0,Ux.b)(xx)}: couldn't find an msn unit that fit screen size`)
+         }(PP) : function(PP) {
+           return QJ(PP) ? (JP = tJ(PP), function(PP) {
+             return null == PP ? void 0 : PP[JP]
+           }) : function(PP) {
+             return function(JP) {
+               return rJ(JP, PP)
+             }
+           }(PP);
+           var JP
+         }(PP);
+         var JP, RP
```

#### 22. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L151-L152` → after: `L6653-L6662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR6653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L6653-L6662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/173.js#L6653-L6662) · [Before (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/173.js#L151-L152)

```diff
-       async clearBanner(xx) {
-         null !== this.currentlyShowingBannerPlacement && (0, Ux.b)(xx) === this.currentlyShowingBannerPlacement.placementId && (console.log(`AD ${(0,Ux.b)(xx)}: Attempting to clear msn banner ads for banner`, xx), await this.clearAllBannerAds())
+ 
+       function FJ(PP) {
+         if (! function(PP) {
+             var JP = PP && PP.constructor,
+               RP = "function" == typeof JP && JP.prototype || UP;
+             return PP === RP
+           }(PP)) return GJ(PP);
+         var JP = [];
+         for (var RP in Object(PP)) EP.call(PP, RP) && "constructor" != RP && JP.push(RP);
+         return JP
```

#### 23. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L154-L161` → after: `L6664-L6784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR6664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L6664-L6784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/173.js#L6664-L6784) · [Before (L154-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/173.js#L154-L161)

```diff
-       async clearAllBannerAds() {
-         try {
-           if (this.isCurrentlyClearingAllBanners) return;
-           this.isCurrentlyClearingAllBanners = !0, null !== this.currentlyShowingBannerPlacement && await this.currentlyShowingBannerPlacement.renderPromise, await window.$msstart.hideDisplayAdsAsync(), console.log("AD: Successfully cleared all msn banner ads")
-         } catch (xx) {
-           console.log("AD: Error while clearing all msn banner ads", xx)
-         } finally {
-           this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
+ 
+       function kJ(PP) {
+         return PR(PP) ? PP : UJ(PP)
+       }
+ 
+       function qJ(PP, JP, RP, AP, fP, sP) {
+         var SP = 2 & fP,
+           GP = PP.length,
+           lP = JP.length;
+         if (GP != lP && !(SP && lP > GP)) return !1;
+         var wP = sP.get(PP);
+         if (wP && sP.get(JP)) return wP == JP;
+         var IP = -1,
+           gP = !0,
+           jP = 1 & fP ? new aJ : void 0;
+         for (sP.set(PP, JP), sP.set(JP, PP); ++IP < GP;) {
+ ... (105 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L164-L166` → after: `L6788-L6797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR6788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L6788-L6797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/173.js#L6788-L6797) · [Before (L164-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/173.js#L164-L166)

```diff
-       playVideoOrRewarded(xx, px, gx) {
-         const Zx = px => {
-           console.error(`AD: Error while playing MSN ${xx} ad: `, px), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), gx()
+ 
+       function VJ(PP, JP) {
+         if ("function" != typeof PP || JP && "function" != typeof JP) throw new TypeError("Expected a function");
+         var RP = function() {
+           var AP = arguments,
+             fP = JP ? JP.apply(this, AP) : AP[0],
+             sP = RP.cache;
+           if (sP.has(fP)) return sP.get(fP);
+           var SP = PP.apply(this, AP);
+           return RP.cache = sP.set(fP, SP), SP
```

#### 25. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L168-L182` → after: `L6799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR6799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L6799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/173.js#L6799) · [Before (L168-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/173.js#L168-L182)

```diff
-         if (window.$msstart) {
-           console.log(`AD: Attempting to play MSN ${xx} ad`), document.getElementById("GenericVideoWrapper").style.display = "flex";
-           const gx = async () => {
-             try {
-               const gx = await window.$msstart.loadAdsAsync("rewarded" === xx),
-                 Zx = await window.$msstart.showAdsAsync(gx.instanceId);
-               this.clearAllBannerAds(), await Zx.showAdsCompletedAsync, console.log(`AD: Successfully finished MSN ${xx} ad`), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), px()
-             } catch (gx) {
-               Zx(gx)
-             }
-           };
-           window.adStartSoPause(null, {
-             preventMovement: !0
-           }), gx()
-         } else Zx(`AD: Can't play MSN ${xx} ad because sdk is not loaded`)
+         return RP.cache = new(VJ.Cache || hJ), RP
```

#### 26. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L186-L196` → after: `L6802-L6803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR6802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L6802-L6803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/173.js#L6802-L6803) · [Before (L186-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/173.js#L186-L196)

```diff
-     function Ix(xx) {
-       let px, gx;
-       switch (xx.placement) {
-         case "top":
-           px = (window.innerWidth - xx.width) / 2, gx = ax;
-           break;
-         case "right":
-           px = window.innerWidth - xx.width - ax, gx = window.innerHeight / 2 - xx.height / 2 - 10;
-           break;
-         case "left":
-           px = ax, gx = window.innerHeight / 2 - xx.height / 2 - 10
+       function EJ(PP, JP) {
+         return PP === JP || PP !== PP && JP !== JP
```

#### 27. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L198-L202` → after: `L6805-L6809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR6805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L6805-L6809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/173.js#L6805-L6809) · [Before (L198-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/173.js#L198-L202)

```diff
-       return {
-         x1: px,
-         y1: gx,
-         x2: px + xx.width,
-         y2: gx + xx.height
+ 
+       function uJ(PP) {
+         return function(PP) {
+           return sR(PP) && JR(PP)
+         }(PP) && EP.call(PP, "callee") && (!sJ.call(PP, "callee") || uP.call(PP) == sP)
```

#### 28. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L204` → after: `L6811-L6812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR6811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L6811-L6812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/173.js#L6811-L6812) · [Before (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/173.js#L204)

```diff
-     }
+       VJ.Cache = hJ;
+       var PR = Array.isArray;
```

#### 29. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L206-L210` → after: `L6814-L6867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR6814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L6814-L6867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/173.js#L6814-L6867) · [Before (L206-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/173.js#L206-L210)

```diff
-     function cx(xx, px) {
-       const gx = Ix(xx),
-         Zx = Ix(px);
-       return !(gx.x2 <= Zx.x1 || Zx.x2 <= gx.x1 || gx.y2 <= Zx.y1 || Zx.y2 <= gx.y1)
-     }
+       function JR(PP) {
+         return null != PP && AR(PP.length) && !RR(PP)
+       }
+ 
+       function RR(PP) {
+         var JP = fR(PP) ? uP.call(PP) : "";
+         return JP == IP || "[object GeneratorFunction]" == JP
+       }
+ 
+       function AR(PP) {
+         return "number" == typeof PP && PP > -1 && PP % 1 == 0 && PP <= AP
+       }
+ 
+       function fR(PP) {
+         var JP = typeof PP;
+         return !!PP && ("object" == JP || "function" == JP)
+ ... (38 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/174.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/174.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045)

#### 1. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/174.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/174.js#L4)

```diff
-   8797: (xx, px, gx) => {
+   8815: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/174.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/174.js#L6)

```diff
-       GameDistributionSdkAdaptor: () => Ux
+       BloxdMsnAccountSdk: () => gP,
+       MsnSdkAdaptor: () => zP
```

#### 3. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L8-L13` → after: `L9-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L9-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/174.js#L9-L24) · [Before (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/174.js#L8-L13)

```diff
-     var Zx = gx(1622),
-       Px = gx(1412);
-     class Ux extends Zx.d {
-       constructor(xx) {
-         super(), this.setOnEndCb = xx, this.name = "gamedistribution"
-       }
+     var AP = RP(1635),
+       fP = RP(1409),
+       sP = RP(5670),
+       SP = RP(766),
+       GP = RP(2137);
+     const lP = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
+     let wP = null;
+ 
+     function IP() {
+       return wP ??= async function() {
+         await (0, fP.b)(lP, {}, !1);
+         for (let PP = 0; PP < 50 && !window.$msstart; PP++) await (0, SP.P)(100)
+       }(), wP
+     }
+     class gP {
+       constructor() {}
```

#### 4. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L15-L46` → after: `L26-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L26-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/174.js#L26-L176) · [Before (L15-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/174.js#L15-L46)

```diff
-         let xx;
-         let px;
-         return window.GD_OPTIONS = {
-           gameId: "b35b336d21654aa5a378480d13ed7225",
-           onEvent: gx => {
-             const Zx = () => {
-               px && (window.adCompleteSoResume(), px = !1), xx && (xx(), xx = null)
-             };
-             switch (gx.name) {
-               case "SDK_GAME_START":
-                 console.log("Gamedis SDK_GAME_START"), px = !1, xx ? (xx(), xx = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
-                 break;
-               case "SDK_GAME_PAUSE":
-                 console.log("Gamedis SDK_GAME_PAUSE"), window.adStartSoPause(null, {
-                   preventMovement: !0
-                 }), px = !0;
- ... (16 more removed lines; see GitHub link above)
+         if (null !== (0, GP.c)()) return new gP;
+         try {
+           await Promise.race([IP(), (0, SP.P)(1e4).then((() => {
+             throw new Error("Not loaded after 10000ms")
+           }))])
+         } catch (PP) {
+           return console.error("MSN Play SDK failed to load, so MSN Play accounts are unavailable:", PP), null
+         }
+         return window.$msstart ? new gP : (console.error("MSN Play SDK script loaded but window.$msstart is missing, so MSN Play accounts are unavailable"), null)
+       }
+       async getSignedInUser() {
+         const PP = (0, GP.c)();
+         if (null !== PP) return PP;
+         try {
+           return await Promise.race([window.$msstart.getSignedInUserAsync(), (0, SP.P)(1e4).then((() => {
+             throw new Error("No answer after 10000ms")
+ ... (135 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L48-L65` → after: `L178-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L178-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/174.js#L178-L209) · [Before (L48-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/174.js#L48-L65)

```diff
-           }
-         }, await (0, Px.b)("https://html5.api.gamedistribution.com/main.min.js", {
-           id: "gamedistribution-jssdk"
-         }), new Ux((px => {
-           xx = px
-         }))
-       }
-       playVideoAd(xx, px) {
-         this.setOnEndCb(xx), console.log("Requesting gamedis preroll"), window.gdsdk.showAd()
-       }
-       willRequestBanner() {
-         return void 0 !== window.gdsdk.AdType.Display
-       }
-       renderBanner(xx) {
-         console.log("Getting new gamedis banners"), this.willRequestBanner() ? (console.log("requesting gamedis banner into", document.getElementById(xx.divId)), console.log("Params to window.gdsdk.showAd", window.gdsdk.AdType.Display, xx.divId), window.gdsdk.showAd(window.gdsdk. … [truncated]
-           containerId: xx.divId
- ... (2 more removed lines; see GitHub link above)
+           };
+           window.adStartSoPause(null, {
+             preventMovement: !0
+           }), RP()
+         } else AP(`AD: Can't play MSN ${PP} ad because sdk is not loaded`)
+       }
+     }
+ 
+     function pP(PP) {
+       let JP, RP;
+       switch (PP.placement) {
+         case "top":
+           JP = (window.innerWidth - PP.width) / 2, RP = jP;
+           break;
+         case "right":
+           JP = window.innerWidth - PP.width - jP, RP = window.innerHeight / 2 - PP.height / 2 - 10;
+ ... (16 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/175.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/175.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9)

#### 1. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/175.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/175.js#L4)

```diff
-   8800: (xx, px, gx) => {
+   8819: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/175.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/175.js#L6)

```diff
-       CoolMathGamesSdkAdaptor: () => Ux
+       GameDistributionSdkAdaptor: () => sP
```

#### 3. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L8-L24` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/175.js#L8-L12) · [Before (L8-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/175.js#L8-L24)

```diff
-     var Zx = gx(1622),
-       Px = gx(1412);
-     class Ux extends Zx.d {
-       constructor() {
-         super(), this.name = "coolmathgames", this.adBreakStartCallback = () => {
-           console.error("adBreakStartCallback not set")
-         }, this.adBreakCompleteCallback = () => {
-           console.error("adBreakCompleteCallback not set")
-         }, document.addEventListener("adBreakStart", this.doAdBreakStart.bind(this)), document.addEventListener("adBreakComplete", this.doAdBreakComplete.bind(this))
-       }
-       doAdBreakStart() {
-         this.adBreakStartCallback();
-         const xx = document.getElementsByClassName("ads-popup");
-         for (const px of xx) px instanceof HTMLElement && (px.style.position = "fixed")
-       }
-       doAdBreakComplete() {
- ... (1 more removed lines; see GitHub link above)
+     var AP = RP(1635),
+       fP = RP(1409);
+     class sP extends AP.c {
+       constructor(PP) {
+         super(), this.setOnEndCb = PP, this.name = "gamedistribution"
```

#### 4. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L27` → after: `L15-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L15-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/175.js#L15-L53) · [Before (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/175.js#L27)

```diff
-         return await (0, Px.b)("https://ajax.googleapis.com/ajax/libs/jquery/3.6.3/jquery.min.js"), await (0, Px.b)("https://www.coolmathgames.com/sites/default/files/cmg-ads.js"), new Ux
+         let PP;
+         let JP;
+         return window.GD_OPTIONS = {
+           gameId: "b35b336d21654aa5a378480d13ed7225",
+           onEvent: RP => {
+             const AP = () => {
+               JP && (window.adCompleteSoResume(), JP = !1), PP && (PP(), PP = null)
+             };
+             switch (RP.name) {
+               case "SDK_GAME_START":
+                 console.log("Gamedis SDK_GAME_START"), JP = !1, PP ? (PP(), PP = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
+                 break;
+               case "SDK_GAME_PAUSE":
+                 console.log("Gamedis SDK_GAME_PAUSE"), window.adStartSoPause(null, {
+                   preventMovement: !0
+                 }), JP = !0;
+ ... (23 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L30-L36` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/175.js#L56) · [Before (L30-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/175.js#L30-L36)

```diff
-         this.adBreakStartCallback = () => {
-           console.log("CoolMathGames adBreak Started"), window.adStartSoPause(null, {
-             preventMovement: !0
-           })
-         }, this.adBreakCompleteCallback = () => {
-           console.log("CoolMathGames adBreak Complete"), window.adCompleteSoResume(), xx()
-         }, window.hasOwnProperty("cmgAdBreak") && window.cmgAdBreak()
+         this.setOnEndCb(PP), console.log("Requesting gamedis preroll"), window.gdsdk.showAd()
```

#### 6. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L38-L43` → after: `L58-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/175.js#L58-L59) · [Before (L38-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/175.js#L38-L43)

```diff
-       onGameplayStart() {
-         try {
-           window.parent.cmgGameEvent("start")
-         } catch {
-           console.log("Couldn't access cmgGameEvent on parent")
-         }
+       willRequestBanner() {
+         return void 0 !== window.gdsdk.AdType.Display
```

#### 7. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L45-L51` → after: `L61-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L61-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/175.js#L61-L64) · [Before (L45-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/175.js#L45-L51)

```diff
-       onGameplayStop() {}
-       onGameEntered() {
-         try {
-           window.parent.cmgGameEvent("start")
-         } catch {
-           console.log("Couldn't access cmgGameEvent on parent")
-         }
+       renderBanner(PP) {
+         console.log("Getting new gamedis banners"), this.willRequestBanner() ? (console.log("requesting gamedis banner into", document.getElementById(PP.divId)), console.log("Params to window.gdsdk.showAd", window.gdsdk.AdType.Display, PP.divId), window.gdsdk.showAd(window.gdsdk. … [truncated]
+           containerId: PP.divId
+         }).then((() => console.info("showAd(window.gdsdk.AdType.Display) resolved."))).catch((PP => console.info(PP)))) : console.error("window.gdsdk.AdType.Display is undefined")
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/176.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/176.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c)

#### 1. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/176.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/176.js#L4)

```diff
-   8808: (xx, px, gx) => {
+   8824: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/176.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/176.js#L6)

```diff
-       AdMobSdkAdaptor: () => ox
+       CoolMathGamesSdkAdaptor: () => sP
```

#### 3. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L8-L30` → after: `L8-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/176.js#L8-L16) · [Before (L8-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/176.js#L8-L30)

```diff
-     var Zx = gx(1622),
-       Px = gx(24),
-       Ux = gx(6264),
-       bx = gx(2087),
-       Fx = gx(2119),
-       fx = gx(897),
-       zx = gx(1816),
-       kx = gx(1829),
-       sx = gx(1825);
- 
-     function ax(xx, px, gx) {
-       try {
-         (0, kx.reportClientAnalyticsEvent)({
-           type: "milestone",
-           milestone: xx,
-           durationMs: (0, sx.c)(px, fx.U),
- ... (7 more removed lines; see GitHub link above)
+     var AP = RP(1635),
+       fP = RP(1409);
+     class sP extends AP.c {
+       constructor() {
+         super(), this.name = "coolmathgames", this.adBreakStartCallback = () => {
+           console.error("adBreakStartCallback not set")
+         }, this.adBreakCompleteCallback = () => {
+           console.error("adBreakCompleteCallback not set")
+         }, document.addEventListener("adBreakStart", this.doAdBreakStart.bind(this)), document.addEventListener("adBreakComplete", this.doAdBreakComplete.bind(this))
```

#### 4. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L32-L102` → after: `L18-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L18-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/176.js#L18-L21) · [Before (L32-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/176.js#L32-L102)

```diff
-     }
-     const wx = new Set(["busy", "unsupported", "notInApp"]);
-     const Nx = [];
-     let lx = !1;
- 
-     function Ix(xx) {
-       const px = Nx.find((px => px.requestName === xx));
-       void 0 === px || px.opened || (px.opened = !0, ax("app_ad_opened", performance.now() - px.requestedAtMs))
-     }
- 
-     function cx(xx, px, gx, Zx, Px) {
-       const Ux = performance.now();
-       queueMicrotask((() => {
-         ! function(xx, px, gx, Zx, Px, Ux) {
-           ax("app_ad_requested", gx, xx), lx || (lx = !0, (0, bx.observeAppRequestProgress)(Ix));
-           const fx = {
- ... (55 more removed lines; see GitHub link above)
+       doAdBreakStart() {
+         this.adBreakStartCallback();
+         const PP = document.getElementsByClassName("ads-popup");
+         for (const JP of PP) JP instanceof HTMLElement && (JP.style.position = "fixed")
```

#### 5. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L104-L115` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/176.js#L23-L24) · [Before (L104-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/176.js#L104-L115)

```diff
-     };
-     class ox extends Zx.d {
-       constructor(xx) {
-         super(), this.name = "admob", this.bannerAutoRefresh = "alwaysOn", this.adUnitIds = void 0, this.bannerPlacementByBloxdId = new Map, this.bannerFirstResponseSeen = new Set, this.fullScreenAdsInFlight = 0, this.adUnitIds = nx[xx], bx.appBridge.on("ads.bannerStatus", (xx => … [truncated]
-           let {
-             placementId: px,
-             shown: gx,
-             error: Zx
-           } = xx;
-           const Px = !this.bannerFirstResponseSeen.has(px);
-           this.bannerFirstResponseSeen.add(px), Px ? ((0, hx.j)(gx), gx ? console.log(`AD ${px}: AdMob banner loaded`) : console.warn(`AD ${px}: AdMob banner failed to load: ${Zx}`)) : gx || console.warn(`AD ${px}: AdMob banner refresh failed: ${Zx}`)
-         }))
+       doAdBreakComplete() {
+         this.adBreakCompleteCallback()
```

#### 6. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L118-L147` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/176.js#L27) · [Before (L118-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/176.js#L118-L147)

```diff
-         const xx = "mobileIos" === dx.siteUsed ? "mobileIos" : "mobileAndroid";
-         return console.log(`AD: AdMobSDK initialised for ${xx}`), new ox(xx)
-       }
-       muteGameDuring(xx) {
-         return this.fullScreenAdsInFlight++, Px.e.set({
-           soundOnFromAd: !1
-         }), xx.finally((() => {
-           this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && (Px.e.set({
-             soundOnFromAd: !0
-           }), Ux.c.recoverAudio())
-         }))
-       }
-       playRewarded(xx, px) {
-         const gx = this.adUnitIds.rewarded,
-           Zx = bx.appBridge.request("ads.showRewarded", {
-             placementId: gx
- ... (14 more removed lines; see GitHub link above)
+         return await (0, fP.b)("https://ajax.googleapis.com/ajax/libs/jquery/3.6.3/jquery.min.js"), await (0, fP.b)("https://www.coolmathgames.com/sites/default/files/cmg-ads.js"), new sP
```

#### 7. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L150-L163` → after: `L30-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L30-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/176.js#L30-L36) · [Before (L150-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/176.js#L150-L163)

```diff
-         const gx = this.adUnitIds.interstitial,
-           Zx = bx.appBridge.request("ads.showInterstitial", {
-             placementId: gx
-           });
-         cx(px, "ads.showInterstitial", Zx, this.muteGameDuring(Zx).then((() => {
-           xx()
-         }), (px => {
-           console.warn(`AD ${gx}: AdMob interstitial failed:`, px), xx()
-         })), (xx => {
-           let {
-             shown: px
-           } = xx;
-           return px ? "shown" : "not_shown"
-         }))
+         this.adBreakStartCallback = () => {
+           console.log("CoolMathGames adBreak Started"), window.adStartSoPause(null, {
+             preventMovement: !0
+           })
+         }, this.adBreakCompleteCallback = () => {
+           console.log("CoolMathGames adBreak Complete"), window.adCompleteSoResume(), PP()
+         }, window.hasOwnProperty("cmgAdBreak") && window.cmgAdBreak()
```

#### 8. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L165-L184` → after: `L38-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L38-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/176.js#L38-L43) · [Before (L165-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/176.js#L165-L184)

```diff
-       renderBanner(xx) {
-         const px = (0, Yx.b)(xx),
-           gx = this.adUnitIds.banners[px];
-         if (void 0 === gx) return;
-         const Zx = document.getElementById(xx.divId);
-         if (!Zx) return void console.warn(`AD ${px}: AdMob renderBanner called but div ${xx.divId} is not in DOM`);
-         const Px = Zx.getBoundingClientRect(),
-           Ux = window.innerWidth,
-           Fx = window.innerHeight;
-         if (0 === Ux || 0 === Fx) return void console.warn(`AD ${px}: AdMob renderBanner skipped \u2014 viewport has zero dimension`);
-         const fx = {
-           x1: qx.d.clamp(Px.left / Ux * 100, 0, 100),
-           y1: qx.d.clamp(Px.top / Fx * 100, 0, 100),
-           x2: qx.d.clamp(Px.right / Ux * 100, 0, 100),
-           y2: qx.d.clamp(Px.bottom / Fx * 100, 0, 100)
-         };
- ... (4 more removed lines; see GitHub link above)
+       onGameplayStart() {
+         try {
+           window.parent.cmgGameEvent("start")
+         } catch {
+           console.log("Couldn't access cmgGameEvent on parent")
+         }
```

#### 9. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L186-L191` → after: `L45-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L45-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/176.js#L45-L51) · [Before (L186-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/176.js#L186-L191)

```diff
-       clearBanner(xx) {
-         const px = (0, Yx.b)(xx),
-           gx = this.bannerPlacementByBloxdId.get(px);
-         void 0 !== gx && (this.bannerPlacementByBloxdId.delete(px), this.bannerFirstResponseSeen.delete(gx), console.log(`AD ${px}: AdMob clearBanner placementId=${gx}`), bx.appBridge.emit("ads.hideBanner", {
-           placementId: gx
-         }))
+       onGameplayStop() {}
+       onGameEntered() {
+         try {
+           window.parent.cmgGameEvent("start")
+         } catch {
+           console.log("Couldn't access cmgGameEvent on parent")
+         }
```

#### 10. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L193-L195` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/176.js#L53) · [Before (L193-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/176.js#L193-L195)

```diff
-       canShowBloxdAd(xx) {
-         return !1
-       }
+       onGameExited() {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/177.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/177.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046)

#### 1. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/177.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/177.js#L4)

```diff
-   8815: (xx, px, gx) => {
+   8826: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/177.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/177.js#L6)

```diff
-       AdsenseForGamesSdkAdaptor: () => Ux
+       AdMobSdkAdaptor: () => hP
```

#### 3. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L8-L12` → after: `L8-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L8-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/177.js#L8-L115) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/177.js#L8-L12)

```diff
-     var Zx = gx(1622),
-       Px = gx(1412);
-     class Ux extends Zx.d {
-       constructor() {
-         super(), this.name = "adsense"
+     var AP = RP(1635),
+       fP = RP(16),
+       sP = RP(6326),
+       SP = RP(2084),
+       GP = RP(2129),
+       lP = RP(886),
+       wP = RP(1828),
+       IP = RP(1835),
+       gP = RP(1830);
+ 
+     function jP(PP, JP, RP) {
+       try {
+         (0, IP.reportClientAnalyticsEvent)({
+           type: "milestone",
+           milestone: PP,
+           durationMs: (0, gP.d)(JP, lP.W),
+ ... (92 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L15-L27` → after: `L118-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L118-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/177.js#L118-L147) · [Before (L15-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/177.js#L15-L27)

```diff
-         return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(xx) {
-           window.adsbygoogle.push(xx)
-         }, window.adConfig({
-           preloadAdBreaks: "on",
-           sound: "on",
-           onReady: () => {
-             console.log("adsense for games ready")
-           }
-         }), await (0, Px.b)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
-           "data-ad-client": "ca-pub-5991928098122027",
-           "data-ad-frequency-hint": "120s",
-           type: "text/javascript"
-         }), console.log("Loaded adsense for games"), new Ux
+         const PP = "mobileIos" === HP.siteUsed ? "mobileIos" : "mobileAndroid";
+         return console.log(`AD: AdMobSDK initialised for ${PP}`), new hP(PP)
+       }
+       muteGameDuring(PP) {
+         return this.fullScreenAdsInFlight++, fP.e.set({
+           soundOnFromAd: !1
+         }), PP.finally((() => {
+           this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && (fP.e.set({
+             soundOnFromAd: !0
+           }), sP.b.recoverAudio())
+         }))
+       }
+       playRewarded(PP, JP) {
+         const RP = this.adUnitIds.rewarded,
+           AP = SP.appBridge.request("ads.showRewarded", {
+             placementId: RP
+ ... (14 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L30-L48` → after: `L150-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L150-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/177.js#L150-L183) · [Before (L30-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/177.js#L30-L48)

```diff
-         console.log("playPreroll requested");
-         let gx = !1;
-         const Zx = setTimeout((() => {
-           console.log("Calling onEnd from timeout - window.adBreak did not respond after 3 seconds"), gx = !0, xx()
-         }), 3e3);
-         window.adBreak({
-           type: "video_start" === px ? "start" : "next",
-           name: px,
-           beforeAd: () => {
-             console.log("beforeAd called"), clearTimeout(Zx), window.adStartSoPause(null, {
-               preventMovement: !0
-             })
-           },
-           afterAd: () => {
-             console.log("afterAd called"), window.adCompleteSoResume()
-           },
- ... (3 more removed lines; see GitHub link above)
+         const RP = this.adUnitIds.interstitial,
+           AP = SP.appBridge.request("ads.showInterstitial", {
+             placementId: RP
+           });
+         xP(JP, "ads.showInterstitial", AP, this.muteGameDuring(AP).then((() => {
+           PP()
+         }), (JP => {
+           console.warn(`AD ${RP}: AdMob interstitial failed:`, JP), PP()
+         })), (PP => {
+           let {
+             shown: JP
+           } = PP;
+           return JP ? "shown" : "not_shown"
+         }))
+       }
+       renderBanner(PP) {
+ ... (18 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/178.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/178.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2)

#### 1. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/178.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/178.js#L4)

```diff
-   8823: (xx, px, gx) => {
+   8838: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/178.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/178.js#L6)

```diff
-       AditudeSdkAdaptor: () => bx
+       AdsenseForGamesSdkAdaptor: () => sP
```

#### 3. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L8-L14` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/178.js#L8-L10) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/178.js#L8-L14)

```diff
-     var Zx = gx(1622),
-       Px = gx(1412);
-     const Ux = {
-       video: "pb-slot-interstitial-video",
-       rewarded: "pb-slot-rewarded-video"
-     };
-     class bx extends Zx.d {
+     var AP = RP(1635),
+       fP = RP(1409);
+     class sP extends AP.c {
```

#### 4. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L16` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/178.js#L12) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/178.js#L16)

```diff
-         super(), this.name = "aditude"
+         super(), this.name = "adsense"
```

#### 5. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L19-L21` → after: `L15-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L15-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/178.js#L15-L27) · [Before (L19-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/178.js#L19-L21)

```diff
-         return window.tude = window.tude || {
-           cmd: []
-         }, await (0, Px.b)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new bx
+         return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(PP) {
+           window.adsbygoogle.push(PP)
+         }, window.adConfig({
+           preloadAdBreaks: "on",
+           sound: "on",
+           onReady: () => {
+             console.log("adsense for games ready")
+           }
+         }), await (0, fP.b)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
+           "data-ad-client": "ca-pub-5991928098122027",
+           "data-ad-frequency-hint": "120s",
+           type: "text/javascript"
+         }), console.log("Loaded adsense for games"), new sP
```

#### 6. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L24-L42` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/178.js#L30) · [Before (L24-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/178.js#L24-L42)

```diff
-         this.playVideoOrRewarded("video", xx, xx)
-       }
-       playRewarded(xx, px) {
-         this.playVideoOrRewarded("rewarded", xx, px)
-       }
-       renderBanner(xx) {
-         const px = this.getBaseDivId(xx.adId, xx.width, xx.height);
-         window.tude.cmd.push((function() {
-           window.tude.refreshAdsViaDivMappings([{
-             divId: xx.divId,
-             baseDivId: px
-           }])
-         }))
-       }
-       getBaseDivId(xx, px, gx) {
-         return `pb-slot-bloxdio-${px}-${gx}${xx>1?`-${xx}`:""}`
- ... (3 more removed lines; see GitHub link above)
+         console.log("playPreroll requested");
```

#### 7. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L44-L45` → after: `L32-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L32-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/178.js#L32-L41) · [Before (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/178.js#L44-L45)

```diff
-         const bx = () => {
-             document.getElementById("GenericVideoWrapper").style.display = "none", Px = !0
+         const AP = setTimeout((() => {
+           console.log("Calling onEnd from timeout - window.adBreak did not respond after 3 seconds"), RP = !0, PP()
+         }), 3e3);
+         window.adBreak({
+           type: "video_start" === JP ? "start" : "next",
+           name: JP,
+           beforeAd: () => {
+             console.log("beforeAd called"), clearTimeout(AP), window.adStartSoPause(null, {
+               preventMovement: !0
+             })
```

#### 8. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L47-L76` → after: `L43-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L43-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/178.js#L43-L47) · [Before (L47-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/178.js#L47-L76)

```diff
-           Fx = (xx, px) => {
-             console.error(`AD: Error while playing Aditude video ad: ${xx}:`, px), bx(), gx()
-           };
-         if (console.log(`AD: Requesting Aditude ${xx} ad`), void 0 === (null === (Zx = window.tude) || void 0 === Zx ? void 0 : Zx.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${xx} ad playing`), void Fx("Aditude ad lib not loaded", null);
-         document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
-           console.log("AD: Inside Aditude window.tude.cmd.push");
-           try {
-             window.tude.requestInstreamPlayer({
-               code: Ux[xx],
-               divId: "GenericVideoInner",
-               mode: "adOnly"
-             }).then((gx => {
-               console.log("AD: Inside Aditude window.tude.requestInstreamPlayer.then"), gx.on("playerClose", ((gx, Zx) => {
-                 console.log("AD: Inside Aditude player.on playerClose"), console.log(`AD: Successfully finished Aditude ${xx} ad`), bx(), px()
-               })).on("adPrefetchError", ((xx, px) => {
-                 console.log("AD: Inside Aditude player.on adPrefetchError"), Fx("Prefetch error", px)
- ... (14 more removed lines; see GitHub link above)
+           afterAd: () => {
+             console.log("afterAd called"), window.adCompleteSoResume()
+           },
+           adBreakDone: JP => {
+             console.log("adBreakDone called", JP), clearTimeout(AP), RP || (console.log("Haven't called onEnd yet, calling it from adBreakDone."), PP())
```

#### 9. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L78` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/178.js#L49) · [Before (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/178.js#L78)

```diff
-         }))
+         })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/179.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/179.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14)

#### 1. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L5-L2986` → after: `L4-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L4-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/179.js#L4-L80) · [Before (L5-L2986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/179.js#L5-L2986)

```diff
-   8851: (xx, px, gx) => {
-     var Zx = gx(8860);
-     px.c = {
-       prefix: Zx.prefix,
-       iconName: Zx.iconName,
-       icon: [Zx.width, Zx.height, Zx.aliases, Zx.unicode, Zx.svgPathData]
-     }, px.f = px.c, Zx.prefix, Zx.iconName, Zx.width, Zx.height, Zx.aliases, Zx.unicode, Zx.svgPathData, Zx.aliases
-   },
-   8863: (xx, px) => {
-     var gx = "alarm-clock",
-       Zx = [9200],
-       Px = "f34e",
-       Ux = "M504.4 132.5c-4.5 10.5-18.4 9.8-24.9 .4-27.8-40-66.1-72.2-111-92.6-10.4-4.7-13.7-18.3-4.1-24.6 15-9.9 33-15.7 52.3-15.7 52.6 0 95.2 42.6 95.2 95.2 0 13.2-2.7 25.8-7.6 37.3zm-471.9 .4c-6.5 9.4-20.5 10.1-24.9-.4-4.9-11.5-7.6-24.1-7.6-37.3 0-52.6 42.6-95.2 95.2-95.2 19.3 … [truncated]
-     px.d = {
-       prefix: "fas",
-       iconName: gx,
- ... (2966 more removed lines; see GitHub link above)
+   8845: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       AditudeSdkAdaptor: () => SP
+     });
+     var AP = RP(1635),
+       fP = RP(1409);
+     const sP = {
+       video: "pb-slot-interstitial-video",
+       rewarded: "pb-slot-rewarded-video"
+     };
+     class SP extends AP.c {
+       constructor() {
+         super(), this.name = "aditude"
+       }
+       static async setup() {
+         return window.tude = window.tude || {
+ ... (61 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/180.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/180.js` (55 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19)

#### 1. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L4-L8` → after: `L5-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L5-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/180.js#L5-L6) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/180.js#L4-L8)

```diff
-   10463: (xx, px) => {
-     var gx = "youtube",
-       Zx = [61802],
-       Px = "f167",
-       Ux = "M549.7 124.1C543.5 100.4 524.9 81.8 501.4 75.5 458.9 64 288.1 64 288.1 64S117.3 64 74.7 75.5C51.2 81.8 32.7 100.4 26.4 124.1 15 167 15 256.4 15 256.4s0 89.4 11.4 132.3c6.3 23.6 24.8 41.5 48.3 47.8 42.6 11.5 213.4 11.5 213.4 11.5s170.8 0 213.4-11.5c23.5-6.3 42-24.2 48. … [truncated]
+   8880: (PP, JP, RP) => {
+     var AP = RP(8883);
```

#### 2. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L10` → after: `L8-L2527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L8-L2527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/180.js#L8-L2527) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/180.js#L10)

```diff
-       prefix: "fab",
+       prefix: AP.prefix,
+       iconName: AP.iconName,
+       icon: [AP.width, AP.height, AP.aliases, AP.unicode, AP.svgPathData]
+     }, JP.h = JP.e, AP.prefix, AP.iconName, AP.width, AP.height, AP.aliases, AP.unicode, AP.svgPathData, AP.aliases
+   },
+   8890: (PP, JP) => {
+     var RP = "alarm-clock",
+       AP = [9200],
+       fP = "f34e",
+       sP = "M504.4 132.5c-4.5 10.5-18.4 9.8-24.9 .4-27.8-40-66.1-72.2-111-92.6-10.4-4.7-13.7-18.3-4.1-24.6 15-9.9 33-15.7 52.3-15.7 52.6 0 95.2 42.6 95.2 95.2 0 13.2-2.7 25.8-7.6 37.3zm-471.9 .4c-6.5 9.4-20.5 10.1-24.9-.4-4.9-11.5-7.6-24.1-7.6-37.3 0-52.6 42.6-95.2 95.2-95.2 19.3 … [truncated]
+     JP.d = {
+       prefix: "fas",
+       iconName: RP,
+       icon: [512, 512, AP, fP, sP]
+     }, JP.f = JP.d
+   },
+ ... (2504 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L12-L13` → after: `L2529-L2541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2529-L2541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/180.js#L2529-L2541) · [Before (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/180.js#L12-L13)

```diff
-       icon: [576, 512, Zx, Px, Ux]
-     }, px.h = px.e
+       icon: [512, 512, AP, fP, sP]
+     }, JP.d = JP.b
+   },
+   10153: (PP, JP) => {
+     var RP = "terminal",
+       AP = [],
+       fP = "f120",
+       sP = "M9.4 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L146.7 256 9.4 118.6zM224 384l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32z";
+     JP.e = {
+       prefix: "fas",
+       iconName: RP,
+       icon: [512, 512, AP, fP, sP]
+     }, JP.i = JP.e
```

#### 4. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L15-L19` → after: `L2543-L2558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2543-L2558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/180.js#L2543-L2558) · [Before (L15-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/180.js#L15-L19)

```diff
-   39331: (xx, px) => {
-     var gx = "anchor",
-       Zx = [9875],
-       Px = "f13d",
-       Ux = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
+   10159: (PP, JP) => {
+     var RP = "thumbs-up",
+       AP = [128077, 61575],
+       fP = "f164",
+       sP = "M80 160c17.7 0 32 14.3 32 32l0 256c0 17.7-14.3 32-32 32l-48 0c-17.7 0-32-14.3-32-32L0 192c0-17.7 14.3-32 32-32l48 0zM270.6 16C297.9 16 320 38.1 320 65.4l0 4.2c0 6.8-1.3 13.6-3.8 19.9L288 160 448 160c26.5 0 48 21.5 48 48 0 19.7-11.9 36.6-28.9 44 17 7.4 28.9 24.3 28.9 4 … [truncated]
+     JP.c = {
+       prefix: "fas",
+       iconName: RP,
+       icon: [512, 512, AP, fP, sP]
+     }, JP.d = JP.c
+   },
+   10168: (PP, JP) => {
+     var RP = "ticket-perforated",
+       AP = [],
+       fP = "e63e",
+       sP = "M0 128C0 92.7 28.7 64 64 64l448 0c35.3 0 64 28.7 64 64l0 64c0 8.8-7.4 15.7-15.7 18.6-18.8 6.5-32.3 24.4-32.3 45.4s13.5 38.9 32.3 45.4c8.3 2.9 15.7 9.8 15.7 18.6l0 64c0 35.3-28.7 64-64 64L64 448c-35.3 0-64-28.7-64-64L0 128zm416 56a24 24 0 1 0 0-48 24 24 0 1 0 0 48zm0 9 … [truncated]
```

#### 5. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L24` → after: `L2563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/180.js#L2563) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/180.js#L24)

```diff
-     }, px.c = px.b
+     }, JP.d = JP.b
```

#### 6. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L26` → after: `L2565-L2573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2565-L2573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/180.js#L2565-L2573) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/180.js#L26)

```diff
-   8995: (xx, px) => {
+   10170: (PP, JP, RP) => {
+     var AP = RP(10176);
+     JP.e = {
+       prefix: AP.prefix,
+       iconName: AP.iconName,
+       icon: [AP.width, AP.height, AP.aliases, AP.unicode, AP.svgPathData]
+     }, JP.f = JP.e, AP.prefix, AP.iconName, AP.width, AP.height, AP.aliases, AP.unicode, AP.svgPathData, AP.aliases
+   },
+   10176: (PP, JP) => {
```

#### 7. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L30-L33` → after: `L2577-L2580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2577-L2580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/180.js#L2577-L2580) · [Before (L30-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/180.js#L30-L33)

```diff
-     var gx = "bolt",
-       Zx = [9889, "zap"],
-       Px = "f0e7",
-       Ux = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
+     var RP = "trash-can",
+       AP = [61460, "trash-alt"],
+       fP = "f2ed",
+       sP = "M136.7 5.9C141.1-7.2 153.3-16 167.1-16l113.9 0c13.8 0 26 8.8 30.4 21.9L320 32 416 32c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64S14.3 32 32 32l96 0 8.7-26.1zM32 144l384 0 0 304c0 35.3-28.7 64-64 64L96 512c-35.3 0-64-28.7-64-64l0-304zm88 64c-13.3 0-24 … [truncated]
```

#### 8. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L38` → after: `L2585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/180.js#L2585) · [Before (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/180.js#L38)

```diff
-     }, px.faBolt = px.definition, px.prefix = "fas", px.iconName = gx, px.width = 448, px.height = 512, px.ligatures = Zx, px.unicode = Px, px.svgPathData = Ux, px.aliases = Zx
+     }, JP.faTrashCan = JP.definition, JP.prefix = "fas", JP.iconName = RP, JP.width = 448, JP.height = 512, JP.ligatures = AP, JP.unicode = fP, JP.svgPathData = sP, JP.aliases = AP
```

#### 9. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L40-L45` → after: `L2587-L2592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2587-L2592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/180.js#L2587-L2592) · [Before (L40-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/180.js#L40-L45)

```diff
-   9101: (xx, px) => {
-     var gx = "circle",
-       Zx = [128308, 128309, 128992, 128993, 128994, 128995, 128996, 9679, 9898, 9899, 11044, 61708, 61915],
-       Px = "f111",
-       Ux = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z";
-     px.d = {
+   10179: (PP, JP) => {
+     var RP = "tree-christmas",
+       AP = [127876],
+       fP = "f7db",
+       sP = "M403.8 170.2l1.8 2.6c3.7 6.2 4.2 13.9 1 20.6-3.6 7.6-11.3 12.5-19.7 12.5l-27.8 0 91.2 106.6c6.1 7.1 7.5 17.1 3.6 25.6-3.9 8.5-12.5 14-21.8 14l-53 0 103.2 120.4 2.1 2.8c4.3 6.8 5 15.4 1.5 22.8-3.9 8.5-12.5 14-21.8 14L48 512c-9.4 0-17.9-5.5-21.8-14-3.9-8.5-2.5-18.5 3.6- … [truncated]
+     JP.e = {
```

#### 10. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L49` → after: `L2596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/180.js#L2596) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/180.js#L49)

```diff
-     }, px.h = px.d
+     }, JP.f = JP.e
```

#### 11. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L51-L56` → after: `L2598-L2606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2598-L2606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/180.js#L2598-L2606) · [Before (L51-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/180.js#L51-L56)

```diff
-   39340: (xx, px) => {
-     var gx = "cloud",
-       Zx = [9729],
-       Px = "f0c2",
-       Ux = "M0 336c0 79.5 64.5 144 144 144l304 0c70.7 0 128-57.3 128-128 0-51.6-30.5-96.1-74.5-116.3 6.7-13.1 10.5-28 10.5-43.7 0-53-43-96-96-96-17.7 0-34.2 4.8-48.4 13.1-24.1-45.8-72.2-77.1-127.6-77.1-79.5 0-144 64.5-144 144 0 8 .7 15.9 1.9 23.5-56.9 19.2-97.9 73.1-97.9 136.5z";
-     px.b = {
+   9364: (PP, JP) => {
+     Object.defineProperty(JP, "__esModule", {
+       value: !0
+     });
+     var RP = "triangle-exclamation",
+       AP = [9888, "exclamation-triangle", "warning"],
+       fP = "f071",
+       sP = "M256 0c14.7 0 28.2 8.1 35.2 21l216 400c6.7 12.4 6.4 27.4-.8 39.5S486.1 480 472 480L40 480c-14.1 0-27.2-7.4-34.4-19.5s-7.5-27.1-.8-39.5l216-400c7-12.9 20.5-21 35.2-21zm0 352a32 32 0 1 0 0 64 32 32 0 1 0 0-64zm0-192c-18.2 0-32.7 15.5-31.4 33.7l7.4 104c.9 12.5 11.4 22.3  … [truncated]
+     JP.definition = {
```

#### 12. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L59-L60` → after: `L2609-L2610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2609-L2610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/180.js#L2609-L2610) · [Before (L59-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/180.js#L59-L60)

```diff
-       icon: [576, 512, Zx, Px, Ux]
-     }, px.c = px.b
+       icon: [512, 512, AP, fP, sP]
+     }, JP.faTriangleExclamation = JP.definition, JP.prefix = "fas", JP.iconName = RP, JP.width = 512, JP.height = 512, JP.ligatures = AP, JP.unicode = fP, JP.svgPathData = sP, JP.aliases = AP
```

#### 13. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L62-L67` → after: `L2612-L2617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2612-L2617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/180.js#L2612-L2617) · [Before (L62-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/180.js#L62-L67)

```diff
-   39345: (xx, px) => {
-     var gx = "club",
-       Zx = [9827],
-       Px = "f327",
-       Ux = "M380 160.1c2.6-10.2 4-21 4-32.1 0-70.7-57.3-128-128-128S128 57.3 128 128c0 11.1 1.4 21.8 4 32.1-1.3 0-2.7-.1-4-.1-70.7 0-128 57.3-128 128S57.3 416 128 416c38.2 0 72.5-16.8 96-43.3l0 75.3-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l128 0c17.7 0 32-14.3 32-32s-14.3-32-32-3 … [truncated]
-     px.c = {
+   10187: (PP, JP) => {
+     var RP = "trophy",
+       AP = [127942],
+       fP = "f091",
+       sP = "M144.3 0l224 0c26.5 0 48.1 21.8 47.1 48.2-.2 5.3-.4 10.6-.7 15.8l49.6 0c26.1 0 49.1 21.6 47.1 49.8-7.5 103.7-60.5 160.7-118 190.5-15.8 8.2-31.9 14.3-47.2 18.8-20.2 28.6-41.2 43.7-57.9 51.8l0 73.1 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14 … [truncated]
+     JP.d = {
```

#### 14. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L73-L78` → after: `L2634-L2639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2634-L2639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/180.js#L2634-L2639) · [Before (L73-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/180.js#L73-L78)

```diff
-   39348: (xx, px) => {
-     var gx = "diamond",
-       Zx = [9830],
-       Px = "f219",
-       Ux = "M17 215L215 17C225.9 6.1 240.6 0 256 0s30.1 6.1 41 17L495 215c10.9 10.9 17 25.6 17 41s-6.1 30.1-17 41L297 495c-10.9 10.9-25.6 17-41 17s-30.1-6.1-41-17L17 297C6.1 286.1 0 271.4 0 256s6.1-30.1 17-41z";
-     px.e = {
+   10197: (PP, JP) => {
+     var RP = "up-from-bracket",
+       AP = [],
+       fP = "e590",
+       sP = "M241 7c-9.4-9.4-24.6-9.4-33.9 0L63 151c-6.9 6.9-8.9 17.2-5.2 26.2S70.3 192 80 192l80 0 0 112c0 26.5 21.5 48 48 48l32 0c26.5 0 48-21.5 48-48l0-112 80 0c9.7 0 18.5-5.8 22.2-14.8s1.7-19.3-5.2-26.2L241 7zM64 352c0-17.7-14.3-32-32-32S0 334.3 0 352l0 64c0 53 43 96 96 96l256 … [truncated]
+     JP.d = {
```

#### 15. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L81-L82` → after: `L2642-L2643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2642-L2643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/180.js#L2642-L2643) · [Before (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/180.js#L81-L82)

```diff
-       icon: [512, 512, Zx, Px, Ux]
-     }, px.f = px.e
+       icon: [448, 512, AP, fP, sP]
+     }, JP.g = JP.d
```

#### 16. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L84-L88` → after: `L2645-L2649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2645-L2649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/180.js#L2645-L2649) · [Before (L84-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/180.js#L84-L88)

```diff
-   9414: (xx, px) => {
-     var gx = "flag",
-       Zx = [127988, 61725],
-       Px = "f024",
-       Ux = "M64 32C64 14.3 49.7 0 32 0S0 14.3 0 32L0 480c0 17.7 14.3 32 32 32s32-14.3 32-32l0-121.6 62.7-18.8c41.9-12.6 87.1-8.7 126.2 10.9 42.7 21.4 92.5 24 137.2 7.2l37.1-13.9c12.5-4.7 20.8-16.6 20.8-30l0-247.7c0-23-24.2-38-44.8-27.7l-11.8 5.9c-44.9 22.5-97.8 22.5-142.8 0-36.4- … [truncated]
+   10206: (PP, JP) => {
+     var RP = "upload",
+       AP = [],
+       fP = "f093",
+       sP = "M256 109.3L256 320c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-210.7-41.4 41.4c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3l96-96c12.5-12.5 32.8-12.5 45.3 0l96 96c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L256 109.3zM224 400c44.2 0 80-35.8 80-80l80 0c35.3 0 64 28.7 64 64 … [truncated]
```

#### 17. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L93` → after: `L2654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/180.js#L2654) · [Before (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/180.js#L93)

```diff
-     }, px.f = px.b
+     }, JP.e = JP.b
```

#### 18. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L95-L100` → after: `L2656-L2661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2656-L2661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/180.js#L2656-L2661) · [Before (L95-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/180.js#L95-L100)

```diff
-   9537: (xx, px) => {
-     var gx = "heart",
-       Zx = [128153, 128154, 128155, 128156, 128420, 129293, 129294, 129505, 9829, 10084, 61578],
-       Px = "f004",
-       Ux = "M241 87.1l15 20.7 15-20.7C296 52.5 336.2 32 378.9 32 452.4 32 512 91.6 512 165.1l0 2.6c0 112.2-139.9 242.5-212.9 298.2-12.4 9.4-27.6 14.1-43.1 14.1s-30.8-4.6-43.1-14.1C139.9 410.2 0 279.9 0 167.7l0-2.6C0 91.6 59.6 32 133.1 32 175.8 32 216 52.5 241 87.1z";
-     px.e = {
+   10214: (PP, JP) => {
+     var RP = "user",
+       AP = [128100, 62144, 62470, "user-alt", "user-large"],
+       fP = "f007",
+       sP = "M224 248a120 120 0 1 0 0-240 120 120 0 1 0 0 240zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l356.6 0c16.4 0 29.7-13.3 29.7-29.7 0-98.5-79.8-178.3-178.3-178.3l-59.4 0z";
+     JP.b = {
```

#### 19. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L103-L104` → after: `L2664-L2665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2664-L2665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/180.js#L2664-L2665) · [Before (L103-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/180.js#L103-L104)

```diff
-       icon: [512, 512, Zx, Px, Ux]
-     }, px.g = px.e
+       icon: [448, 512, AP, fP, sP]
+     }, JP.e = JP.b
```

#### 20. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L106-L111` → after: `L2667-L2672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2667-L2672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/180.js#L2667-L2672) · [Before (L106-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/180.js#L106-L111)

```diff
-   39350: (xx, px) => {
-     var gx = "hexagon",
-       Zx = [11043],
-       Px = "f312",
-       Ux = "M33.5 220.3c-12.7 22.2-12.7 49.4 0 71.5l96.2 168.1c12.8 22.4 36.7 36.2 62.5 36.2l191.6 0c25.8 0 49.7-13.8 62.5-36.2l96.2-168.1c12.7-22.2 12.7-49.4 0-71.5L446.3 52.2C433.5 29.8 409.6 16 383.8 16L192.2 16c-25.8 0-49.7 13.8-62.5 36.2L33.5 220.3z";
-     px.c = {
+   10217: (PP, JP) => {
+     var RP = "user-astronaut",
+       AP = [],
+       fP = "f4fb",
+       sP = "M224 336c74.6 0 138.4-46.4 164-112l4 0c13.3 0 24-10.7 24-24l0-80c0-13.3-10.7-24-24-24l-4 0C362.4 30.4 298.6-16 224-16S85.6 30.4 60 96l-4 0c-13.3 0-24 10.7-24 24l0 80c0 13.3 10.7 24 24 24l4 0c25.6 65.6 89.4 112 164 112zM208 80l32 0c53 0 96 43 96 96s-43 96-96 96l-32 0c- … [truncated]
+     JP.e = {
```

#### 21. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L114-L115` → after: `L2675-L2676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2675-L2676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/180.js#L2675-L2676) · [Before (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/180.js#L114-L115)

```diff
-       icon: [576, 512, Zx, Px, Ux]
-     }, px.g = px.c
+       icon: [448, 512, AP, fP, sP]
+     }, JP.i = JP.e
```

#### 22. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L117-L121` → after: `L2678-L2682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2678-L2682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/180.js#L2678-L2682) · [Before (L117-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/180.js#L117-L121)

```diff
-   9762: (xx, px) => {
-     var gx = "moon",
-       Zx = [127769, 9214],
-       Px = "f186",
-       Ux = "M256 0C114.6 0 0 114.6 0 256S114.6 512 256 512c68.8 0 131.3-27.2 177.3-71.4 7.3-7 9.4-17.9 5.3-27.1s-13.7-14.9-23.8-14.1c-4.9 .4-9.8 .6-14.8 .6-101.6 0-184-82.4-184-184 0-72.1 41.5-134.6 102.1-164.8 9.1-4.5 14.3-14.3 13.1-24.4S322.6 8.5 312.7 6.3C294.4 2.2 275.4 0 256 … [truncated]
+   10221: (PP, JP) => {
+     var RP = "user-check",
+       AP = [],
+       fP = "f4fc",
+       sP = "M286 304c98.5 0 178.3 79.8 178.3 178.3 0 16.4-13.3 29.7-29.7 29.7L78 512c-16.4 0-29.7-13.3-29.7-29.7 0-98.5 79.8-178.3 178.3-178.3l59.4 0zM585.7 105.9c7.8-10.7 22.8-13.1 33.5-5.3s13.1 22.8 5.3 33.5L522.1 274.9c-4.2 5.7-10.7 9.4-17.7 9.8s-14-2.2-18.9-7.3l-46.4-48c-9.2- … [truncated]
```

#### 23. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L125-L126` → after: `L2686-L2687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2686-L2687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/180.js#L2686-L2687) · [Before (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/180.js#L125-L126)

```diff
-       icon: [512, 512, Zx, Px, Ux]
-     }, px.c = px.b
+       icon: [640, 512, AP, fP, sP]
+     }, JP.f = JP.b
```

#### 24. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L128-L129` → after: `L2689-L2690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2689-L2690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/180.js#L2689-L2690) · [Before (L128-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/180.js#L128-L129)

```diff
-   9840: (xx, px) => {
-     var gx = "person-military-pointing",
+   10227: (PP, JP) => {
+     var RP = "user-clock",
```

#### 25. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L131-L133` → after: `L2692-L2694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2692-L2694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/180.js#L2692-L2694) · [Before (L131-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/180.js#L131-L133)

```diff
-       Px = "e54a",
-       Ux = "M214.9 14.1C202 15.2 192 26 192 39 192 52.8 203.2 64 217 64l151 0c8.8 0 16-7.2 16-16l0-30.6C384 8 376 .7 366.7 1.4L214.9 14.1zM208 112c0 44.2 35.8 80 80 80s80-35.8 80-80c0-5.5-.6-10.8-1.6-16L209.6 96c-1 5.2-1.6 10.5-1.6 16zM40 224c-22.1 0-40 17.9-40 40s17.9 40 40 40l1 … [truncated]
-     px.c = {
+       fP = "f4fd",
+       sP = "M224 8a120 120 0 1 1 0 240 120 120 0 1 1 0-240zM194.3 304l59.4 0c3.9 0 7.9 .1 11.8 .4-16.2 28.2-25.5 60.8-25.5 95.6 0 41.8 13.4 80.5 36 112L45.7 512C29.3 512 16 498.7 16 482.3 16 383.8 95.8 304 194.3 304zM288 400a144 144 0 1 1 288 0 144 144 0 1 1 -288 0zm144-80c-8.8 0 … [truncated]
+     JP.b = {
```

#### 26. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L136-L137` → after: `L2697-L2706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2697-L2706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/180.js#L2697-L2706) · [Before (L136-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/180.js#L136-L137)

```diff
-       icon: [512, 512, Zx, Px, Ux]
-     }, px.e = px.c
+       icon: [576, 512, AP, fP, sP]
+     }, JP.f = JP.b
+   },
+   10234: (PP, JP, RP) => {
+     var AP = RP(10243);
+     JP.d = {
+       prefix: AP.prefix,
+       iconName: AP.iconName,
+       icon: [AP.width, AP.height, AP.aliases, AP.unicode, AP.svgPathData]
+     }, JP.e = JP.d, AP.prefix, AP.iconName, AP.width, AP.height, AP.aliases, AP.unicode, AP.svgPathData, AP.aliases
```

#### 27. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L139` → after: `L2708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/180.js#L2708) · [Before (L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/180.js#L139)

```diff
-   8860: (xx, px) => {
+   10243: (PP, JP) => {
```

#### 28. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L143-L145` → after: `L2712-L2715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2712-L2715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/180.js#L2712-L2715) · [Before (L143-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/180.js#L143-L145)

```diff
-     var gx = "plus",
-       Zx = [10133, 61543, "add"],
-       Px = "M256 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 160-160 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0 0 160c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160 160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-160 0 0-160z";
+     var RP = "user-group",
+       AP = [128101, "user-friends"],
+       fP = "f500",
+       sP = "M64 128a112 112 0 1 1 224 0 112 112 0 1 1 -224 0zM0 464c0-97.2 78.8-176 176-176s176 78.8 176 176l0 6c0 23.2-18.8 42-42 42L42 512c-23.2 0-42-18.8-42-42l0-6zM432 64a96 96 0 1 1 0 192 96 96 0 1 1 0-192zm0 240c79.5 0 144 64.5 144 144l0 22.4c0 23-18.6 41.6-41.6 41.6l-144.8 … [truncated]
```

#### 29. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L149-L150` → after: `L2719-L2720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2719-L2720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/180.js#L2719-L2720) · [Before (L149-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/180.js#L149-L150)

```diff
-       icon: [448, 512, Zx, "2b", Px]
-     }, px.faPlus = px.definition, px.prefix = "fas", px.iconName = gx, px.width = 448, px.height = 512, px.ligatures = Zx, px.unicode = "2b", px.svgPathData = Px, px.aliases = Zx
+       icon: [576, 512, AP, fP, sP]
+     }, JP.faUserGroup = JP.definition, JP.prefix = "fas", JP.iconName = RP, JP.width = 576, JP.height = 512, JP.ligatures = AP, JP.unicode = fP, JP.svgPathData = sP, JP.aliases = AP
```

#### 30. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L152-L157` → after: `L2722-L2730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2722-L2730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/180.js#L2722-L2730) · [Before (L152-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/180.js#L152-L157)

```diff
-   10001: (xx, px) => {
-     var gx = "snowflake",
-       Zx = [10052, 10054],
-       Px = "f2dc",
-       Ux = "M288.2 0c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 62.1-15-15c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l49 49 0 70.6-61.2-35.3-17.9-66.9c-3.4-12.8-16.6-20.4-29.4-17S95.3 98 98.7 110.8l5.5 20.5-53.7-31C35.2 91.5 15.6 96.7 6.8 112s-3.6 34.9 11.7 43.7l53.7 31-20.5 5.5c-12.8  … [truncated]
-     px.b = {
+   10245: (PP, JP) => {
+     Object.defineProperty(JP, "__esModule", {
+       value: !0
+     });
+     var RP = "user-group-crown",
+       AP = ["users-crown"],
+       fP = "f6a5",
+       sP = "M240 128c0 35.3-28.7 64-64 64s-64-28.7-64-64l128 0zM64 25.9L64 128c0 61.9 50.1 112 112 112s112-50.1 112-112l0-102.1c0-11.9-12.5-19.6-23.2-14.3L234.3 26.8c-6.2 3.1-13.6 1.9-18.5-3L187.3-4.7c-6.2-6.2-16.4-6.2-22.6 0L136.2 23.8c-4.9 4.9-12.3 6.1-18.5 3L87.2 11.6C76.5 6.3 … [truncated]
+     JP.definition = {
```

#### 31. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L160-L161` → after: `L2733-L2734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2733-L2734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/180.js#L2733-L2734) · [Before (L160-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/180.js#L160-L161)

```diff
-       icon: [512, 512, Zx, Px, Ux]
-     }, px.c = px.b
+       icon: [576, 512, AP, fP, sP]
+     }, JP.faUserGroupCrown = JP.definition, JP.prefix = "fas", JP.iconName = RP, JP.width = 576, JP.height = 512, JP.ligatures = AP, JP.unicode = fP, JP.svgPathData = sP, JP.aliases = AP
```

#### 32. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L163-L167` → after: `L2736-L2740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2736-L2740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/180.js#L2736-L2740) · [Before (L163-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/180.js#L163-L167)

```diff
-   39356: (xx, px) => {
-     var gx = "spade",
-       Zx = [9824],
-       Px = "f2f4",
-       Ux = "M220.6 14.9C230.1 5.3 243 0 256.5 0s26.4 5.3 35.9 14.9L475 197.5c50 50 50 131 0 181s-131 50-181 0l-5.5-5.5 0 75 32 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-128 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l32 0 0-75-5.5 5.5c-50 50-131 50-181 0s-50-131 0-181L220.6 14.9z";
+   10254: (PP, JP) => {
+     var RP = "user-magnifying-glass",
+       AP = [],
+       fP = "e5c5",
+       sP = "M224 248c20.9 0 40.5-5.3 57.7-14.7 10.7-12.2 23.2-22.9 37.1-31.6 15.8-20.3 25.2-45.9 25.2-73.6 0-66.3-53.7-120-120-120S104 61.7 104 128 157.7 248 224 248zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l356.6 0c.6 0 1.1 0 1.7 0-90.9-2.1-164-76.5-164-168 … [truncated]
```

#### 33. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L171` → after: `L2744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/180.js#L2744) · [Before (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/180.js#L171)

```diff
-       icon: [512, 512, Zx, Px, Ux]
+       icon: [576, 512, AP, fP, sP]
```

#### 34. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L174-L175` → after: `L2747-L2748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2747-L2748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/180.js#L2747-L2748) · [Before (L174-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/180.js#L174-L175)

```diff
-   10016: (xx, px) => {
-     var gx = "sparkle",
+   10257: (PP, JP) => {
+     var RP = "user-minus",
```

#### 35. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L177-L179` → after: `L2750-L2752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2750-L2752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/180.js#L2750-L2752) · [Before (L177-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/180.js#L177-L179)

```diff
-       Px = "e5d6",
-       Ux = "M278.5 15.6C275 6.2 266 0 256 0s-19 6.2-22.5 15.6L174.2 174.2 15.6 233.5C6.2 237 0 246 0 256s6.2 19 15.6 22.5l158.6 59.4 59.4 158.6C237 505.8 246 512 256 512s19-6.2 22.5-15.6l59.4-158.6 158.6-59.4C505.8 275 512 266 512 256s-6.2-19-15.6-22.5L337.8 174.2 278.5 15.6z";
-     px.e = {
+       fP = "f503",
+       sP = "M285.7 304c98.5 0 178.3 79.8 178.3 178.3 0 16.4-13.3 29.7-29.7 29.7L77.7 512C61.3 512 48 498.7 48 482.3 48 383.8 127.8 304 226.3 304l59.4 0zM256 248a120 120 0 1 1 0-240 120 120 0 1 1 0 240zm344-96c13.3 0 24 10.7 24 24s-10.7 24-24 24l-144 0c-13.3 0-24-10.7-24-24s10.7-2 … [truncated]
+     JP.b = {
```

#### 36. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L182-L183` → after: `L2755-L2767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2755-L2767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/180.js#L2755-L2767) · [Before (L182-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/180.js#L182-L183)

```diff
-       icon: [512, 512, Zx, Px, Ux]
-     }, px.g = px.e
+       icon: [640, 512, AP, fP, sP]
+     }, JP.e = JP.b
+   },
+   10262: (PP, JP) => {
+     var RP = "user-plus",
+       AP = [],
+       fP = "f234",
+       sP = "M285.7 304c98.5 0 178.3 79.8 178.3 178.3 0 16.4-13.3 29.7-29.7 29.7L77.7 512C61.3 512 48 498.7 48 482.3 48 383.8 127.8 304 226.3 304l59.4 0zM528 80c13.3 0 24 10.7 24 24l0 48 48 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-48 0 0 48c0 13.3-10.7 24-24 24s-24-10.7-24-24l0-48-4 … [truncated]
+     JP.d = {
+       prefix: "fas",
+       iconName: RP,
+       icon: [640, 512, AP, fP, sP]
+     }, JP.h = JP.d
```

#### 37. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L185-L189` → after: `L2769-L2773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2769-L2773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/180.js#L2769-L2773) · [Before (L185-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/180.js#L185-L189)

```diff
-   39358: (xx, px) => {
-     var gx = "square",
-       Zx = [9632, 9723, 9724, 61590],
-       Px = "f0c8",
-       Ux = "M64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96C0 60.7 28.7 32 64 32z";
+   10264: (PP, JP) => {
+     var RP = "user-secret",
+       AP = [128373],
+       fP = "f21b",
+       sP = "M171-16c-36.4 0-57.8 58.3-68.3 112L72 96c-13.3 0-24 10.7-24 24s10.7 24 24 24l24 0 0 32c0 17 3.3 33.2 9.3 48l-9.3 0 0 0-20.5 0c-15.2 0-27.5 12.3-27.5 27.5 0 3 .5 5.9 1.4 8.7l28.9 86.6C40.2 379.6 16 428.1 16 482.3 16 498.7 29.3 512 45.7 512l356.6 0c16.4 0 29.7-13.3 29.7 … [truncated]
```

#### 38. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L194` → after: `L2778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/180.js#L2778) · [Before (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/180.js#L194)

```diff
-     }, px.f = px.b
+     }, JP.e = JP.b
```

#### 39. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L196-L201` → after: `L2780-L2785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2780-L2785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/180.js#L2780-L2785) · [Before (L196-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/180.js#L196-L201)

```diff
-   10038: (xx, px) => {
-     var gx = "star",
-       Zx = [11088, 61446],
-       Px = "f005",
-       Ux = "M309.5-18.9c-4.1-8-12.4-13.1-21.4-13.1s-17.3 5.1-21.4 13.1L193.1 125.3 33.2 150.7c-8.9 1.4-16.3 7.7-19.1 16.3s-.5 18 5.8 24.4l114.4 114.5-25.2 159.9c-1.4 8.9 2.3 17.9 9.6 23.2s16.9 6.1 25 2L288.1 417.6 432.4 491c8 4.1 17.7 3.3 25-2s11-14.2 9.6-23.2L441.7 305.9 556.1 1 … [truncated]
-     px.c = {
+   10268: (PP, JP) => {
+     var RP = "user-slash",
+       AP = [62714, "user-alt-slash", "user-large-slash"],
+       fP = "f506",
+       sP = "M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9L311.5 245.7c55-10.9 96.5-59.5 96.5-117.7 0-66.3-53.7-120-120-120-58.2 0-106.8 41.5-117.7 96.5L41-24.9zM235.6 305.4C147.9 316.6 80 391.5 80 482.3 80 498.7 93.3 512 109.7 512 … [truncated]
+     JP.b = {
```

#### 40. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L205` → after: `L2789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/180.js#L2789) · [Before (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/180.js#L205)

```diff
-     }, px.g = px.c
+     }, JP.d = JP.b
```

#### 41. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L207-L211` → after: `L2791-L2796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2791-L2796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/180.js#L2791-L2796) · [Before (L207-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/180.js#L207-L211)

```diff
-   39362: (xx, px) => {
-     var gx = [9728],
-       Zx = "f185",
-       Px = "M288-32c8.4 0 16.3 4.4 20.6 11.7L364.1 72.3 468.9 46c8.2-2 16.9 .4 22.8 6.3S500 67 498 75.1l-26.3 104.7 92.7 55.5c7.2 4.3 11.7 12.2 11.7 20.6s-4.4 16.3-11.7 20.6L471.7 332.1 498 436.8c2 8.2-.4 16.9-6.3 22.8S477 468 468.9 466l-104.7-26.3-55.5 92.7c-4.3 7.2-12.2 11.7-20 … [truncated]
-     px.c = {
+   10274: (PP, JP) => {
+     var RP = "user-unlock",
+       AP = [],
+       fP = "e058",
+       sP = "M224 248a120 120 0 1 0 0-240 120 120 0 1 0 0 240zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l259.6 0c-.9-5.2-1.3-10.6-1.3-16.1l0-96c0-28.5 12.4-54 32-71.5l0-4.3c-24.6-12.8-52.6-20.1-82.3-20.1l-59.4 0zM496 304l48 0c0-44.2-35.8-80-80-80s-80 35.8-80 8 … [truncated]
+     JP.e = {
```

#### 42. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L213` → after: `L2798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/180.js#L2798) · [Before (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/180.js#L213)

```diff
-       iconName: "sun",
+       iconName: RP,
```

#### 43. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L215` → after: `L2800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/180.js#L2800) · [Before (L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/180.js#L215)

```diff
-     }, px.g = px.c
+     }, JP.h = JP.e
```

#### 44. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L217-L221` → after: `L2802-L2803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2802-L2803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/180.js#L2802-L2803) · [Before (L217-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/180.js#L217-L221)

```diff
-   39371: (xx, px) => {
-     var gx = "triangle",
-       Zx = [9650],
-       Px = "f2ec",
-       Ux = "M291.2 21C284.2 8.1 270.7 0 256 0s-28.2 8.1-35.2 21L4.8 421c-6.7 12.4-6.4 27.4 .8 39.5S25.9 480 40 480l432 0c14.1 0 27.1-7.4 34.4-19.5s7.5-27.1 .8-39.5L291.2 21z";
+   10281: (PP, JP, RP) => {
+     var AP = RP(10245);
```

#### 45. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L225-L226` → after: `L2818-L2819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2818-L2819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/180.js#L2818-L2819) · [Before (L225-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/180.js#L225-L226)

```diff
-       icon: [512, 512, Zx, Px, Ux]
-     }, px.i = px.e
+       icon: [640, 512, AP, fP, sP]
+     }, JP.e = JP.b
```

#### 46. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L228-L233` → after: `L2821-L2851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2821-L2851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/180.js#L2821-L2851) · [Before (L228-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/180.js#L228-L233)

```diff
-   10139: (xx, px) => {
-     var gx = "trophy",
-       Zx = [127942],
-       Px = "f091",
-       Ux = "M144.3 0l224 0c26.5 0 48.1 21.8 47.1 48.2-.2 5.3-.4 10.6-.7 15.8l49.6 0c26.1 0 49.1 21.6 47.1 49.8-7.5 103.7-60.5 160.7-118 190.5-15.8 8.2-31.9 14.3-47.2 18.8-20.2 28.6-41.2 43.7-57.9 51.8l0 73.1 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14 … [truncated]
-     px.e = {
+   10286: (PP, JP) => {
+     Object.defineProperty(JP, "__esModule", {
+       value: !0
+     });
+     var RP = "video",
+       AP = ["video-camera"],
+       fP = "f03d",
+       sP = "M96 64c-35.3 0-64 28.7-64 64l0 256c0 35.3 28.7 64 64 64l256 0c35.3 0 64-28.7 64-64l0-256c0-35.3-28.7-64-64-64L96 64zM464 336l73.5 58.8c4.2 3.4 9.4 5.2 14.8 5.2 13.1 0 23.7-10.6 23.7-23.7l0-240.6c0-13.1-10.6-23.7-23.7-23.7-5.4 0-10.6 1.8-14.8 5.2L464 176 464 336z";
+     JP.definition = {
+       prefix: "fas",
+       iconName: RP,
+       icon: [576, 512, AP, fP, sP]
+     }, JP.faVideo = JP.definition, JP.prefix = "fas", JP.iconName = RP, JP.width = 576, JP.height = 512, JP.ligatures = AP, JP.unicode = fP, JP.svgPathData = sP, JP.aliases = AP
+   },
+   10293: (PP, JP, RP) => {
+     var AP = RP(10286);
+ ... (15 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L237` → after: `L2855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/180.js#L2855) · [Before (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/180.js#L237)

```diff
-     }, px.i = px.e
+     }, JP.faVolume = JP.definition, JP.prefix = "fas", JP.iconName = RP, JP.width = 512, JP.height = 512, JP.ligatures = AP, JP.unicode = fP, JP.svgPathData = sP, JP.aliases = AP
```

#### 48. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L239-L244` → after: `L2857-L2873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2857-L2873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/180.js#L2857-L2873) · [Before (L239-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/180.js#L239-L244)

```diff
-   10156: (xx, px) => {
-     var gx = "user",
-       Zx = [128100, 62144, 62470, "user-alt", "user-large"],
-       Px = "f007",
-       Ux = "M224 248a120 120 0 1 0 0-240 120 120 0 1 0 0 240zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l356.6 0c16.4 0 29.7-13.3 29.7-29.7 0-98.5-79.8-178.3-178.3-178.3l-59.4 0z";
-     px.b = {
+   10302: (PP, JP, RP) => {
+     var AP = RP(10309);
+     JP.e = {
+       prefix: AP.prefix,
+       iconName: AP.iconName,
+       icon: [AP.width, AP.height, AP.aliases, AP.unicode, AP.svgPathData]
+     }, JP.f = JP.e, AP.prefix, AP.iconName, AP.width, AP.height, AP.aliases, AP.unicode, AP.svgPathData, AP.aliases
+   },
+   10309: (PP, JP) => {
+     Object.defineProperty(JP, "__esModule", {
+       value: !0
+     });
+     var RP = "volume-low",
+       AP = [128264, "volume-down"],
+       fP = "f027",
+       sP = "M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM380.6 181.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227 … [truncated]
+ ... (1 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L248` → after: `L2877-L2904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2877-L2904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/180.js#L2877-L2904) · [Before (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/180.js#L248)

```diff
-     }, px.e = px.b
+     }, JP.faVolumeLow = JP.definition, JP.prefix = "fas", JP.iconName = RP, JP.width = 448, JP.height = 512, JP.ligatures = AP, JP.unicode = fP, JP.svgPathData = sP, JP.aliases = AP
+   },
+   10315: (PP, JP, RP) => {
+     var AP = RP(10297);
+     JP.e = {
+       prefix: AP.prefix,
+       iconName: AP.iconName,
+       icon: [AP.width, AP.height, AP.aliases, AP.unicode, AP.svgPathData]
+     }, JP.f = JP.e, AP.prefix, AP.iconName, AP.width, AP.height, AP.aliases, AP.unicode, AP.svgPathData, AP.aliases
+   },
+   10319: (PP, JP) => {
+     var RP = "volume-slash",
+       AP = [128263],
+       fP = "f2e2",
+       sP = "M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-249-249 0-187.3c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L179.8 114 41-24.9zM90.2 160L80 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48l48 0 134.1 119.2c6.4  … [truncated]
+     JP.e = {
+ ... (12 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L250` → after: `L2906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/180.js#L2906) · [Before (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/180.js#L250)

```diff
-   10287: (xx, px) => {
+   10326: (PP, JP) => {
```

#### 51. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L264` → after: `L2920-L2936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2920-L2936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/180.js#L2920-L2936) · [Before (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/180.js#L264)

```diff
-   10305: (xx, px) => {
+   10333: (PP, JP, RP) => {
+     var AP = RP(10326);
+     JP.d = {
+       prefix: AP.prefix,
+       iconName: AP.iconName,
+       icon: [AP.width, AP.height, AP.aliases, AP.unicode, AP.svgPathData]
+     }, JP.h = JP.d, AP.prefix, AP.iconName, AP.width, AP.height, AP.aliases, AP.unicode, AP.svgPathData, AP.aliases
+   },
+   10341: (PP, JP, RP) => {
+     var AP = RP(10326);
+     JP.c = {
+       prefix: AP.prefix,
+       iconName: AP.iconName,
+       icon: [AP.width, AP.height, AP.aliases, AP.unicode, AP.svgPathData]
+     }, JP.g = JP.c, AP.prefix, AP.iconName, AP.width, AP.height, AP.aliases, AP.unicode, AP.svgPathData, AP.aliases
+   },
+ ... (1 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L269` → after: `L2941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/180.js#L2941) · [Before (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/180.js#L269)

```diff
-     px.d = {
+     JP.b = {
```

#### 53. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L273` → after: `L2945-L2954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2945-L2954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/180.js#L2945-L2954) · [Before (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/180.js#L273)

```diff
-     }, px.h = px.d
+     }, JP.f = JP.b
+   },
+   10350: (PP, JP) => {
+     var RP = [120],
+       AP = "M376.6 84.5c11.3-13.6 9.5-33.8-4.1-45.1s-33.8-9.5-45.1 4.1L192 206 56.6 43.5C45.3 29.9 25.1 28.1 11.5 39.4S-3.9 70.9 7.4 84.5L150.3 256 7.4 427.5c-11.3 13.6-9.5 33.8 4.1 45.1s33.8 9.5 45.1-4.1L192 306 327.4 468.5c11.3 13.6 31.5 15.4 45.1 4.1s15.4-31.5 4.1-45.1L233.7 2 … [truncated]
+     JP.d = {
+       prefix: "fas",
+       iconName: "x",
+       icon: [384, 512, RP, "58", AP]
+     }, JP.e = JP.d
```

#### 54. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L275-L276` → after: `L2956-L2960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2956-L2960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/180.js#L2956-L2960) · [Before (L275-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/180.js#L275-L276)

```diff
-   10329: (xx, px, gx) => {
-     var Zx = gx(8995);
+   10357: (PP, JP) => {
+     var RP = "xmark",
+       AP = [128473, 10005, 10006, 10060, 215, "close", "multiply", "remove", "times"],
+       fP = "f00d",
+       sP = "M55.1 73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L147.2 256 9.9 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192.5 301.3 329.9 438.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.8 256 375.1 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192.5 210.7 … [truncated]
```

#### 55. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L281` → after: `L2973-L2986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2973-L2986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/180.js#L2973-L2986) · [Before (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/180.js#L281)

```diff
-     }, px.c = px.b, Zx.prefix, Zx.iconName, Zx.width, Zx.height, Zx.aliases, Zx.unicode, Zx.svgPathData, Zx.aliases
+     }, JP.e = JP.c, AP.prefix, AP.iconName, AP.width, AP.height, AP.aliases, AP.unicode, AP.svgPathData, AP.aliases
+   },
+   10364: (PP, JP, RP) => {
+     RP.d(JP, {
+       c: () => fP,
+       e: () => sP
+     });
+     var AP = {
+         prefix: "fas",
+         iconName: "shirt",
+         icon: [640, 512, [128085, "t-shirt", "tshirt"], "f553", "M320.2 112c44.2 0 80-35.8 80-80l53.5 0c17 0 33.3 6.7 45.3 18.7L617.6 169.4c12.5 12.5 12.5 32.8 0 45.3l-50.7 50.7c-12.5 12.5-32.8 12.5-45.3 0l-41.4-41.4 0 224c0 35.3-28.7 64-64 64l-192 0c-35.3 0-64-28.7-64-64l0-224-4 … [truncated]
+       },
+       fP = AP,
+       sP = AP
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/181.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/181.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8)

#### 1. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L5` → after: `L4-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/181.js#L4-L15) · [Before (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/181.js#L5)

```diff
-   39331: (xx, px) => {
+   10487: (PP, JP) => {
+     var RP = "youtube",
+       AP = [61802],
+       fP = "f167",
+       sP = "M549.7 124.1C543.5 100.4 524.9 81.8 501.4 75.5 458.9 64 288.1 64 288.1 64S117.3 64 74.7 75.5C51.2 81.8 32.7 100.4 26.4 124.1 15 167 15 256.4 15 256.4s0 89.4 11.4 132.3c6.3 23.6 24.8 41.5 48.3 47.8 42.6 11.5 213.4 11.5 213.4 11.5s170.8 0 213.4-11.5c23.5-6.3 42-24.2 48. … [truncated]
+     JP.b = {
+       prefix: "fab",
+       iconName: RP,
+       icon: [576, 512, AP, fP, sP]
+     }, JP.d = JP.b
+   },
+   39559: (PP, JP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L14-L16` → after: `L24-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L24-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/181.js#L24-L26) · [Before (L14-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/181.js#L14-L16)

```diff
-     }, px.c = px.b
-   },
-   8995: (xx, px) => {
+     }, JP.e = JP.b
+   },
+   9042: (PP, JP) => {
```

#### 3. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L30` → after: `L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/181.js#L40) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/181.js#L30)

```diff
-   9101: (xx, px) => {
+   9134: (PP, JP) => {
```

#### 4. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L35-L41` → after: `L45-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L45-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/181.js#L45-L51) · [Before (L35-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/181.js#L35-L41)

```diff
-     px.d = {
-       prefix: "fas",
-       iconName: gx,
-       icon: [512, 512, Zx, Px, Ux]
-     }, px.h = px.d
-   },
-   39340: (xx, px) => {
+     JP.c = {
+       prefix: "fas",
+       iconName: RP,
+       icon: [512, 512, AP, fP, sP]
+     }, JP.d = JP.c
+   },
+   39566: (PP, JP) => {
```

#### 5. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L46-L52` → after: `L56-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L56-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/181.js#L56-L62) · [Before (L46-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/181.js#L46-L52)

```diff
-     px.b = {
-       prefix: "fas",
-       iconName: gx,
-       icon: [576, 512, Zx, Px, Ux]
-     }, px.c = px.b
-   },
-   39345: (xx, px) => {
+     JP.c = {
+       prefix: "fas",
+       iconName: RP,
+       icon: [576, 512, AP, fP, sP]
+     }, JP.f = JP.c
+   },
+   39570: (PP, JP) => {
```

#### 6. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L57-L63` → after: `L67-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L67-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/181.js#L67-L73) · [Before (L57-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/181.js#L57-L63)

```diff
-     px.c = {
-       prefix: "fas",
-       iconName: gx,
-       icon: [512, 512, Zx, Px, Ux]
-     }, px.g = px.c
-   },
-   39348: (xx, px) => {
+     JP.d = {
+       prefix: "fas",
+       iconName: RP,
+       icon: [512, 512, AP, fP, sP]
+     }, JP.f = JP.d
+   },
+   39575: (PP, JP) => {
```

#### 7. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L68-L74` → after: `L78-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L78-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/181.js#L78-L84) · [Before (L68-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/181.js#L68-L74)

```diff
-     px.e = {
-       prefix: "fas",
-       iconName: gx,
-       icon: [512, 512, Zx, Px, Ux]
-     }, px.f = px.e
-   },
-   9414: (xx, px) => {
+     JP.b = {
+       prefix: "fas",
+       iconName: RP,
+       icon: [512, 512, AP, fP, sP]
+     }, JP.d = JP.b
+   },
+   9485: (PP, JP) => {
```

#### 8. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L79-L85` → after: `L89-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L89-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/181.js#L89-L95) · [Before (L79-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/181.js#L79-L85)

```diff
-     px.b = {
-       prefix: "fas",
-       iconName: gx,
-       icon: [448, 512, Zx, Px, Ux]
-     }, px.f = px.b
-   },
-   9537: (xx, px) => {
+     JP.e = {
+       prefix: "fas",
+       iconName: RP,
+       icon: [448, 512, AP, fP, sP]
+     }, JP.i = JP.e
+   },
+   9619: (PP, JP) => {
```

#### 9. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L90-L96` → after: `L100-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L100-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/181.js#L100-L106) · [Before (L90-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/181.js#L90-L96)

```diff
-     px.e = {
-       prefix: "fas",
-       iconName: gx,
-       icon: [512, 512, Zx, Px, Ux]
-     }, px.g = px.e
-   },
-   39350: (xx, px) => {
+     JP.d = {
+       prefix: "fas",
+       iconName: RP,
+       icon: [512, 512, AP, fP, sP]
+     }, JP.f = JP.d
+   },
+   39580: (PP, JP) => {
```

#### 10. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L101-L107` → after: `L111-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L111-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/181.js#L111-L117) · [Before (L101-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/181.js#L101-L107)

```diff
-     px.c = {
-       prefix: "fas",
-       iconName: gx,
-       icon: [576, 512, Zx, Px, Ux]
-     }, px.g = px.c
-   },
-   9762: (xx, px) => {
+     JP.b = {
+       prefix: "fas",
+       iconName: RP,
+       icon: [576, 512, AP, fP, sP]
+     }, JP.f = JP.b
+   },
+   9816: (PP, JP) => {
```

#### 11. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L112-L118` → after: `L122-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L122-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/181.js#L122-L139) · [Before (L112-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/181.js#L112-L118)

```diff
-     px.b = {
-       prefix: "fas",
-       iconName: gx,
-       icon: [512, 512, Zx, Px, Ux]
-     }, px.c = px.b
-   },
-   8860: (xx, px) => {
+     JP.c = {
+       prefix: "fas",
+       iconName: RP,
+       icon: [512, 512, AP, fP, sP]
+     }, JP.g = JP.c
+   },
+   9894: (PP, JP) => {
+     var RP = "person-military-pointing",
+       AP = [],
+       fP = "e54a",
+       sP = "M214.9 14.1C202 15.2 192 26 192 39 192 52.8 203.2 64 217 64l151 0c8.8 0 16-7.2 16-16l0-30.6C384 8 376 .7 366.7 1.4L214.9 14.1zM208 112c0 44.2 35.8 80 80 80s80-35.8 80-80c0-5.5-.6-10.8-1.6-16L209.6 96c-1 5.2-1.6 10.5-1.6 16zM40 224c-22.1 0-40 17.9-40 40s17.9 40 40 40l1 … [truncated]
+     JP.b = {
+       prefix: "fas",
+       iconName: RP,
+       icon: [512, 512, AP, fP, sP]
+     }, JP.e = JP.b
+ ... (2 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L131` → after: `L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/181.js#L152) · [Before (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/181.js#L131)

```diff
-   10001: (xx, px) => {
+   10064: (PP, JP) => {
```

#### 13. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L140-L142` → after: `L161-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L161-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/181.js#L161-L163) · [Before (L140-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/181.js#L140-L142)

```diff
-     }, px.c = px.b
-   },
-   39356: (xx, px) => {
+     }, JP.f = JP.b
+   },
+   39582: (PP, JP) => {
```

#### 14. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L151-L153` → after: `L172-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L172-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/181.js#L172-L185) · [Before (L151-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/181.js#L151-L153)

```diff
-     }, px.d = px.c
-   },
-   39358: (xx, px) => {
+     }, JP.e = JP.c
+   },
+   10080: (PP, JP) => {
+     var RP = "sparkle",
+       AP = [],
+       fP = "e5d6",
+       sP = "M278.5 15.6C275 6.2 266 0 256 0s-19 6.2-22.5 15.6L174.2 174.2 15.6 233.5C6.2 237 0 246 0 256s6.2 19 15.6 22.5l158.6 59.4 59.4 158.6C237 505.8 246 512 256 512s19-6.2 22.5-15.6l59.4-158.6 158.6-59.4C505.8 275 512 266 512 256s-6.2-19-15.6-22.5L337.8 174.2 278.5 15.6z";
+     JP.d = {
+       prefix: "fas",
+       iconName: RP,
+       icon: [512, 512, AP, fP, sP]
+     }, JP.h = JP.d
+   },
+   39589: (PP, JP) => {
```

#### 15. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L158-L164` → after: `L190-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L190-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/181.js#L190-L196) · [Before (L158-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/181.js#L158-L164)

```diff
-     px.b = {
-       prefix: "fas",
-       iconName: gx,
-       icon: [448, 512, Zx, Px, Ux]
-     }, px.f = px.b
-   },
-   10038: (xx, px) => {
+     JP.d = {
+       prefix: "fas",
+       iconName: RP,
+       icon: [448, 512, AP, fP, sP]
+     }, JP.e = JP.d
+   },
+   10091: (PP, JP) => {
```

#### 16. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L169-L175` → after: `L201-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L201-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/181.js#L201-L207) · [Before (L169-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/181.js#L169-L175)

```diff
-     px.c = {
-       prefix: "fas",
-       iconName: gx,
-       icon: [576, 512, Zx, Px, Ux]
-     }, px.g = px.c
-   },
-   39362: (xx, px) => {
+     JP.e = {
+       prefix: "fas",
+       iconName: RP,
+       icon: [576, 512, AP, fP, sP]
+     }, JP.g = JP.e
+   },
+   39594: (PP, JP) => {
```

#### 17. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L179` → after: `L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/181.js#L211) · [Before (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/181.js#L179)

```diff
-     px.c = {
+     JP.d = {
```

#### 18. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L183-L185` → after: `L215-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L215-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/181.js#L215-L217) · [Before (L183-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/181.js#L183-L185)

```diff
-     }, px.g = px.c
-   },
-   39371: (xx, px) => {
+     }, JP.g = JP.d
+   },
+   39597: (PP, JP) => {
```

#### 19. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L190-L295` → after: `L222-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L222-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/181.js#L222-L252) · [Before (L190-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/181.js#L190-L295)

```diff
-     px.e = {
-       prefix: "fas",
-       iconName: gx,
-       icon: [512, 512, Zx, Px, Ux]
-     }, px.i = px.e
-   },
-   40023: (xx, px) => {
-     function gx(xx) {
-       if (xx && "object" === typeof xx) {
-         var px = xx.which || xx.keyCode || xx.charCode;
-         px && (xx = px)
-       }
-       if ("number" === typeof xx) return bx[xx];
-       var gx, Ux = String(xx);
-       return (gx = Zx[Ux.toLowerCase()]) ? gx : (gx = Px[Ux.toLowerCase()]) || (1 === Ux.length ? Ux.charCodeAt(0) : void 0)
-     }
- ... (90 more removed lines; see GitHub link above)
+     JP.c = {
+       prefix: "fas",
+       iconName: RP,
+       icon: [512, 512, AP, fP, sP]
+     }, JP.d = JP.c
+   },
+   10187: (PP, JP) => {
+     var RP = "trophy",
+       AP = [127942],
+       fP = "f091",
+       sP = "M144.3 0l224 0c26.5 0 48.1 21.8 47.1 48.2-.2 5.3-.4 10.6-.7 15.8l49.6 0c26.1 0 49.1 21.6 47.1 49.8-7.5 103.7-60.5 160.7-118 190.5-15.8 8.2-31.9 14.3-47.2 18.8-20.2 28.6-41.2 43.7-57.9 51.8l0 73.1 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14 … [truncated]
+     JP.d = {
+       prefix: "fas",
+       iconName: RP,
+       icon: [512, 512, AP, fP, sP]
+     }, JP.e = JP.d
+ ... (15 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L297-L432` → after: `L254-L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L254-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/181.js#L254-L281) · [Before (L297-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/181.js#L297-L432)

```diff
-     var Zx = gx(74);
-     const Px = Zx.useLayoutEffect;
-     const Ux = function(xx) {
-       var px = (0, Zx.useRef)(xx);
-       return Px((function() {
-         px.current = xx
-       })), px
-     };
-     var bx = function(xx) {
-       var px = Ux(xx);
-       (0, Zx.useEffect)((function() {
-         var xx = function(xx) {
-           var gx;
-           if (null != px.current && (gx = px.current(xx)), xx.defaultPrevented && (xx.returnValue = ""), "string" === typeof gx) return xx.returnValue = gx, gx
-         };
-         return window.addEventListener("beforeunload", xx),
- ... (120 more removed lines; see GitHub link above)
+     var RP = "wifi",
+       AP = ["wifi-3", "wifi-strong"],
+       fP = "f1eb",
+       sP = "M288 96c-90.9 0-173.2 36-233.7 94.6-12.7 12.3-33 12-45.2-.7s-12-33 .7-45.2C81.7 74.9 179.9 32 288 32S494.3 74.9 566.3 144.7c12.7 12.3 13 32.6 .7 45.2s-32.6 13-45.2 .7C461.2 132 378.9 96 288 96zM240 432a48 48 0 1 1 96 0 48 48 0 1 1 -96 0zM168 326.2c-11.7 13.3-31.9 14.5 … [truncated]
+     JP.definition = {
+       prefix: "fas",
+       iconName: RP,
+       icon: [576, 512, AP, fP, sP]
+     }, JP.faWifi = JP.definition, JP.prefix = "fas", JP.iconName = RP, JP.width = 576, JP.height = 512, JP.ligatures = AP, JP.unicode = fP, JP.svgPathData = sP, JP.aliases = AP
+   },
+   10346: (PP, JP) => {
+     var RP = "wrench",
+       AP = [128295],
+       fP = "f0ad",
+       sP = "M509.4 98.6c7.6-7.6 20.3-5.7 24.1 4.3 6.8 17.7 10.5 37 10.5 57.1 0 88.4-71.6 160-160 160-17.5 0-34.4-2.8-50.2-8L146.9 498.9c-28.1 28.1-73.7 28.1-101.8 0s-28.1-73.7 0-101.8L232 210.2c-5.2-15.8-8-32.6-8-50.2 0-88.4 71.6-160 160-160 20.1 0 39.4 3.7 57.1 10.5 10 3.8 11.8  … [truncated]
+     JP.b = {
+ ... (12 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/182.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/182.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa)

#### 1. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L4-L9` → after: `L5-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L5-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/182.js#L5-L35) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/182.js#L4-L9)

```diff
-   10139: (xx, px) => {
-     var gx = "trophy",
-       Zx = [127942],
-       Px = "f091",
-       Ux = "M144.3 0l224 0c26.5 0 48.1 21.8 47.1 48.2-.2 5.3-.4 10.6-.7 15.8l49.6 0c26.1 0 49.1 21.6 47.1 49.8-7.5 103.7-60.5 160.7-118 190.5-15.8 8.2-31.9 14.3-47.2 18.8-20.2 28.6-41.2 43.7-57.9 51.8l0 73.1 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14 … [truncated]
-     px.e = {
+   39559: (PP, JP) => {
+     var RP = "anchor",
+       AP = [9875],
+       fP = "f13d",
+       sP = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
+     JP.b = {
+       prefix: "fas",
+       iconName: RP,
+       icon: [576, 512, AP, fP, sP]
+     }, JP.e = JP.b
+   },
+   9042: (PP, JP) => {
+     Object.defineProperty(JP, "__esModule", {
+       value: !0
+     });
+     var RP = "bolt",
+ ... (15 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L15-L62` → after: `L85-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L85-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/182.js#L85-L94) · [Before (L15-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/182.js#L15-L62)

```diff
-   43520: (xx, px, gx) => {
-     xx.exports = Px;
-     var Zx = gx(505);
- 
-     function Px(xx, px) {
-       if (!(this instanceof Px)) return new Px(xx, px);
-       var gx = Zx.create();
-       Zx.add(gx, xx, px), this.base = Zx.min(Zx.create(), xx, gx), this.vec = Zx.clone(px), this.max = Zx.max(Zx.create(), xx, gx), this.mag = Zx.length(this.vec)
-     }
-     var Ux = Px.prototype;
-     Ux.width = function() {
-       return this.vec[0]
-     }, Ux.height = function() {
-       return this.vec[1]
-     }, Ux.depth = function() {
-       return this.vec[2]
- ... (32 more removed lines; see GitHub link above)
+   9619: (PP, JP) => {
+     var RP = "heart",
+       AP = [128153, 128154, 128155, 128156, 128420, 129293, 129294, 129505, 9829, 10084, 61578],
+       fP = "f004",
+       sP = "M241 87.1l15 20.7 15-20.7C296 52.5 336.2 32 378.9 32 452.4 32 512 91.6 512 165.1l0 2.6c0 112.2-139.9 242.5-212.9 298.2-12.4 9.4-27.6 14.1-43.1 14.1s-30.8-4.6-43.1-14.1C139.9 410.2 0 279.9 0 167.7l0-2.6C0 91.6 59.6 32 133.1 32 175.8 32 216 52.5 241 87.1z";
+     JP.d = {
+       prefix: "fas",
+       iconName: RP,
+       icon: [512, 512, AP, fP, sP]
+     }, JP.f = JP.d
```

#### 3. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L64-L82` → after: `L96-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L96-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/182.js#L96-L105) · [Before (L64-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/182.js#L64-L82)

```diff
-   43515: xx => {
-     xx.exports = function(xx, px, gx, Zx, Px, Ux) {
-       var bx = +px[0],
-         Fx = +px[1],
-         fx = +px[2],
-         zx = +gx[0],
-         kx = +gx[1],
-         sx = +gx[2],
-         ax = Math.sqrt(zx * zx + kx * kx + sx * sx);
-       if (0 === ax) throw new Error("Can't raycast along a zero vector");
-       return function(xx, px, gx, Zx, Px, Ux, bx, Fx, fx, zx) {
-         for (var kx = 0, sx = Math.floor, ax = 0 | sx(px), wx = 0 | sx(gx), Nx = 0 | sx(Zx), lx = Px > 0 ? 1 : -1, Ix = Ux > 0 ? 1 : -1, cx = bx > 0 ? 1 : -1, vx = Math.abs(1 / Px), dx = Math.abs(1 / Ux), Yx = Math.abs(1 / bx), qx = vx < 1 / 0 ? vx * (lx > 0 ? ax + 1 - px : px -  … [truncated]
-           var Lx = xx(ax, wx, Nx);
-           if (Lx) return fx && (fx[0] = px + kx * Px, fx[1] = gx + kx * Ux, fx[2] = Zx + kx * bx), zx && (zx[0] = zx[1] = zx[2] = 0, 0 === ox && (zx[0] = -lx), 1 === ox && (zx[1] = -Ix), 2 === ox && (zx[2] = -cx)), Lx;
-           qx < hx ? qx < nx ? (ax += lx, kx = qx, qx += vx, ox = 0) : (Nx += cx, kx = nx, nx += Yx, ox = 2) : hx < nx ? (wx += Ix, kx = hx, hx += dx, ox = 1) : (Nx += cx, kx = nx, nx += Yx, ox = 2)
-         }
- ... (3 more removed lines; see GitHub link above)
+   39580: (PP, JP) => {
+     var RP = "hexagon",
+       AP = [11043],
+       fP = "f312",
+       sP = "M33.5 220.3c-12.7 22.2-12.7 49.4 0 71.5l96.2 168.1c12.8 22.4 36.7 36.2 62.5 36.2l191.6 0c25.8 0 49.7-13.8 62.5-36.2l96.2-168.1c12.7-22.2 12.7-49.4 0-71.5L446.3 52.2C433.5 29.8 409.6 16 383.8 16L192.2 16c-25.8 0-49.7 13.8-62.5 36.2L33.5 220.3z";
+     JP.b = {
+       prefix: "fas",
+       iconName: RP,
+       icon: [576, 512, AP, fP, sP]
+     }, JP.f = JP.b
```

#### 4. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L84-L174` → after: `L107-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L107-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/182.js#L107-L116) · [Before (L84-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/182.js#L84-L174)

```diff
-   43501: (xx, px, gx) => {
-     gx.d(px, {
-       b: () => Zx
-     });
-     class Zx {
-       constructor() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
-           px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10;
-         this.oR = !1, this.yR = !1, this.Pc = 30, this.WE = 0, this.JR = 100, this.cc = !1, this.fullscreen = !1, this.Iq = function(xx) {}, this.jR = function(xx, px, gx) {}, this.Xs = function() {}, this.wq = function() {}, this.Y1 = function() {}, this.onFullscreenChanged = fu … [truncated]
-           function(xx) {
-             if ("loading" === document.readyState) {
-               var px = () => {
-                 document.removeEventListener("readystatechange", px), xx()
-               };
-               document.addEventListener("readystatechange", px)
-             } else setTimeout(xx, 0)
- ... (75 more removed lines; see GitHub link above)
+   9816: (PP, JP) => {
+     var RP = "moon",
+       AP = [127769, 9214],
+       fP = "f186",
+       sP = "M256 0C114.6 0 0 114.6 0 256S114.6 512 256 512c68.8 0 131.3-27.2 177.3-71.4 7.3-7 9.4-17.9 5.3-27.1s-13.7-14.9-23.8-14.1c-4.9 .4-9.8 .6-14.8 .6-101.6 0-184-82.4-184-184 0-72.1 41.5-134.6 102.1-164.8 9.1-4.5 14.3-14.3 13.1-24.4S322.6 8.5 312.7 6.3C294.4 2.2 275.4 0 256 … [truncated]
+     JP.c = {
+       prefix: "fas",
+       iconName: RP,
+       icon: [512, 512, AP, fP, sP]
+     }, JP.g = JP.c
```

#### 5. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L176-L178` → after: `L118-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L118-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/182.js#L118-L120) · [Before (L176-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/182.js#L176-L178)

```diff
-   42396: (xx, px, gx) => {
-     gx.d(px, {
-       d: () => Ux
+   8883: (PP, JP) => {
+     Object.defineProperty(JP, "__esModule", {
+       value: !0
```

#### 6. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L180-L217` → after: `L122-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L122-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/182.js#L122-L129) · [Before (L180-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/182.js#L180-L217)

```diff
-     var Zx = gx(42401);
-     const Px = (xx, px, gx) => xx ? xx.getClassName && "Mesh" === xx.getClassName() ? null : !xx.getClassName || "SubMesh" !== xx.getClassName() && "PhysicsBody" !== xx.getClassName() ? xx.clone ? xx.clone() : Array.isArray(xx) ? xx.slice() : gx && "object" === typeof xx ? {
-       ...xx
-     } : null : xx.clone(px) : null;
-     class Ux {
-       static DeepCopy(xx, px, gx, Ux) {
-         let bx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         const Fx = function(xx) {
-           const px = [];
-           do {
-             const gx = Object.getOwnPropertyNames(xx);
-             for (const xx of gx) - 1 === px.indexOf(xx) && px.push(xx)
-           } while (xx = Object.getPrototypeOf(xx));
-           return px
-         }(xx);
-         for (const zx of Fx) {
- ... (22 more removed lines; see GitHub link above)
+     var RP = "plus",
+       AP = [10133, 61543, "add"],
+       fP = "M256 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 160-160 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0 0 160c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160 160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-160 0 0-160z";
+     JP.definition = {
+       prefix: "fas",
+       iconName: RP,
+       icon: [448, 512, AP, "2b", fP]
+     }, JP.faPlus = JP.definition, JP.prefix = "fas", JP.iconName = RP, JP.width = 448, JP.height = 512, JP.ligatures = AP, JP.unicode = "2b", JP.svgPathData = fP, JP.aliases = AP
```

#### 7. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L219-L261` → after: `L131-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L131-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/182.js#L131-L140) · [Before (L219-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/182.js#L219-L261)

```diff
-   42442: (xx, px, gx) => {
-     gx.d(px, {
-       c: () => Px,
-       d: () => Ux,
-       h: () => bx,
-       i: () => Fx
-     });
-     var Zx = gx(40779);
-     class Px {
-       constructor(xx, px, gx) {
-         this.gradient = xx, this.color1 = px, this.color2 = gx
-       }
-       getColorToRef(xx) {
-         this.color2 ? Zx.c.LerpToRef(this.color1, this.color2, Math.random(), xx) : xx.iJ(this.color1)
-       }
-     }
- ... (27 more removed lines; see GitHub link above)
+   10064: (PP, JP) => {
+     var RP = "snowflake",
+       AP = [10052, 10054],
+       fP = "f2dc",
+       sP = "M288.2 0c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 62.1-15-15c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l49 49 0 70.6-61.2-35.3-17.9-66.9c-3.4-12.8-16.6-20.4-29.4-17S95.3 98 98.7 110.8l5.5 20.5-53.7-31C35.2 91.5 15.6 96.7 6.8 112s-3.6 34.9 11.7 43.7l53.7 31-20.5 5.5c-12.8  … [truncated]
+     JP.b = {
+       prefix: "fas",
+       iconName: RP,
+       icon: [512, 512, AP, fP, sP]
+     }, JP.f = JP.b
```

#### 8. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L263-L332` → after: `L142-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L142-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/182.js#L142-L151) · [Before (L263-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/182.js#L263-L332)

```diff
-   42401: (xx, px, gx) => {
-     gx.d(px, {
-       c: () => Zx
-     });
-     class Zx {
-       static _CheckLimit(xx, px) {
-         let gx = Zx._LogLimitOutputs[xx];
-         return gx ? gx.current++ : (gx = {
-           limit: px,
-           current: 1
-         }, Zx._LogLimitOutputs[xx] = gx), gx.current <= gx.limit
-       }
-       static _GenerateLimitMessage(xx) {
-         let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-         const gx = Zx._LogLimitOutputs[xx];
-         if (!gx || !Zx.MessageLimitReached) return;
- ... (54 more removed lines; see GitHub link above)
+   39582: (PP, JP) => {
+     var RP = "spade",
+       AP = [9824],
+       fP = "f2f4",
+       sP = "M220.6 14.9C230.1 5.3 243 0 256.5 0s26.4 5.3 35.9 14.9L475 197.5c50 50 50 131 0 181s-131 50-181 0l-5.5-5.5 0 75 32 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-128 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l32 0 0-75-5.5 5.5c-50 50-131 50-181 0s-50-131 0-181L220.6 14.9z";
+     JP.c = {
+       prefix: "fas",
+       iconName: RP,
+       icon: [512, 512, AP, fP, sP]
+     }, JP.e = JP.c
```

#### 9. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L334-L382` → after: `L153-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L153-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/182.js#L153-L162) · [Before (L334-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/182.js#L334-L382)

```diff
-   42449: (xx, px, gx) => {
-     gx.d(px, {
-       b: () => bx
-     });
-     var Zx = gx(40666),
-       Px = gx(40700),
-       Ux = gx(42396);
-     class bx {
-       constructor() {
-         this.direction1 = new Zx.o(0, 1, 0), this.direction2 = new Zx.o(0, 1, 0), this.minEmitBox = new Zx.o(-.5, -.5, -.5), this.maxEmitBox = new Zx.o(.5, .5, .5)
-       }
-       startDirectionFunction(xx, px, gx, Ux) {
-         const bx = (0, Px.RandomRange)(this.direction1.x, this.direction2.x),
-           Fx = (0, Px.RandomRange)(this.direction1.y, this.direction2.y),
-           fx = (0, Px.RandomRange)(this.direction1.z, this.direction2.z);
-         if (Ux) return px.x = bx, px.y = Fx, void(px.z = fx);
- ... (33 more removed lines; see GitHub link above)
+   39589: (PP, JP) => {
+     var RP = "square",
+       AP = [9632, 9723, 9724, 61590],
+       fP = "f0c8",
+       sP = "M64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96C0 60.7 28.7 32 64 32z";
+     JP.d = {
+       prefix: "fas",
+       iconName: RP,
+       icon: [448, 512, AP, fP, sP]
+     }, JP.e = JP.d
```

#### 10. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L384-L475` → after: `L164-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L164-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/182.js#L164-L200) · [Before (L384-L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/182.js#L384-L475)

```diff
-   42392: (xx, px, gx) => {
-     gx.d(px, {
-       e: () => Fx,
-       f: () => bx
-     });
-     var Zx = gx(40666),
-       Px = gx(40700),
-       Ux = gx(42396);
-     class bx {
-       constructor() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
-           px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
-           gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
-           Px = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-         this.radius = xx, this.height = px, this.radiusRange = gx, this.directionRandomizer = Px, this._tempVector = Zx.o.Zero()
-       }
- ... (76 more removed lines; see GitHub link above)
+   10091: (PP, JP) => {
+     var RP = "star",
+       AP = [11088, 61446],
+       fP = "f005",
+       sP = "M309.5-18.9c-4.1-8-12.4-13.1-21.4-13.1s-17.3 5.1-21.4 13.1L193.1 125.3 33.2 150.7c-8.9 1.4-16.3 7.7-19.1 16.3s-.5 18 5.8 24.4l114.4 114.5-25.2 159.9c-1.4 8.9 2.3 17.9 9.6 23.2s16.9 6.1 25 2L288.1 417.6 432.4 491c8 4.1 17.7 3.3 25-2s11-14.2 9.6-23.2L441.7 305.9 556.1 1 … [truncated]
+     JP.e = {
+       prefix: "fas",
+       iconName: RP,
+       icon: [576, 512, AP, fP, sP]
+     }, JP.g = JP.e
+   },
+   39594: (PP, JP) => {
+     var RP = [9728],
+       AP = "f185",
+       fP = "M288-32c8.4 0 16.3 4.4 20.6 11.7L364.1 72.3 468.9 46c8.2-2 16.9 .4 22.8 6.3S500 67 498 75.1l-26.3 104.7 92.7 55.5c7.2 4.3 11.7 12.2 11.7 20.6s-4.4 16.3-11.7 20.6L471.7 332.1 498 436.8c2 8.2-.4 16.9-6.3 22.8S477 468 468.9 466l-104.7-26.3-55.5 92.7c-4.3 7.2-12.2 11.7-20 … [truncated]
+     JP.d = {
+ ... (21 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L479` → after: `L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/182.js#L293) · [Before (L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/182.js#L479)

```diff
-   42526: (xx, px, gx) => {
+   40574: (PP, JP, RP) => {
```

#### 12. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L481` → after: `L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/182.js#L295) · [Before (L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/182.js#L481)

```diff
-       b: () => sx
+       e: () => SP
```

#### 13. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L483-L516` → after: `L297-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L297-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/182.js#L297-L314) · [Before (L483-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/182.js#L483-L516)

```diff
-     const Zx = .5 * (Math.sqrt(3) - 1),
-       Px = (3 - Math.sqrt(3)) / 6,
-       Ux = 1 / 3,
-       bx = 1 / 6,
-       Fx = (Math.sqrt(5) - 1) / 4,
-       fx = (5 - Math.sqrt(5)) / 20,
-       zx = new Float32Array([1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1, 0, 1, 0, 1, -1, 0, 1, 1, 0, -1, -1, 0, -1, 0, 1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1]),
-       kx = new Float32Array([0, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 1, 0, 1, 1, 1, 0, 1, -1, 1, 0, -1, 1, 1, 0, -1, -1, -1, 0, 1, 1, -1, 0, 1, -1, -1, 0, -1, 1, -1, 0, -1, -1, 1, 1, 0, 1, 1, 1, 0, -1, 1, -1, 0,  … [truncated]
-     const sx = class {
-       constructor() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
-         const px = "function" == typeof xx ? xx : function(xx) {
-           let px = 0,
-             gx = 0,
-             Zx = 0,
-             Px = 1;
- ... (18 more removed lines; see GitHub link above)
+     var AP = RP(71);
+     const fP = AP.useLayoutEffect;
+     const sP = function(PP) {
+       var JP = (0, AP.useRef)(PP);
+       return fP((function() {
+         JP.current = PP
+       })), JP
+     };
+     var SP = function(PP) {
+       var JP = sP(PP);
+       (0, AP.useEffect)((function() {
+         var PP = function(PP) {
+           var RP;
+           if (null != JP.current && (RP = JP.current(PP)), PP.defaultPrevented && (PP.returnValue = ""), "string" === typeof RP) return PP.returnValue = RP, RP
+         };
+         return window.addEventListener("beforeunload", PP),
+ ... (2 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L518-L701` → after: `L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/182.js#L316) · [Before (L518-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/182.js#L518-L701)

```diff
-         }(xx);
-         this.p = function(xx) {
-           const px = new Uint8Array(256);
-           for (let gx = 0; gx < 256; gx++) px[gx] = gx;
-           for (let gx = 0; gx < 255; gx++) {
-             const Zx = gx + ~~(xx() * (256 - gx)),
-               Px = px[gx];
-             px[gx] = px[Zx], px[Zx] = Px
-           }
-           return px
-         }(px), this.perm = new Uint8Array(512), this.permMod12 = new Uint8Array(512);
-         for (let gx = 0; gx < 512; gx++) this.perm[gx] = this.p[255 & gx], this.permMod12[gx] = this.perm[gx] % 12
-       }
-       noise2D(xx, px) {
-         const gx = this.permMod12,
-           Ux = this.perm;
- ... (168 more removed lines; see GitHub link above)
+       }), [])
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/183.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/183.js` (40 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad)

#### 1. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L4-L33` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/183.js#L4-L13) · [Before (L4-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/183.js#L4-L33)

```diff
-   11218: (xx, px, gx) => {
-     gx.d(px, {
-       c: () => Fx
-     });
-     var Zx = gx(24),
-       Px = gx(1429),
-       Ux = gx(7045),
-       bx = gx(1526);
- 
-     function Fx(xx) {
-       let {
-         note: px
-       } = xx;
-       const {
-         t: gx
-       } = (0, Px.D)(), {
- ... (14 more removed lines; see GitHub link above)
+   10187: (PP, JP) => {
+     var RP = "trophy",
+       AP = [127942],
+       fP = "f091",
+       sP = "M144.3 0l224 0c26.5 0 48.1 21.8 47.1 48.2-.2 5.3-.4 10.6-.7 15.8l49.6 0c26.1 0 49.1 21.6 47.1 49.8-7.5 103.7-60.5 160.7-118 190.5-15.8 8.2-31.9 14.3-47.2 18.8-20.2 28.6-41.2 43.7-57.9 51.8l0 73.1 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14 … [truncated]
+     JP.d = {
+       prefix: "fas",
+       iconName: RP,
+       icon: [512, 512, AP, fP, sP]
+     }, JP.e = JP.d
```

#### 2. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L35-L219` → after: `L15-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/183.js#L15-L17) · [Before (L35-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/183.js#L35-L219)

```diff
-   11206: (xx, px, gx) => {
-     gx.d(px, {
-       e: () => Gg,
-       g: () => Mg
-     });
-     var Zx = gx(1429),
-       Px = gx(74),
-       Ux = gx(2378),
-       bx = gx(2386),
-       Fx = gx(1352),
-       fx = gx.n(Fx),
-       zx = gx(1770),
-       kx = gx(24),
-       sx = gx(110),
-       ax = gx(806),
-       wx = gx(7045),
- ... (169 more removed lines; see GitHub link above)
+   43850: (PP, JP, RP) => {
+     PP.exports = fP;
+     var AP = RP(467);
```

#### 3. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L222-L231` → after: `L20-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L20-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/183.js#L20-L61) · [Before (L222-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/183.js#L222-L231)

```diff
-       var gx;
-       xx.contains(document.activeElement) && px.focus({
-         preventScroll: !0
-       }), null === (gx = (0, ex.f)()) || void 0 === gx || gx.handOverPadFocus(xx, px)
-     }
- 
-     function Ox(xx) {
-       const px = xx.closest("[data-hud-row]"),
-         gx = null === px || void 0 === px ? void 0 : px.querySelector(".HudElementRowName");
-       return !(!px || !gx) && (tx(px, gx), !0)
+       if (!(this instanceof fP)) return new fP(PP, JP);
+       var RP = AP.create();
+       AP.add(RP, PP, JP), this.base = AP.min(AP.create(), PP, RP), this.vec = AP.clone(JP), this.max = AP.max(AP.create(), PP, RP), this.mag = AP.length(this.vec)
+     }
+     var sP = fP.prototype;
+     sP.width = function() {
+       return this.vec[0]
+     }, sP.height = function() {
+       return this.vec[1]
+     }, sP.depth = function() {
+       return this.vec[2]
+     }, sP.x0 = function() {
+       return this.base[0]
+     }, sP.y0 = function() {
+       return this.base[1]
+     }, sP.z0 = function() {
+ ... (26 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L233-L343` → after: `L63-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L63-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/183.js#L63-L78) · [Before (L233-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/183.js#L233-L343)

```diff
-     const Vx = "button:not(:disabled), [role=button]:not([aria-disabled='true'])";
- 
-     function Mx(xx, px) {
-       return "joystick" === xx && !px
-     }
- 
-     function Gx() {
-       const {
-         t: xx
-       } = (0, Zx.D)();
-       return (0, qx.jsx)(zx.S, {
-         className: "HudFixJoystickButton",
-         analyticsClick: {
-           id: "hud_layout.fix_joystick"
-         },
-         onClick: xx => {
- ... (95 more removed lines; see GitHub link above)
+   },
+   43844: PP => {
+     PP.exports = function(PP, JP, RP, AP, fP, sP) {
+       var SP = +JP[0],
+         GP = +JP[1],
+         lP = +JP[2],
+         wP = +RP[0],
+         IP = +RP[1],
+         gP = +RP[2],
+         jP = Math.sqrt(wP * wP + IP * IP + gP * gP);
+       if (0 === jP) throw new Error("Can't raycast along a zero vector");
+       return function(PP, JP, RP, AP, fP, sP, SP, GP, lP, wP) {
+         for (var IP = 0, gP = Math.floor, jP = 0 | gP(JP), vP = 0 | gP(RP), yP = 0 | gP(AP), zP = fP > 0 ? 1 : -1, pP = sP > 0 ? 1 : -1, xP = SP > 0 ? 1 : -1, LP = Math.abs(1 / fP), HP = Math.abs(1 / sP), ZP = Math.abs(1 / SP), nP = LP < 1 / 0 ? LP * (zP > 0 ? jP + 1 - JP : JP -  … [truncated]
+           var aP = PP(jP, vP, yP);
+           if (aP) return lP && (lP[0] = JP + IP * fP, lP[1] = RP + IP * sP, lP[2] = AP + IP * SP), wP && (wP[0] = wP[1] = wP[2] = 0, 0 === hP && (wP[0] = -zP), 1 === hP && (wP[1] = -pP), 2 === hP && (wP[2] = -xP)), aP;
+           nP < DP ? nP < TP ? (jP += zP, IP = nP, nP += LP, hP = 0) : (yP += xP, IP = TP, TP += ZP, hP = 2) : DP < TP ? (vP += pP, IP = DP, DP += HP, hP = 1) : (yP += xP, IP = TP, TP += ZP, hP = 2)
```

#### 5. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L345-L428` → after: `L80-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L80-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/183.js#L80-L81) · [Before (L345-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/183.js#L345-L428)

```diff
-       };
- 
-     function Fp(xx) {
-       let {
-         id: px,
-         hidden: gx,
-         parked: Zx,
-         unslotted: Px = !1
-       } = xx;
-       return (0, qx.jsx)("div", {
-         className: fx()("TopRightIcon", Rx.r[px], {
-           HudPreviewGhost: gx.has(px),
-           [jx.d]: void 0 !== Zx,
-           [jx.f]: Px
-         }),
-         ...bp(Zx),
- ... (68 more removed lines; see GitHub link above)
+         return lP && (lP[0] = JP + IP * fP, lP[1] = RP + IP * sP, lP[2] = AP + IP * SP), wP && (wP[0] = wP[1] = wP[2] = 0), 0
+       }(PP, SP, GP, lP, wP /= jP, IP /= jP, gP /= jP, AP = "undefined" === typeof AP ? 64 : +AP, fP, sP)
```

#### 6. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L430-L960` → after: `L83-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L83-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/183.js#L83-L158) · [Before (L430-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/183.js#L430-L960)

```diff
- 
-     function zp(xx) {
-       let {
-         icon: px
-       } = xx;
-       return (0, qx.jsx)("div", {
-         className: "TopRightIcon",
-         children: (0, qx.jsx)("div", {
-           className: "UiItemIcon SmallTextBold",
-           children: (0, qx.jsx)("div", {
-             className: "ScaleOnHover",
-             children: (0, qx.jsx)(Xx.b, {
-               name: px
-             })
-           })
-         })
- ... (515 more removed lines; see GitHub link above)
+   },
+   43833: (PP, JP, RP) => {
+     RP.d(JP, {
+       d: () => AP
+     });
+     class AP {
+       constructor() {
+         let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
+           JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10;
+         this.A_ = !1, this.f_ = !1, this.Ep = 30, this.Z2 = 0, this.S_ = 100, this.yx = !1, this.fullscreen = !1, this.nH = function(PP) {}, this.l_ = function(PP, JP, RP) {}, this.qg = function() {}, this.ZH = function() {}, this.j_ = function() {}, this.onFullscreenChanged = fu … [truncated]
+           function(PP) {
+             if ("loading" === document.readyState) {
+               var JP = () => {
+                 document.removeEventListener("readystatechange", JP), PP()
+               };
+               document.addEventListener("readystatechange", JP)
+ ... (60 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L964-L967` → after: `L162-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/183.js#L162-L163) · [Before (L964-L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/183.js#L964-L967)

```diff
-       const [xx, px] = (0, Px.useState)({}), gx = (0, Px.useCallback)((xx => {
-         px((px => [...new Set([...Object.keys(px), ...Object.keys(xx)])].every((gx => px[gx] === xx[gx])) ? px : xx))
-       }), []);
-       return [xx, gx]
+       let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
+       this.nowObject = performance || Date, this.pollTime = PP, this.renderAccum = 0, this.lastTickStarted = 0, this.lastFrameStarted = 0, this.lastRenderStarted = 0, this.avgTickTime = 2, this.frameCB = null, this.intervalCB = null, this.intervalID = -1
```

#### 8. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L969` → after: `L165-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L165-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/183.js#L165-L166) · [Before (L969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/183.js#L969)

```diff
-     const Yp = .05;
+     var sP = 3,
+       SP = 20;
```

#### 9. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L972-L1057` → after: `L169-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L169-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/183.js#L169-L173) · [Before (L972-L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/183.js#L972-L1057)

```diff
-       var px;
-       let {
-         selected: gx,
-         layout: Px,
-         actionButtons: Ux,
-         keyNames: bx,
-         overlaps: Fx,
-         scaleCaps: kx,
-         joystickFixed: sx,
-         onScale: ax,
-         onHidden: wx,
-         onReset: Nx,
-         locked: lx,
-         lockable: Ix,
-         onLocked: cx,
-         extra: vx
- ... (70 more removed lines; see GitHub link above)
+       for (var JP = PP._data, RP = 1e3 / PP.Ep, AP = JP.nowObject.now() + SP, fP = 0; JP.nowObject.now() >= JP.lastTickStarted + RP && JP.nowObject.now() < AP && ++fP <= sP;) PP.nH(RP), JP.lastTickStarted += RP;
+       var GP = 5 * (RP + 5),
+         lP = JP.nowObject.now();
+       if (lP - JP.lastTickStarted > GP)
+         for (; lP >= JP.lastTickStarted + RP;) JP.lastTickStarted += RP
```

#### 10. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L1059-L1100` → after: `L175-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L175-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/183.js#L175-L192) · [Before (L1059-L1100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/183.js#L1059-L1100)

```diff
-     var hp = gx(1363),
-       np = gx(5977);
-     const op = "HudPreviewDoc",
-       Lp = {
-         hotbar: "TouchHotbar",
-         keysAbove: "TouchHotbarKeysAbove",
-         hasShop: "TouchHotbarHasShop",
-         hasBag: "TouchHotbarHasBag"
-       },
-       Tp = new Set([op, ...Object.values(Lp)]),
-       Cp = new Set(Lx.y.map(Rx.D)),
-       Hp = new Set(Rx.l),
-       Bp = 'style, link[rel="stylesheet"]';
- 
-     function ep(xx, px, gx, Zx) {
-       const Px = new Map,
- ... (26 more removed lines; see GitHub link above)
+   },
+   42694: (PP, JP, RP) => {
+     RP.d(JP, {
+       b: () => sP
+     });
+     var AP = RP(42702);
+     const fP = (PP, JP, RP) => PP ? PP.getClassName && "Mesh" === PP.getClassName() ? null : !PP.getClassName || "SubMesh" !== PP.getClassName() && "PhysicsBody" !== PP.getClassName() ? PP.clone ? PP.clone() : Array.isArray(PP) ? PP.slice() : RP && "object" === typeof PP ? {
+       ...PP
+     } : null : PP.clone(JP) : null;
+     class sP {
+       static DeepCopy(PP, JP, RP, sP) {
+         let SP = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+         const GP = function(PP) {
+           const JP = [];
+           do {
+             const RP = Object.getOwnPropertyNames(PP);
+ ... (2 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L1102-L1114` → after: `L194-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L194-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/183.js#L194-L213) · [Before (L1102-L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/183.js#L1102-L1114)

```diff
-         },
-         sx = () => {
-           const Zx = function(xx) {
-               const px = [...xx.body.children].filter((xx => xx.matches(Bp)));
-               return [...xx.head.querySelectorAll(Bp), ...px]
-             }(xx).filter(Fx),
-             bx = new Set(Zx);
-           for (const [xx, px] of Px) bx.has(xx) || (px.remove(), Px.delete(xx), Ux.delete(px));
-           let fx = null;
-           for (let xx = Zx.length - 1; xx >= 0; xx--) {
-             const Ux = Zx[xx];
-             let bx = Px.get(Ux);
-             bx ? "STYLE" === Ux.tagName && bx.textContent !== Ux.textContent && (bx.textContent = Ux.textContent, null === gx || void 0 === gx || gx()) : (bx = kx(Ux), Px.set(Ux, bx), px.head.insertBefore(bx, fx)), fx = bx
+         }(PP);
+         for (const wP of GP) {
+           if ("_" === wP[0] && (!sP || -1 === sP.indexOf(wP))) continue;
+           if (wP.endsWith("Observable")) continue;
+           if (RP && -1 !== RP.indexOf(wP)) continue;
+           const GP = PP[wP],
+             IP = typeof GP;
+           if ("function" !== IP) try {
+             if ("object" === IP)
+               if (GP instanceof Uint8Array) JP[wP] = Uint8Array.from(GP);
+               else if (GP instanceof Array) {
+               if (JP[wP] = [], GP.length > 0)
+                 if ("object" == typeof GP[0])
+                   for (let PP = 0; PP < GP.length; PP++) {
+                     const RP = fP(GP[PP], JP, SP); - 1 === JP[wP].indexOf(RP) && JP[wP].push(RP)
+                   } else JP[wP] = GP.slice(0)
+ ... (4 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L1116-L1127` → after: `L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/183.js#L215) · [Before (L1116-L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/183.js#L1116-L1127)

```diff
-           zx()
-         };
-       sx();
-       const ax = new MutationObserver(sx);
-       return ax.observe(xx.head, {
-         childList: !0,
-         subtree: !0,
-         characterData: !0
-       }), ax.observe(xx.body, {
-         childList: !0
-       }), () => {
-         ax.disconnect()
+         }
```

#### 13. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L1130-L1165` → after: `L218-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L218-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/183.js#L218-L233) · [Before (L1130-L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/183.js#L1130-L1165)

```diff
- 
-     function Xp(xx, px, gx) {
-       let {
-         keysAbove: Zx
-       } = gx;
-       const Px = [...xx.documentElement.classList].filter((xx => !Tp.has(xx) && !Hp.has(xx))),
-         Ux = [...px.documentElement.classList].filter((xx => Hp.has(xx))),
-         bx = [op, Lp.hotbar, Lp.hasShop, Lp.hasBag];
-       Zx && bx.push(Lp.keysAbove), px.documentElement.className = [...Px, ...bx, ...Ux].join(" ")
-     }
-     const yp = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"];
- 
-     function Dp(xx, px, gx, Zx, Px) {
-       const Ux = (0, Lx.B)(gx, Zx, "joystick"),
-         bx = (0, Rx.H)((0, Rx.S)(gx, Zx, Px), Zx),
-         Fx = bx.classes.filter((xx => !Cp.has(xx))),
- ... (20 more removed lines; see GitHub link above)
+   },
+   42743: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => fP,
+       i: () => sP,
+       j: () => SP,
+       k: () => GP
+     });
+     var AP = RP(41088);
+     class fP {
+       constructor(PP, JP, RP) {
+         this.gradient = PP, this.color1 = JP, this.color2 = RP
+       }
+       getColorToRef(PP) {
+         this.color2 ? AP.g.LerpToRef(this.color1, this.color2, Math.random(), PP) : PP.Wk(this.color1)
+       }
```

#### 14. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L1167-L1177` → after: `L235-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L235-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/183.js#L235-L237) · [Before (L1167-L1177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/183.js#L1167-L1177)

```diff
- 
-     function Kp(xx, px, gx) {
-       const Zx = xx.documentElement.style,
-         Px = (0, Rx.O)(px),
-         Ux = Zx.getPropertyValue(Px);
-       try {
-         return gx((xx => {
-           Zx.setProperty(Px, String(xx))
-         }))
-       } finally {
-         "" === Ux ? Zx.removeProperty(Px) : Zx.setProperty(Px, Ux)
+     class sP {
+       constructor(PP, JP) {
+         this.gradient = PP, this.color = JP
```

#### 15. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L1180-L1189` → after: `L240-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L240-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/183.js#L240-L246) · [Before (L1180-L1189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/183.js#L1180-L1189)

```diff
- 
-     function Wp(xx, px) {
-       const [gx, Zx] = Kp(xx, "hotbar", (px => {
-         const gx = gx => {
-           var Zx, Px;
-           return px(gx), null !== (Zx = null === (Px = xx.querySelector(".HotBarGameItemsContainer")) || void 0 === Px ? void 0 : Px.getBoundingClientRect().width) && void 0 !== Zx ? Zx : 0
-         };
-         return [gx(1), gx(Lx.l)]
-       }));
-       return gx <= 0 ? Lx.l : Math.min(Lx.l, Math.max(1, Math.floor(Zx / gx / px + 1e-6) * px))
+     class SP {
+       constructor(PP, JP, RP) {
+         this.gradient = PP, this.factor1 = JP, this.factor2 = RP
+       }
+       getFactor() {
+         return void 0 === this.factor2 || this.factor2 === this.factor1 ? this.factor1 : this.factor1 + (this.factor2 - this.factor1) * Math.random()
+       }
```

#### 16. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L1191-L1236` → after: `L248-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L248-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/183.js#L248-L251) · [Before (L1191-L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/183.js#L1191-L1236)

```diff
-     const tp = 3,
-       Op = .5,
-       Vp = xx => xx.right - xx.left;
-     const Mp = (xx, px) => Math.abs((0, mx.b)(xx).x - (0, mx.b)(px).x) + Math.abs((0, mx.b)(xx).y - (0, mx.b)(px).y) + Math.abs(Vp(xx) - Vp(px));
- 
-     function Gp(xx, px, gx, Zx, Px) {
-       let {
-         canKeep: Ux = () => !0,
-         passes: bx = tp,
-         before: Fx
-       } = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {};
-       const fx = px.hudLayouts[gx].hudLocked.filter(Ux);
-       if (0 === fx.length) return px;
-       const zx = [...yx.c].filter((Zx => !fx.includes(Zx) && (0, Lx.B)(xx, gx, Zx).join() === (0, Lx.B)(px, gx, Zx).join())),
-         kx = xx => {
-           const px = (0, mx.C)(zx.flatMap((px => xx[px] ? [xx[px]] : [])));
- ... (30 more removed lines; see GitHub link above)
+     class GP {
+       static GetCurrentGradient(PP, JP, RP) {
+         if (JP[0].gradient > PP) return void RP(JP[0], JP[0], 1);
+         for (let fP = 0; fP < JP.length - 1; fP++) {
```

#### 17. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L1238-L1250` → after: `L253-L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L253-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/183.js#L253-L256) · [Before (L1238-L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/183.js#L1238-L1250)

```diff
-             Ux = Ix[px],
-             bx = Px && Ux ? Sp(px, (0, Lx.B)(Yx, gx, px), Px, Ux, Zx) : null;
-           bx ? xx.set(px, bx) : dx.delete(px)
-         }
-         if (0 === xx.size) break;
-         let Px = Yx;
-         for (const [px, Zx] of xx) Px = (0, Lx.kb)(Px, gx, px, Zx);
-         const Ux = null === (qx = ax(Px)) || void 0 === qx ? void 0 : qx.boxes;
-         if (!Ux) return px;
-         let bx = Yx;
-         for (const [px, Zx] of xx) {
-           const xx = Ux[px];
-           xx && Mp(lx[px], xx) < Mp(lx[px], Ix[px]) - Op ? bx = (0, Lx.kb)(bx, gx, px, Zx) : dx.delete(px)
+             sP = JP[fP + 1];
+           if (PP >= AP.gradient && PP <= sP.gradient) {
+             return void RP(AP, sP, (PP - AP.gradient) / (sP.gradient - AP.gradient))
+           }
```
