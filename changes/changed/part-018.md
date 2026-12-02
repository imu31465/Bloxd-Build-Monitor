# Changed — Bundle Modifications Report (Part 018 / 083)

- **Updated at**: `2026-12-03T00:33 JST`
- **Part**: `18 / 83` (**299** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 017](part-017.md) · [Part 019 →](part-019.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/288.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/288.js` (405 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468)

#### 390. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L16880-L16886` → after: `L16002-L16005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R16002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L16002-L16005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L16002-L16005) · [Before (L16880-L16886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L16880-L16886)

```diff
-     }(sp.s);
- 
-     function rn(VV) {
-       return XV => {
-         let PV = 0;
-         for (const tV of VV.getInventoryItems())(null === tV || void 0 === tV ? void 0 : tV.name) === XV && (PV += null === tV.amount ? 1 : Math.max(tV.amount, 0));
-         return PV
+       withRelationship(UU) {
+         this._rs || (this._rs = new ek);
+         const oU = this._rs.items;
+         return oU.some((oU => oU.id === UU.id)) || oU.push(UU), this.withContentType(new Fk("rels", Tk.Relationships)), this
```

#### 391. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L16888-L16906` → after: `L16007-L16015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R16007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L16007-L16015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L16007-L16015) · [Before (L16888-L16906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L16888-L16906)

```diff
-     }
- 
-     function Wn(VV, XV, PV, tV) {
-       VV.getClientOption(XV, "canCraft") && "inventory" !== fp.b.get("openInGameMenuName") && (Kn.open(PV, tV.get(), rn(VV)), ep.j.mZ("toggleMenu", `inventory|${PV}`))
-     }
-     let dn = null,
-       an = !1;
- 
-     function zn(VV) {
-       const XV = (0, If.d)();
-       VV === dn && XV === an || (dn = VV, an = XV, (0, sp.u)(function(VV, XV) {
-         const PV = new Map;
-         for (let tV = VV + 1; tV <= pV.length; tV++) {
-           const pV = Kf(tV, VV, XV);
-           if (pV)
-             for (const XV of nV(tV).unlocks) PV.set(XV, {
- ... (3 more removed lines; see GitHub link above)
+       withModel(UU) {
+         return UU instanceof uk && (UU = UU.build()), this._m = UU, this.withContentType(new Fk("model", Tk.Model)), this
+       }
+       build() {
+         if (!this._m) throw new Error("Invalid state: you Must provide at least a model.");
+         const UU = `${Pk}${pk}`;
+         if (!this._rs) {
+           const oU = `/${UU}`;
+           this.withRelationship(new lk("rel0", wk.ThreeDimModel, oU))
```

#### 392. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L16908-L16914` → after: `L16017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R16017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L16017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L16017) · [Before (L16908-L16914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L16908-L16914)

```diff
-         return PV
-       }(VV, XV)))
-     }
- 
-     function un() {
-       return (0, sp.B)(Ff(Object.keys(EV), Uf)), () => {
-         (0, sp.B)([])
+         return new sk(this._cts, this._rs, this._m)
```

#### 393. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L16935-L16955` → after: `L16022-L16058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R16022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L16022-L16058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L16022-L16058) · [Before (L16935-L16955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L16935-L16955)

```diff
-         this.toasts = VV, this.lastAt = -1 / 0
-       }
-       onAltAction(VV, XV, PV) {
-         const tV = VV.getTargetedBlock();
-         if (!tV || function(VV) {
-             const XV = VV.split("|")[0];
-             return mX(XV) || null !== kt(XV) || CV(XV) || fP.e.includes(XV)
-           }(PV) && !Bn.has(PV.split("|")[0])) return;
-         const pV = VV.HtV(XV);
-         if (!pV || !Bn.has(pV.name.split("|")[0]) || Date.now() - this.lastAt < 4e3) return;
-         const fV = pV.typeObj.id,
-           [IV, SV, gV] = tV.kw,
-           jV = VV.getBlockId(IV, SV, gV),
-           ZV = KV.j[jV];
-         (0 === jV || null !== ZV && void 0 !== ZV && ZV.Fk || null !== ZV && void 0 !== ZV && ZV.canBePlacedOver) && VV.isSolidToPlayerBlockId(fV) && VV.canModifyBlockAt(IV, SV, gV) && VV.stV(IV, SV, gV, fV) && !VV.stV(IV, SV, gV, fV, XV) && (this.lastAt = Date.now(), this.toasts … [truncated]
-           baf2ToastText: [(0, qV.qe)({
- ... (5 more removed lines; see GitHub link above)
+         this._o = UU
+       }
+       get options() {
+         return this._o
+       }
+       async serializeAsync(UU) {
+         const oU = await this.ensureZipLibReadyAsync();
+         if (!oU) return;
+         const yU = oU.Zip,
+           qU = oU.ZipDeflate;
+         if (!yU || !qU) throw new Error("fflate Zip / ZipDeflate not available");
+         const RU = function(UU, oU, yU) {
+           const RU = new qU(oU, {
+             level: 6
+           });
+           UU.add(RU);
+ ... (21 more added lines; see GitHub link above)
```

#### 394. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L16959-L16977` → after: `L16062-L16072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R16062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L16062-L16072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L16062-L16072) · [Before (L16959-L16977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L16959-L16977)

```diff
-       constructor(VV) {
-         this.show = VV, this.started = null, this.gatedThisHold = new Set, this.hintedAt = new Map
-       }
-       onMining(VV, XV, PV) {
-         var tV;
-         if (!XV) return this.started = null, void this.gatedThisHold.clear();
-         if (!VV) return void(this.started = null);
-         const pV = `${VV.x},${VV.y},${VV.z},${VV.Zg}`;
-         if (pV === this.started) return;
-         this.started = pV;
-         const fV = Et(VV.y) ? iw(VV.block, VV.Zg, VV.level) : null;
-         if (null === fV || this.gatedThisHold.has(pV)) return;
-         this.gatedThisHold.add(pV);
-         const IV = VV.block.split("|")[0];
-         PV - (null !== (tV = this.hintedAt.get(IV)) && void 0 !== tV ? tV : -1 / 0) < 5e3 || (this.hintedAt.set(IV, PV), this.show({
-           baf2ToastText: zw(fV, VV.block),
- ... (3 more removed lines; see GitHub link above)
+       static async SerializeToMemoryAsync(UU) {
+         const oU = new Array;
+         let yU = 0;
+         for (var qU = arguments.length, RU = new Array(qU > 1 ? qU - 1 : 0), DU = 1; DU < qU; DU++) RU[DU - 1] = arguments[DU];
+         if (await UU.serializeAsync((function(UU, qU, RU) {
+             oU.push(qU), yU += qU.length
+           }), ...RU), !yU) return;
+         const VU = new Uint8Array(yU);
+         let kU = 0;
+         for (const MU of oU) VU.set(MU, kU), kU += MU.length;
+         return VU
```

#### 395. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L16980-L16999` → after: `L16075-L16082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R16075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L16075-L16082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L16075-L16082) · [Before (L16980-L16999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L16980-L16999)

```diff
-     var qn = PV(42);
- 
-     function Gn(VV, XV) {
-       const PV = [...VV.baf2CoreBankPaused];
-       for (const [pV] of VV.baf2CoreBanked) PV.push(pV);
-       for (const IV of pV) {
-         for (const {
-             item: VV
-           }
-           of IV.cost) PV.push(VV);
-         for (const VV of IV.newDeposits) PV.push(VV.block);
-         for (const VV of IV.unlocks) PV.push(VV, FV(VV));
-         IV.reward && PV.push(IV.reward);
-         for (const {
-             item: VV
-           }
- ... (4 more removed lines; see GitHub link above)
+     class ck {}
+     ck.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
+     class ik {
+       constructor() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Number.MIN_SAFE_INTEGER,
+           yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+         this._from = UU, this._to = oU, this._step = yU, this._i = UU
```

#### 396. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L17001-L17003` → after: `L16084-L16090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R16084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L16084-L16090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L16084-L16090) · [Before (L17001-L17003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L17001-L17003)

```diff
-       return {
-         message: VV,
-         itemNames: XV([...new Set(PV)])
+       next() {
+         if (this._i < this._to) throw new Error("ST_ResourceID out of bound");
+         const UU = this._i;
+         return this._i += this._step, UU
+       }
+       reset() {
+         return this._i = this._from, this
```

#### 397. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L17006-L17037` → after: `L16093-L16112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R16093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L16093-L16112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L16093-L16112) · [Before (L17006-L17037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L17006-L17037)

```diff
-     const Jn = "baf2MultiblockGuide";
-     const Nn = new Map;
-     const Rn = function(VV, XV, PV, pV) {
-       let {
-         localPlayerId: fV
-       } = pV;
-       const IV = new AI,
-         SV = new ib,
-         jV = new ob,
-         ZV = new Bb(jV),
-         cV = (VV, XV) => {
-           XV ? ZV.observe(VV) : ZV.unobserve(VV)
-         },
-         bV = new Db,
-         kV = new qb(cV),
-         LV = VV => kV.covers(VV),
- ... (16 more removed lines; see GitHub link above)
+     class fk extends Ek {
+       constructor() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+         super({
+           ...fk.DefaultOptions,
+           ...UU
+         })
+       }
+       toModel(UU) {
+         for (var oU = arguments.length, yU = new Array(oU > 1 ? oU - 1 : 0), qU = 1; qU < oU; qU++) yU[qU - 1] = arguments[qU];
+         yU = yU.filter((UU => UU instanceof Tq.d || UU instanceof PU.d));
+         const RU = new ik,
+           DU = UU,
+           VU = new Map,
+           kU = this.options.exportInstances ? [] : null;
+         for (let MU = 0; MU < yU.length; MU++) {
+ ... (4 more added lines; see GitHub link above)
```

#### 398. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L17039-L17067` → after: `L16114-L16127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R16114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L16114-L16127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L16114-L16127) · [Before (L17039-L17067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L17039-L17067)

```diff
-           return tV
-         }(wV, fV, VV),
-         lV = new Ep(eV),
-         EV = new sk((() => fp.b.get("loadingOverlayVisible"))),
-         OV = new PZ(nV, lV, EV),
-         FV = new Ek,
-         rV = new Qn(EV),
-         WV = new hn((VV => {
-           EV.show(VV, VV.baf2ToastMs)
-         })),
-         iV = new zk(cV),
-         zV = new Iw(iV),
-         uV = new gI,
-         vV = new Ww,
-         DV = new iI,
-         BV = new qk({
- ... (13 more removed lines; see GitHub link above)
+           const oU = UU.name || `mesh${MU}`,
+             qU = UU.getWorldMatrix(),
+             ZU = this._handleBabylonTo3mfMatrixTransformToRef(qU, rk.Zero()),
+             nU = UU.ZY;
+           if (void 0 === nU) continue;
+           const TU = 1 == nU.length;
+           for (let yU = 0; yU < nU.length; yU++) {
+             const qU = nU[yU],
+               kU = this._extractSubMesh(UU, qU);
+             if (kU) {
+               const UU = TU ? `${oU}` : `${oU}_${yU}`,
+                 MU = new Sk(RU.next()).withData(kU).withName(UU).build();
+               DU.withMesh(MU), DU.withBuild(MU.id, ZU), VU.set(qU, MU)
+             }
```

#### 399. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L17069-L17108` → after: `L16129-L16141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R16129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L16129-L16141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L16129-L16141) · [Before (L17069-L17108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L17069-L17108)

```diff
-           return tV
-         }(wV, VV)), YV),
-         JV = new oL(BV, YV),
-         NV = new DL,
-         RV = (VV, XV) => {
-           let [PV, tV, pV] = VV;
-           NV.answered(XV) || EV.show({
-             baf2ToastText: [(0, qV.qe)({
-               translationKey: "buildAFactory2Game:rxSizeNotTaken",
-               params: {
-                 w: PV,
-                 h: tV,
-                 d: pV
-               }
-             }, qV.L.whiteUiText)],
-             baf2ToastMs: 4e3,
- ... (24 more removed lines; see GitHub link above)
+         }
+         if (kU && kU.length) {
+           const UU = this._groupBy(kU, (UU => UU.knU));
+           for (const [oU, yU] of Array.from(UU.entries()))
+             if (yU && yU.length)
+               for (let UU = 0; UU < yU.length; UU++) {
+                 const qU = yU[UU].getWorldMatrix(),
+                   RU = oU.ZY;
+                 for (let UU = 0; UU < RU.length; UU++) {
+                   const oU = RU[UU],
+                     yU = VU.get(oU);
+                   yU && DU.withBuild(yU.id, this._handleBabylonTo3mfMatrixTransformToRef(qU, rk.Zero()))
+                 }
```

#### 400. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L17153` → after: `L16144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R16144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L16144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L16144) · [Before (L17153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L17153)

```diff
-         "quests" === (null === VV || void 0 === VV ? void 0 : VV.kind) && eV(), SV.set(VV), null === VV && FV.release()
+         return DU.build()
```

#### 401. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L17155-L17157` → after: `L16146-L16150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R16146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L16146-L16150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L16146-L16150) · [Before (L17155-L17157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L17155-L17157)

```diff
- 
-       function KX() {
-         (0, pp.n)(), FX(null)
+       async ensureZipLibReadyAsync() {
+         return this._fflateReadyPromise || (this._fflateReadyPromise = (async () => {
+           const UU = globalThis;
+           return UU.fflate || await RU.Tools.LoadScriptAsync(ck.FFLATEUrl), UU.fflate
+         })()), await this._fflateReadyPromise
```

#### 402. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L17159-L17331` → after: `L16152-L16171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R16152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L16152-L16171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L16152-L16171) · [Before (L17159-L17331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L17159-L17331)

```diff
-       let rX = new Set,
-         WX = !1;
-       const dX = {
-         onCreate: VV => {
-           wV = VV, wV.setGroundArrowStyle({
-             width: .6,
-             alpha: .5,
-             endAtSolidFace: !0
-           });
-           for (const XV of nX) {
-             const VV = lX[XV].inputSlots ? ZS(IV) : SS(XV, IV, uV, nV);
-             OX.push((0, Pp.g)(XV, VV))
-           }
-           OX.push((0, pp.U)((0, tV.createElement)(tV.Fragment, null, (0, tV.createElement)(Nb, {
-             controller: kV
-           }), (0, tV.createElement)(Dk, {
- ... (157 more removed lines; see GitHub link above)
+       _extractSubMesh(UU, oU) {
+         const yU = UU.IVU();
+         if (!yU) return;
+         const qU = UU.getVerticesData(fk._PositionKind);
+         if (!qU) return;
+         if (0 == oU.indexStart && oU.indexCount == yU.length) return {
+           positions: qU,
+           indices: yU
+         };
+         const RU = oU.indexStart,
+           DU = new Map,
+           VU = [],
+           kU = new Uint32Array(oU.indexCount);
+         for (let MU = 0; MU < oU.indexCount; MU++) {
+           const UU = yU[RU + MU];
+           let oU = DU.get(UU);
+ ... (4 more added lines; see GitHub link above)
```

#### 403. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L17333-L17583` → after: `L16173-L16177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R16173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L16173-L16177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L16173-L16177) · [Before (L17333-L17583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L17333-L17583)

```diff
-           try {
-             LX.onAfterRender(wV, fV)
-           } catch (jV) {
-             console.error("Error drawing BAF2 jet flames", jV)
-           }
-           WX || (WX = !0, nV.send("baf2ClientReady", null));
-           const IV = wV.getPositionView(fV);
-           kV.onAfterRender(XV, IV, bV), iV.onAfterRender(XV, IV, bV, LV), ZV.run(bV), jX.onAfterRender(wV, IV), ZX.onAfterRender(wV, IV), zV.onAfterRender(wV, IV), QV.onAfterRender(wV, IV), oV.onAfterRender(wV, fV, IV), AV.onAfterRender(wV, fV, IV), mV.onAfterRender(wV, fV), VX.o … [truncated]
-           const gV = wV.getTargetedBlock();
-           gX.onAfterRender(wV, fV, null !== (PV = null === gV || void 0 === gV ? void 0 : gV.zVV) && void 0 !== PV ? PV : 0, null !== (tV = null === gV || void 0 === gV ? void 0 : gV.position) && void 0 !== tV ? tV : null), wX.onAfterRender(wV, XV), WV.onMining(function(VV, XV) {
-             var PV, tV;
-             const pV = VV.getMiningBlock();
-             if (!pV) return null;
-             const fV = (0, KV.f)(VV.getBlockId(pV[0], pV[1], pV[2])),
-               IV = null !== (PV = null === (tV = VV.HtV(XV)) || void 0 === tV ? void 0 : tV.name) && void 0 !== PV ? PV : null,
-               SV = VV.getItemStat(XV, fV.split("|")[0], "harvestLevel");
- ... (235 more removed lines; see GitHub link above)
+           kU[MU] = oU
+         }
+         return {
+           positions: new Float32Array(VU),
+           indices: kU
```

#### 404. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L17585-L17639` → after: `L16179-L16191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R16179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L16179-L16191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L16179-L16191) · [Before (L17585-L17639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L17585-L17639)

```diff
-       };
-       return dX
-     }
-   },
-   41423: (VV, XV, PV) => {
-     PV.d(XV, {
-       c: () => IV,
-       f: () => SV
-     });
-     var tV = PV(411),
-       pV = PV(36454),
-       fV = PV(5095);
- 
-     function IV(VV) {
-       const XV = (0, fV.d)(VV);
-       return (0, tV.fc)(VV, void 0 === XV ? void 0 : (0, pV.displayNameOf)(XV))
- ... (39 more removed lines; see GitHub link above)
+       }
+       _groupBy(UU, oU) {
+         const yU = new Map;
+         for (const qU of UU) {
+           const UU = oU(qU),
+             RU = yU.get(UU);
+           RU ? RU.push(qU) : yU.set(UU, [qU])
+         }
+         return yU
+       }
+       _handleBabylonTo3mfMatrixTransformToRef(UU, oU) {
+         const yU = UU.multiplyToRef(fk._R_BJS_TO_3MF, tU.e.Zero()).m;
+         return oU.values = [yU[0], yU[1], yU[2], yU[4], yU[5], yU[6], yU[8], yU[9], yU[10], yU[12], yU[13], yU[14]], oU
```

#### 405. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L17642-L17713` → after: `L16194-L16197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R16194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L16194-L16197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L16194-L16197) · [Before (L17642-L17713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L17642-L17713)

```diff
-     PV.d(XV, {
-       e: () => tV
-     })
-   },
-   41444: (VV, XV, PV) => {
-     PV.d(XV, {
-       d: () => SV
-     });
-     var tV = PV(41440);
-     const pV = 5,
-       fV = [0, 0, 0],
-       IV = {
-         x: 0,
-         y: 0,
-         distSq: 0
-       };
- ... (56 more removed lines; see GitHub link above)
+     fk.DefaultOptions = {
+       unit: kk.meter,
+       exportInstances: !1
+     }, fk._PositionKind = "position", fk._R_BJS_TO_3MF = tU.e.RotationX(Math.PI / 2).multiply(tU.e.Scaling(1, -1, 1))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/289.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/289.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/289.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/289.js#L4-L6)

```diff
-   55090: (VV, XV, PV) => {
-     PV.r(XV), PV.d(XV, {
-       PostMatchWinners: () => LV
+   39996: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => RU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L8-L71` → after: `L8-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/289.js#L8-L17) · [Before (L8-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/289.js#L8-L71)

```diff
-     var tV = PV(70),
-       pV = PV(1250),
-       fV = PV.n(pV),
-       IV = PV(36497),
-       SV = PV(55094),
-       gV = PV(55097),
-       jV = PV(2337),
-       ZV = PV(39536),
-       cV = PV(39544),
-       bV = PV(1452);
- 
-     function kV(VV) {
-       return IV.h.openMobLineup(VV)
-     }
-     const LV = (0, tV.memo)((function(VV) {
-       var XV, PV;
- ... (48 more removed lines; see GitHub link above)
+     var qU = yU(40003);
+     class RU {
+       static get LastCreatedEngine() {
+         return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
+       }
+       static get LastCreatedScene() {
+         return this._LastCreatedScene
+       }
+     }
+     RU.Instances = [], RU.OnEnginesDisposedObservable = new qU.e, RU._LastCreatedScene = null, RU.UseFallbackTexture = !0, RU.FallbackTexture = ""
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L73` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/289.js#L19) · [Before (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/289.js#L73)

```diff
-   55097: (VV, XV, PV) => {
+   39994: (UU, oU, yU) => {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L75` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/289.js#L21) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/289.js#L75)

```diff
-       b: () => fV
+       d: () => qU
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L77-L95` → after: `L23-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L23-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/289.js#L23-L33) · [Before (L77-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/289.js#L77-L95)

```diff
-     var tV = PV(70),
-       pV = PV(4359);
- 
-     function fV(VV, XV, PV) {
-       const fV = (0, tV.useRef)(null),
-         {
-           width: IV,
-           height: SV
-         } = (0, pV.c)(VV);
-       (0, tV.useEffect)((() => {
-         const PV = XV(VV.current);
-         return fV.current = PV, () => {
-           PV.close(), fV.current = null
-         }
-       }), [VV, XV]), (0, tV.useEffect)((() => {
-         IV <= 0 || SV <= 0 || fV.current.resize(IV, SV)
- ... (3 more removed lines; see GitHub link above)
+     class qU {
+       static SetMatrixPrecision(UU) {
+         if (qU.MatrixTrackPrecisionChange = !1, UU && !qU.MatrixUse64Bits && qU.MatrixTrackedMatrices)
+           for (let oU = 0; oU < qU.MatrixTrackedMatrices.length; ++oU) {
+             const UU = qU.MatrixTrackedMatrices[oU],
+               yU = UU._m;
+             UU._m = new Array(16);
+             for (let oU = 0; oU < 16; ++oU) UU._m[oU] = yU[oU]
+           }
+         qU.MatrixUse64Bits = UU, qU.MatrixCurrentType = qU.MatrixUse64Bits ? Array : Float32Array, qU.MatrixTrackedMatrices = null
+       }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L98` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/289.js#L37) · [Before (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/289.js#L98)

```diff
-   55094: (VV, XV, PV) => {
+   40016: (UU, oU, yU) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L101-L102` → after: `L40-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L40-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/289.js#L40-L44) · [Before (L101-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/289.js#L101-L102)

```diff
-       f: () => cV,
-       g: () => gV
+       i: () => ZU,
+       j: () => MU,
+       n: () => qU,
+       p: () => DU,
+       t: () => VU
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L104-L105` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/289.js#L46) · [Before (L104-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/289.js#L104-L105)

```diff
-     var tV = PV(40026),
-       pV = PV(41637);
+     class qU {}
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L107-L115` → after: `L48-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L48-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/289.js#L48-L49) · [Before (L107-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/289.js#L107-L115)

```diff
-     function fV(VV, XV) {
-       let [PV, tV, pV] = VV;
-       return [0, .5, 1].map((VV => ({
-         timeFraction: VV,
-         rotation: {
-           VI: "catmull-rom-spline",
-           point: [PV, tV, pV + (.5 === VV ? XV : 0)]
-         }
-       })))
+     function RU(UU) {
+       UU.updateFlag = qU._UpdateFlagSeed++
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L119-L148` → after: `L53-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L53-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/289.js#L53-L99) · [Before (L119-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/289.js#L119-L148)

```diff
-       return {
-         Mf: 3200,
-         loop: !0,
-         yf: {
-           Root: {
-             timeline: [0, .5, 1].map((VV => ({
-               timeFraction: VV,
-               position: {
-                 VI: "catmull-rom-spline",
-                 point: [0, .5 === VV ? .18 : 0, 0]
-               }
-             })))
-           },
-           HeadMesh: {
-             timeline: [0, .25, .75, 1].map((VV => ({
-               timeFraction: VV,
- ... (14 more removed lines; see GitHub link above)
+       let qU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+       const RU = UU.LVU(),
+         DU = oU.LVU(),
+         VU = RU[0],
+         kU = RU[1],
+         MU = RU[2],
+         ZU = RU[3],
+         nU = RU[4],
+         TU = RU[5],
+         hU = RU[6],
+         PU = RU[7],
+         pU = RU[8],
+         mU = RU[9],
+         CU = RU[10],
+         wU = RU[11],
+         KU = RU[12],
+ ... (31 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L150-L155` → after: `L101-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L101-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/289.js#L101-L164) · [Before (L150-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/289.js#L150-L155)

```diff
-     const SV = IV([0, 0, 0], [0, 0, 0], .07),
-       gV = (0, pV.e)((0, tV.h)(SV), "mobIdle"),
-       jV = IV([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
-       ZV = IV([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
-       cV = (0, pV.e)((0, tV.h)(jV), "gunReady"),
-       bV = (0, pV.e)((0, tV.h)(ZV), "gunAimed")
+ 
+     function MU(UU, oU) {
+       const yU = ZU(UU, oU.LVU());
+       return yU && RU(oU), yU
+     }
+ 
+     function ZU(UU, oU) {
+       const yU = UU.LVU(),
+         qU = yU[0],
+         RU = yU[1],
+         DU = yU[2],
+         VU = yU[3],
+         kU = yU[4],
+         MU = yU[5],
+         ZU = yU[6],
+         nU = yU[7],
+ ... (48 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L157` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/289.js#L166) · [Before (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/289.js#L157)

```diff
-   41637: (VV, XV, PV) => {
+   39975: (UU, oU, yU) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L160` → after: `L169-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L169-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/289.js#L169-L174) · [Before (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/289.js#L160)

```diff
-       h: () => fV
+       h: () => pU,
+       i: () => eU,
+       l: () => wU,
+       p: () => TU,
+       q: () => hU,
+       u: () => PU
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L162-L165` → after: `L176-L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L176-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/289.js#L176-L487) · [Before (L162-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/289.js#L162-L165)

```diff
-     const tV = new WeakMap;
- 
-     function pV(VV, XV) {
-       return tV.set(VV, XV), VV
+     var qU = yU(39979),
+       RU = yU(39985),
+       DU = yU(39994),
+       VU = yU(39996),
+       kU = yU(40012),
+       MU = yU(40016),
+       ZU = yU(40021);
+     const nU = UU => parseInt(UU.toString().replace(/\W/g, ""));
+     class TU {
+       constructor() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         this.x = UU, this.y = oU
+       }
+       toString() {
+         return `{X: ${this.x} Y: ${this.y}}`
+ ... (296 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L167-L170` → after: `L489-L2916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L489-L2916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/289.js#L489-L2916) · [Before (L167-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/289.js#L167-L170)

```diff
- 
-     function fV(VV) {
-       var XV;
-       return null !== (XV = tV.get(VV)) && void 0 !== XV ? XV : null
+     TU._V8PerformanceHack = new TU(.5, .5), TU._ZeroReadOnly = TU.Zero();
+     class hU {
+       get x() {
+         return this._x
+       }
+       set x(UU) {
+         this._x = UU, this._isDirty = !0
+       }
+       get y() {
+         return this._y
+       }
+       set y(UU) {
+         this._y = UU, this._isDirty = !0
+       }
+       get z() {
+         return this._z
+ ... (2412 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/290.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/290.js` (39 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L4-L53` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/290.js#L4) · [Before (L4-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/290.js#L4-L53)

```diff
-   42707: (VV, XV, PV) => {
-     VV.exports = pV;
-     var tV = PV(420);
- 
-     function pV(VV, XV) {
-       if (!(this instanceof pV)) return new pV(VV, XV);
-       var PV = tV.create();
-       tV.add(PV, VV, XV), this.base = tV.min(tV.create(), VV, PV), this.vec = tV.clone(XV), this.max = tV.max(tV.create(), VV, PV), this.mag = tV.length(this.vec)
-     }
-     var fV = pV.prototype;
-     fV.width = function() {
-       return this.vec[0]
-     }, fV.height = function() {
-       return this.vec[1]
-     }, fV.depth = function() {
-       return this.vec[2]
- ... (34 more removed lines; see GitHub link above)
+   40088: (UU, oU, yU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L56` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/290.js#L8-L9) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/290.js#L56)

```diff
-       h: () => fV
+       g: () => mU,
+       j: () => PU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L58-L59` → after: `L11-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L11-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/290.js#L11-L14) · [Before (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/290.js#L58-L59)

```diff
-     var tV = PV(3181);
-     let pV = null;
+     var qU = yU(39985),
+       RU = yU(39979),
+       DU = yU(40012),
+       VU = yU(40021);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L62` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/290.js#L17) · [Before (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/290.js#L62)

```diff
-       return null !== pV && VV === pV
+       return Math.pow(UU, RU.h)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L65-L66` → after: `L20-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L20-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/290.js#L20-L29) · [Before (L65-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/290.js#L65-L66)

```diff
-     function IV() {
-       this.q_ = !1, this.stopPropagation = !1, this.N_ = !1, this.disabled = !1
+     function MU(UU) {
+       return UU <= .04045 ? .0773993808 * UU : Math.pow(.947867299 * (UU + .055), 2.4)
+     }
+ 
+     function ZU(UU) {
+       return Math.pow(UU, RU.d)
+     }
+ 
+     function nU(UU) {
+       return UU <= .0031308 ? 12.92 * UU : 1.055 * Math.pow(UU, .41666) - .055
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L69-L100` → after: `L32-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L32-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/290.js#L32-L36) · [Before (L69-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/290.js#L69-L100)

```diff
-       constructor(VV, XV) {
-         this.version = "0.7.0";
-         var PV = Object.assign({}, new IV, XV || {});
-         this.element = VV || document, this.q_ = !!PV.q_, this.stopPropagation = !!PV.stopPropagation, this.N_ = !!PV.N_, this.disabled = !!PV.disabled, this.filterEvents = (VV, XV) => !0, this.ignoreEvent = VV => !1, this.down = new tV.EventEmitter, this.up = new tV.EventEmitter … [truncated]
-           dx: 0,
-           dy: 0,
-           ktV: 0,
-           LtV: 0,
-           TtV: 0
-         }, this.pressCount = {}, this.releaseCount = {}, this._keyBindmap = {}, this._keyStates = {}, this._bindPressCount = {}, this._touches = {
-           lastX: 0,
-           lastY: 0,
-           currID: null
-         }, "loading" !== document.readyState ? jV(this) : document.addEventListener("DOMContentLoaded", (VV => {
-           jV(this)
-         }), {
- ... (16 more removed lines; see GitHub link above)
+       constructor() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         this.r = UU, this.g = oU, this.b = yU
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L102-L109` → after: `L38-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L38-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/290.js#L38-L122) · [Before (L102-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/290.js#L102-L109)

```diff
-       getBindings() {
-         var VV = {};
-         for (var XV in this._keyBindmap) {
-           this._keyBindmap[XV].forEach((PV => {
-             VV[PV] = VV[PV] || [], VV[PV].push(XV)
-           }))
-         }
-         return VV
+       toString() {
+         return "{R: " + this.r + " G:" + this.g + " B:" + this.b + "}"
+       }
+       getClassName() {
+         return "Color3"
+       }
+       getHashCode() {
+         let UU = 255 * this.r | 0;
+         return UU = 397 * UU ^ 255 * this.g, UU = 397 * UU ^ 255 * this.b, UU
+       }
+       toArray(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         return UU[oU] = this.r, UU[oU + 1] = this.g, UU[oU + 2] = this.b, this
+       }
+       nT(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+ ... (69 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L112` → after: `L125-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L125-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/290.js#L125-L324) · [Before (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/290.js#L112)

```diff
-         gV(this.M_), gV(this.pressCount), gV(this.releaseCount)
+         throw new ReferenceError("Can not negate a color")
+       }
+       negateInPlace() {
+         throw new ReferenceError("Can not negate a color")
+       }
+       negateToRef(UU) {
+         throw new ReferenceError("Can not negate a color")
+       }
+       scale(UU) {
+         return new TU(this.r * UU, this.g * UU, this.b * UU)
+       }
+       scaleInPlace(UU) {
+         return this.r *= UU, this.g *= UU, this.b *= UU, this
+       }
+       scaleToRef(UU, oU) {
+         return oU.r = this.r * UU, oU.g = this.g * UU, oU.b = this.b * UU, oU
+ ... (184 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L115-L117` → after: `L327-L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L327-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/290.js#L327-L565) · [Before (L115-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/290.js#L115-L117)

```diff
- 
-     function gV(VV) {
-       for (var XV in VV) VV[XV] = 0
+     TU._V8PerformanceHack = new TU(.5, .5, .5), TU._BlackReadOnly = TU.Black();
+     class hU {
+       constructor() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
+           qU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
+         this.r = UU, this.g = oU, this.b = yU, this.a = qU
+       }
+       LVU() {
+         return [this.r, this.g, this.b, this.a]
+       }
+       toArray(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         return UU[oU] = this.r, UU[oU + 1] = this.g, UU[oU + 2] = this.b, UU[oU + 3] = this.a, this
+       }
+ ... (223 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L121-L131` → after: `L603-L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L603-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/290.js#L603-L604) · [Before (L121-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/290.js#L121-L131)

```diff
-       window.addEventListener("keydown", wV.bind(null, VV, !0), !1), window.addEventListener("keyup", wV.bind(null, VV, !1), !1);
-       var XV = {
-         passive: !0
-       };
-       VV.element.addEventListener("touchstart", kV.bind(void 0, VV), {
-         passive: !1
-       }), VV.element.addEventListener("touchend", TV.bind(void 0, VV), XV), VV.element.addEventListener("mousedown", nV.bind(null, VV, !0), XV), window.document.addEventListener("mouseup", nV.bind(null, VV, !1), XV), VV.element.addEventListener("touchmove", eV.bind(null, VV), XV) … [truncated]
-     }
-     var ZV = 0,
-       cV = 0,
-       bV = null;
+       return parseInt(UU.toString().replace(/\W/g, ""))
+     }
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L134` → after: `L607-L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L607-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/290.js#L607-L608) · [Before (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/290.js#L134)

```diff
-       XV.preventDefault(), LV(XV)
+       let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
+       return Math.abs(UU - oU) <= yU
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L137-L146` → after: `L611-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L611-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/290.js#L611-L613) · [Before (L137-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/290.js#L137-L146)

```diff
-     function LV(VV) {
-       let XV = !1;
-       for (let PV = 0; PV < VV.touches.length; ++PV)
-         if (VV.touches[PV].identifier === bV) {
-           XV = !0;
-           break
-         } if (!XV) {
-         const XV = VV.changedTouches[0];
-         ZV = XV.clientX, cV = XV.clientY, bV = XV.identifier
-       }
+     function DU(UU, oU, yU) {
+       let qU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1401298e-51;
+       return UU < oU - qU || UU > yU + qU
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L150` → after: `L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/290.js#L617) · [Before (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/290.js#L150)

```diff
-       for (var PV = XV.changedTouches, tV = 0; tV < PV.length; ++tV) PV[tV].identifier === bV && (bV = null)
+       return UU === oU ? UU : Math.random() * (oU - UU) + UU
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L154-L158` → after: `L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/290.js#L621) · [Before (L154-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/290.js#L154-L158)

```diff
-       if (!VV.ignoreEvent(PV)) try {
-         EV(VV, PV), XV && PV.isTrusted && !PV.repeat && VV._keyStates[PV.code] && OV(VV, PV.code)
-       } finally {
-         FV(PV.code, XV, VV, PV)
-       }
+       return UU + (oU - UU) * yU
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L162-L176` → after: `L625-L626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L625-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/290.js#L625-L626) · [Before (L162-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/290.js#L162-L176)

```diff
-       if (!VV.ignoreEvent(PV)) try {
-         EV(VV, PV)
-       } finally {
-         ! function(VV, XV, PV) {
-           if ("pointerId" in PV)
-             if (XV) {
-               if (null !== VV._touches.currID) return;
-               VV._touches.currID = PV.pointerId
-             } else {
-               if (VV._touches.currID !== PV.pointerId) return;
-               VV._touches.currID = null
-             } var tV = "button" in PV ? PV.button + 1 : 1;
-           FV("Mouse" + tV, XV, VV, PV)
-         }(VV, XV, PV)
-       }
+       let qU = CU(oU - UU, 360);
+       return qU > 180 && (qU -= 360), UU + qU * hU(yU)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L179-L194` → after: `L629-L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L629-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/290.js#L629-L631) · [Before (L179-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/290.js#L179-L194)

```diff
-     function eV(VV, XV) {
-       var PV = XV.movementX || XV.mozMovementX || 0,
-         tV = XV.movementY || XV.mozMovementY || 0;
-       if (XV.touches && 0 === (PV | tV)) {
-         var pV = function(VV) {
-           LV(VV);
-           for (let XV = 0; XV < VV.changedTouches.length; ++XV)
-             if (VV.changedTouches[XV].identifier == bV) {
-               const PV = VV.changedTouches[XV],
-                 tV = [PV.clientX - ZV, PV.clientY - cV];
-               return ZV = PV.clientX, cV = PV.clientY, tV
-             } return console.error(`Did not find touch id ${bV}`), [0, 0]
-         }(XV);
-         PV = pV[0], tV = pV[1]
-       }
-       VV.M_.dx += PV, VV.M_.dy += tV
+     function ZU(UU, oU, yU) {
+       let qU;
+       return qU = UU != oU ? hU((yU - UU) / (oU - UU)) : 0, qU
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L197-L210` → after: `L634-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L634-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/290.js#L634-L637) · [Before (L197-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/290.js#L197-L210)

```diff
-     function sV(VV, XV) {
-       EV(VV, XV);
-       var PV = 1;
-       switch (XV.deltaMode) {
-         case 0:
-           PV = 1;
-           break;
-         case 1:
-           PV = 12;
-           break;
-         case 2:
-           PV = VV.element.clientHeight || window.innerHeight
-       }
-       VV.M_.ktV += (XV.deltaX || 0) * PV, VV.M_.LtV += (XV.deltaY || 0) * PV, VV.M_.TtV += (XV.deltaZ || 0) * PV
+     function nU(UU, oU, yU, qU, RU) {
+       const DU = RU * RU,
+         VU = RU * DU;
+       return UU * (2 * VU - 3 * DU + 1) + yU * (-2 * VU + 3 * DU) + oU * (VU - 2 * DU + RU) + qU * (VU - DU)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L213-L225` → after: `L640-L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L640-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/290.js#L640-L643) · [Before (L213-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/290.js#L213-L225)

```diff
-     function YV(VV, XV) {
-       if (!VV.N_) return XV.preventDefault(), !1
-     }
-     var UV = {
-       AltLeft: "altKey",
-       AltRight: "altKey",
-       ControlLeft: "ctrlKey",
-       ControlRight: "ctrlKey",
-       ShiftLeft: "shiftKey",
-       ShiftRight: "shiftKey",
-       MetaLeft: "metaKey",
-       MetaRight: "metaKey"
-     };
+     function TU(UU, oU, yU, qU, RU) {
+       const DU = RU * RU;
+       return 6 * (DU - RU) * UU + (3 * DU - 4 * RU + 1) * oU + 6 * (-DU + RU) * yU + (3 * DU - 2 * RU) * qU
+     }
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L227-L228` → after: `L645-L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L645-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/290.js#L645-L648) · [Before (L227-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/290.js#L227-L228)

```diff
-     function CV(VV, XV) {
-       return !!VV[UV[XV]] || ("AltRight" === XV || "ControlLeft" === XV) && "function" === typeof VV.getModifierState && !0 === VV.getModifierState("AltGraph")
+     function hU(UU) {
+       let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+         yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+       return Math.min(yU, Math.max(oU, UU))
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L231-L242` → after: `L651-L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L651-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/290.js#L651-L652) · [Before (L231-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/290.js#L231-L242)

```diff
-     function lV(VV, XV) {
-       for (var PV in VV._modifiersHeldThroughBlur = {}, UV) VV._keyStates[PV] && (VV._modifiersHeldThroughBlur[PV] = !0);
-       XV && XV.isTrusted && function() {
-         try {
-           return window.self !== window.top
-         } catch (VV) {
-           return !0
-         }
-       }() && (clearTimeout(VV._blurRelease), VV._blurRelease = setTimeout((function() {
-         if (!document.hasFocus())
-           for (var XV in VV._modifiersHeldThroughBlur = {}, VV._keyStates) VV._keyStates[XV] && !/^Mouse\d/.test(XV) && OV(VV, XV)
-       }), 0))
+     function PU(UU) {
+       return UU -= 2 * Math.PI * Math.floor((UU + Math.PI) / (2 * Math.PI))
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L245-L248` → after: `L655-L657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L655-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/290.js#L655-L657) · [Before (L245-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/290.js#L245-L248)

```diff
-     function EV(VV, XV) {
-       var PV = VV._modifiersHeldThroughBlur;
-       if (PV && XV.isTrusted && document.hasFocus())
-         for (var tV in PV) delete PV[tV], VV._keyStates[tV] && tV !== XV.code && (CV(XV, tV) || OV(VV, tV))
+     function pU(UU) {
+       const oU = UU.toString(16);
+       return UU <= 15 ? ("0" + oU).toUpperCase() : oU.toUpperCase()
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L251-L282` → after: `L660-L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L660-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/290.js#L660-L670) · [Before (L251-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/290.js#L251-L282)

```diff
-     function OV(VV, XV) {
-       const PV = {
-           code: XV,
-           preventDefault: () => {},
-           stopPropagation: () => {}
-         },
-         tV = pV;
-       pV = PV;
-       try {
-         FV(XV, !1, VV, PV)
-       } finally {
-         pV = tV
-       }
-     }
- 
-     function FV(VV, XV, PV, tV) {
- ... (16 more removed lines; see GitHub link above)
+     function mU(UU) {
+       if (Math.log2) return Math.floor(Math.log2(UU));
+       if (UU < 0) return NaN;
+       if (0 === UU) return -1 / 0;
+       let oU = 0;
+       if (UU < 1) {
+         for (; UU < 1;) oU++, UU *= 2;
+         oU = -oU
+       } else if (UU > 1)
+         for (; UU > 1;) oU++, UU = Math.floor(UU / 2);
+       return oU
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L286-L363` → after: `L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/290.js#L674) · [Before (L286-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/290.js#L286-L363)

```diff
-       return VV ? !XV : XV
-     }
-   },
-   42696: (VV, XV, PV) => {
-     PV.d(XV, {
-       b: () => tV
-     });
-     class tV {
-       constructor() {
-         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
-           XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10;
-         this.Qy = !1, this.Gy = !1, this.Mw = 30, this.JA = 0, this.Xx = 100, this.jn = !1, this.fullscreen = !1, this.PU = function(VV) {}, this.Ix = function(VV, XV, PV) {}, this.zc = function() {}, this.AY = function() {}, this.vx = function() {}, this.onFullscreenChanged = fu … [truncated]
-           function(VV) {
-             if ("loading" === document.readyState) {
-               var XV = () => {
-                 document.removeEventListener("readystatechange", XV), VV()
- ... (62 more removed lines; see GitHub link above)
+       return UU - Math.floor(UU / oU) * oU
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L366-L368` → after: `L677-L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L677-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/290.js#L677-L678) · [Before (L366-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/290.js#L366-L368)

```diff
-     function pV() {
-       let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
-       this.nowObject = performance || Date, this.pollTime = VV, this.renderAccum = 0, this.lastTickStarted = 0, this.lastFrameStarted = 0, this.lastRenderStarted = 0, this.avgTickTime = 2, this.frameCB = null, this.intervalCB = null, this.intervalID = -1
+     function wU(UU, oU, yU) {
+       return (UU - oU) / (yU - oU)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L373-L378` → after: `L681-L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L681-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/290.js#L681-L682) · [Before (L373-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/290.js#L373-L378)

```diff
-     function SV(VV) {
-       for (var XV = VV._data, PV = 1e3 / VV.Mw, tV = XV.nowObject.now() + IV, pV = 0; XV.nowObject.now() >= XV.lastTickStarted + PV && XV.nowObject.now() < tV && ++pV <= fV;) VV.PU(PV), XV.lastTickStarted += PV;
-       var SV = 5 * (PV + 5),
-         gV = XV.nowObject.now();
-       if (gV - XV.lastTickStarted > SV)
-         for (; gV >= XV.lastTickStarted + PV;) XV.lastTickStarted += PV
+     function KU(UU, oU, yU) {
+       return UU * (yU - oU) + oU
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L380-L388` → after: `L684-L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L684-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/290.js#L684-L687) · [Before (L380-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/290.js#L380-L388)

```diff
-   },
-   41949: (VV, XV, PV) => {
-     function tV(VV, XV, PV, tV, pV) {
-       var fV = {};
-       return Object.keys(tV).forEach((function(VV) {
-         fV[VV] = tV[VV]
-       })), fV.enumerable = !!fV.enumerable, fV.configurable = !!fV.configurable, ("value" in fV || fV.initializer) && (fV.writable = !0), fV = PV.slice().reverse().reduce((function(PV, tV) {
-         return tV(VV, XV, PV) || PV
-       }), fV), pV && void 0 !== fV.initializer && (fV.value = fV.initializer ? fV.initializer.call(pV) : void 0, fV.initializer = void 0), void 0 === fV.initializer && (Object.defineProperty(VV, XV, fV), fV = null), fV
+ 
+     function FU(UU, oU) {
+       let yU = CU(oU - UU, 360);
+       return yU > 180 && (yU -= 360), yU
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L390-L401` → after: `L689-L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L689-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/290.js#L689-L692) · [Before (L390-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/290.js#L390-L401)

```diff
-     PV.d(XV, {
-       b: () => tV
-     })
-   },
-   41941: (VV, XV, PV) => {
-     function tV(VV, XV, PV, tV) {
-       PV && Object.defineProperty(VV, XV, {
-         enumerable: PV.enumerable,
-         configurable: PV.configurable,
-         writable: PV.writable,
-         value: PV.initializer ? PV.initializer.call(tV) : void 0
-       })
+ 
+     function eU(UU, oU) {
+       const yU = CU(UU, 2 * oU);
+       return oU - Math.abs(yU - oU)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L403-L447` → after: `L694-L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L694-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/290.js#L694-L697) · [Before (L403-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/290.js#L403-L447)

```diff
-     PV.d(XV, {
-       c: () => tV
-     })
-   },
-   41663: (VV, XV, PV) => {
-     PV.d(XV, {
-       d: () => fV
-     });
-     var tV = PV(41666);
-     const pV = (VV, XV, PV) => VV ? VV.getClassName && "Mesh" === VV.getClassName() ? null : !VV.getClassName || "SubMesh" !== VV.getClassName() && "PhysicsBody" !== VV.getClassName() ? VV.clone ? VV.clone() : Array.isArray(VV) ? VV.slice() : PV && "object" === typeof VV ? {
-       ...VV
-     } : null : VV.clone(XV) : null;
-     class fV {
-       static DeepCopy(VV, XV, PV, fV) {
-         let IV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         const SV = function(VV) {
- ... (29 more removed lines; see GitHub link above)
+ 
+     function lU(UU, oU, yU) {
+       let qU = hU(yU);
+       return qU = -2 * qU * qU * qU + 3 * qU * qU, oU * qU + UU * (1 - qU)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L449-L464` → after: `L699-L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L699-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/290.js#L699-L702) · [Before (L449-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/290.js#L449-L464)

```diff
-   },
-   41701: (VV, XV, PV) => {
-     PV.d(XV, {
-       b: () => pV,
-       e: () => fV,
-       h: () => IV,
-       l: () => SV
-     });
-     var tV = PV(40089);
-     class pV {
-       constructor(VV, XV, PV) {
-         this.gradient = VV, this.color1 = XV, this.color2 = PV
-       }
-       getColorToRef(VV) {
-         this.color2 ? tV.e.LerpToRef(this.color1, this.color2, Math.random(), VV) : VV.oB(this.color1)
-       }
+ 
+     function sU(UU, oU, yU) {
+       let qU;
+       return qU = Math.abs(oU - UU) <= yU ? oU : UU + Math.sign(oU - UU) * yU, qU
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L466-L469` → after: `L704-L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L704-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/290.js#L704-L708) · [Before (L466-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/290.js#L466-L469)

```diff
-     class fV {
-       constructor(VV, XV) {
-         this.gradient = VV, this.color = XV
-       }
+ 
+     function rU(UU, oU, yU) {
+       const qU = FU(UU, oU);
+       let RU;
+       return RU = -yU < qU && qU < yU ? oU : sU(UU, oU = UU + qU, yU), RU
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L471-L477` → after: `L710-L712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L710-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/290.js#L710-L712) · [Before (L471-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/290.js#L471-L477)

```diff
-     class IV {
-       constructor(VV, XV, PV) {
-         this.gradient = VV, this.factor1 = XV, this.factor2 = PV
-       }
-       getFactor() {
-         return void 0 === this.factor2 || this.factor2 === this.factor1 ? this.factor1 : this.factor1 + (this.factor2 - this.factor1) * Math.random()
-       }
+ 
+     function aU(UU, oU, yU) {
+       return (UU - oU) / (yU - oU)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L479-L491` → after: `L714-L716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L714-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/290.js#L714-L716) · [Before (L479-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/290.js#L479-L491)

```diff
-     class SV {
-       static GetCurrentGradient(VV, XV, PV) {
-         if (XV[0].gradient > VV) return void PV(XV[0], XV[0], 1);
-         for (let pV = 0; pV < XV.length - 1; pV++) {
-           const tV = XV[pV],
-             fV = XV[pV + 1];
-           if (VV >= tV.gradient && VV <= fV.gradient) {
-             return void PV(tV, fV, (VV - tV.gradient) / (fV.gradient - tV.gradient))
-           }
-         }
-         const tV = XV.length - 1;
-         PV(XV[tV], XV[tV], 1)
-       }
+ 
+     function OU(UU, oU, yU) {
+       return (yU - oU) * UU + oU
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L494-L549` → after: `L750-L758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L750-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/290.js#L750-L758) · [Before (L494-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/290.js#L494-L549)

```diff
-   41666: (VV, XV, PV) => {
-     PV.d(XV, {
-       d: () => tV
-     });
-     class tV {
-       static _CheckLimit(VV, XV) {
-         let PV = tV._LogLimitOutputs[VV];
-         return PV ? PV.current++ : (PV = {
-           limit: XV,
-           current: 1
-         }, tV._LogLimitOutputs[VV] = PV), PV.current <= PV.limit
-       }
-       static _GenerateLimitMessage(VV) {
-         let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-         const PV = tV._LogLimitOutputs[VV];
-         if (!PV || !tV.MessageLimitReached) return;
- ... (40 more removed lines; see GitHub link above)
+   39985: (UU, oU, yU) => {
+     function qU(UU, oU) {
+       const yU = [];
+       for (let qU = 0; qU < UU; ++qU) yU.push(oU());
+       return yU
+     }
+ 
+     function RU(UU, oU) {
+       return qU(UU, oU)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L567` → after: `L761-L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L761-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/290.js#L761-L763) · [Before (L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/290.js#L567)

```diff
-       d: () => IV
+       c: () => qU,
+       g: () => RU,
+       k: () => VU
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L569-L611` → after: `L765-L784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L765-L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/290.js#L765-L784) · [Before (L569-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/290.js#L569-L611)

```diff
-     var tV = PV(39969),
-       pV = PV(40003),
-       fV = PV(41663);
-     class IV {
-       constructor() {
-         this.direction1 = new tV.o(0, 1, 0), this.direction2 = new tV.o(0, 1, 0), this.minEmitBox = new tV.o(-.5, -.5, -.5), this.maxEmitBox = new tV.o(.5, .5, .5)
-       }
-       startDirectionFunction(VV, XV, PV, fV) {
-         const IV = (0, pV.RandomRange)(this.direction1.x, this.direction2.x),
-           SV = (0, pV.RandomRange)(this.direction1.y, this.direction2.y),
-           gV = (0, pV.RandomRange)(this.direction1.z, this.direction2.z);
-         if (fV) return XV.x = IV, XV.y = SV, void(XV.z = gV);
-         tV.o.TransformNormalFromFloatsToRef(IV, SV, gV, VV, XV)
-       }
-       startPositionFunction(VV, XV, PV, fV) {
-         const IV = (0, pV.RandomRange)(this.minEmitBox.x, this.maxEmitBox.x),
- ... (27 more removed lines; see GitHub link above)
+     const DU = ["push", "splice", "pop", "shift", "unshift"];
+ 
+     function VU(UU, oU) {
+       const yU = DU.map((yU => function(UU, oU, yU) {
+         const qU = UU[oU];
+         if ("function" !== typeof qU) return null;
+         const RU = function() {
+           const qU = UU.length,
+             DU = RU.previous.apply(UU, arguments);
+           return yU(oU, qU), DU
+         };
+         return qU.next = RU, RU.previous = qU, UU[oU] = RU, () => {
+           const yU = RU.previous;
+           if (!yU) return;
+           const qU = RU.next;
+           qU ? (yU.next = qU, qU.previous = yU) : (yU.next = void 0, UU[oU] = yU), RU.next = void 0, RU.previous = void 0
+ ... (4 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L615` → after: `L788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/290.js#L788) · [Before (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/290.js#L615)

```diff
-   41660: (VV, XV, PV) => {
+   40021: (UU, oU, yU) => {
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L618` → after: `L791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/290.js#L791) · [Before (L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/290.js#L618)

```diff
-       d: () => IV
+       e: () => RU
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L620-L707` → after: `L793-L796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L793-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/290.js#L793-L796) · [Before (L620-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/290.js#L620-L707)

```diff
-     var tV = PV(39969),
-       pV = PV(40003),
-       fV = PV(41663);
-     class IV {
-       constructor() {
-         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
-           XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
-           PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
-           pV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-         this.radius = VV, this.height = XV, this.radiusRange = PV, this.directionRandomizer = pV, this._tempVector = tV.o.Zero()
-       }
-       startDirectionFunction(VV, XV, PV, fV, IV) {
-         PV.position.subtractToRef(VV.getTranslation(), this._tempVector), this._tempVector.normalize(), tV.o.TransformNormalToRef(this._tempVector, IV, this._tempVector);
-         const SV = (0, pV.RandomRange)(-this.directionRandomizer / 2, this.directionRandomizer / 2);
-         let gV = Math.atan2(this._tempVector.x, this._tempVector.z);
-         gV += (0, pV.RandomRange)(-Math.PI / 2, Math.PI / 2) * this.directionRandomizer, this._tempVector.y = SV, this._tempVector.x = Math.sin(gV), this._tempVector.z = Math.cos(gV), this._tempVector.normalize(), fV ? XV.oB(this._tempVector) : tV.o.TransformNormalFromFloatsToRef … [truncated]
- ... (72 more removed lines; see GitHub link above)
+     const qU = {};
+ 
+     function RU(UU, oU) {
+       qU[UU] = oU
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L709-L932` → after: `L798-L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L798-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/290.js#L798-L800) · [Before (L709-L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/290.js#L709-L932)

```diff
-   },
-   41759: (VV, XV, PV) => {
-     PV.d(XV, {
-       b: () => cV
-     });
-     const tV = .5 * (Math.sqrt(3) - 1),
-       pV = (3 - Math.sqrt(3)) / 6,
-       fV = 1 / 3,
-       IV = 1 / 6,
-       SV = (Math.sqrt(5) - 1) / 4,
-       gV = (5 - Math.sqrt(5)) / 20,
-       jV = new Float32Array([1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1, 0, 1, 0, 1, -1, 0, 1, 1, 0, -1, -1, 0, -1, 0, 1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1]),
-       ZV = new Float32Array([0, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 1, 0, 1, 1, 1, 0, 1, -1, 1, 0, -1, 1, 1, 0, -1, -1, -1, 0, 1, 1, -1, 0, 1, -1, -1, 0, -1, 1, -1, 0, -1, -1, 1, 1, 0, 1, 1, 1, 0, -1, 1, -1, 0,  … [truncated]
-     const cV = class {
-       constructor() {
-         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
- ... (208 more removed lines; see GitHub link above)
+ 
+     function DU(UU) {
+       return qU[UU]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/291.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/291.js` (42 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade)

#### 1. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/291.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/291.js#L4)

```diff
-   55401: (VV, XV, PV) => {
+   39996: (UU, oU, yU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L6-L59` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/291.js#L6) · [Before (L6-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/291.js#L6-L59)

```diff
-       e: () => fV
-     });
-     var tV = PV(43448),
-       pV = PV(55405);
-     class fV {
-       constructor(VV, XV) {
-         let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
-         this.maxDepth = PV, this.wgV = [], this._maxBlockCapacity = XV || 64, this._selectionContent = new tV.c(1024), this._creationFunc = VV
-       }
-       update(VV, XV, PV) {
-         pV.b._CreateBlocks(VV, XV, PV, this._maxBlockCapacity, 0, this.maxDepth, this, this._creationFunc)
-       }
-       YfV(VV) {
-         for (let XV = 0; XV < this.blocks.length; XV++) {
-           this.blocks[XV].addEntry(VV)
-         }
- ... (38 more removed lines; see GitHub link above)
+       c: () => RU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L61-L62` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/291.js#L8) · [Before (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/291.js#L61-L62)

```diff
-     var tV = PV(39969),
-       pV = PV(43639);
+     var qU = yU(40003);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L64-L107` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/291.js#L10-L11) · [Before (L64-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/291.js#L64-L107)

```diff
-       constructor(VV, XV, PV, tV, pV, fV) {
-         this.entries = [], this.ngV = new Array, this._capacity = PV, this._depth = tV, this._maxDepth = pV, this._creationFunc = fV, this._minPoint = VV, this._maxPoint = XV, this.ngV.push(VV.clone()), this.ngV.push(XV.clone()), this.ngV.push(VV.clone()), this.ngV[2].x = XV.x, t … [truncated]
-       }
-       get yc() {
-         return this._capacity
-       }
-       get jgV() {
-         return this._minPoint
-       }
-       get ggV() {
-         return this._maxPoint
-       }
-       addEntry(VV) {
-         if (this.blocks)
-           for (let XV = 0; XV < this.blocks.length; XV++) {
-             this.blocks[XV].addEntry(VV)
- ... (28 more removed lines; see GitHub link above)
+       static get LastCreatedEngine() {
+         return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L109-L144` → after: `L13-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/291.js#L13-L14) · [Before (L109-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/291.js#L109-L144)

```diff
-       intersects(VV, XV, PV, tV) {
-         if (pV.c.IntersectsSphere(this._minPoint, this._maxPoint, VV, XV)) {
-           if (this.blocks) {
-             for (let pV = 0; pV < this.blocks.length; pV++) {
-               this.blocks[pV].intersects(VV, XV, PV, tV)
-             }
-             return
-           }
-           tV ? PV.concat(this.entries) : PV.concatWithNoDuplicate(this.entries)
-         }
-       }
-       intersectsRay(VV, XV) {
-         if (VV.intersectsBoxMinMax(this._minPoint, this._maxPoint)) {
-           if (this.blocks) {
-             for (let PV = 0; PV < this.blocks.length; PV++) {
-               this.blocks[PV].intersectsRay(VV, XV)
- ... (20 more removed lines; see GitHub link above)
+       static get LastCreatedScene() {
+         return this._LastCreatedScene
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L148` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/291.js#L19) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/291.js#L148)

```diff
-   55410: (VV, XV, PV) => {
+   41678: (UU, oU, yU) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L152-L158` → after: `L23-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L23-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/291.js#L23-L26) · [Before (L152-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/291.js#L152-L158)

```diff
-     var tV = PV(43431),
-       pV = PV(39969),
-       fV = PV(43757),
-       IV = PV(55346),
-       SV = PV(43501),
-       gV = PV(39991),
-       jV = PV(55401);
+     var qU = yU(41680);
+     const RU = (UU, oU, yU) => UU ? UU.getClassName && "Mesh" === UU.getClassName() ? null : !UU.getClassName || "SubMesh" !== UU.getClassName() && "PhysicsBody" !== UU.getClassName() ? UU.clone ? UU.clone() : Array.isArray(UU) ? UU.slice() : yU && "object" === typeof UU ? {
+       ...UU
+     } : null : UU.clone(oU) : null;
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L160-L167` → after: `L28-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L28-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/291.js#L28-L56) · [Before (L160-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/291.js#L160-L167)

```diff
-       constructor(VV) {
-         this.name = SV.b.NAME_OCTREE, this.checksIsEnabled = !0, this._tempRay = new IV.u(pV.o.Zero(), new pV.o(1, 1, 1)), (VV = VV || gV.c.LastCreatedScene) && (this.RT = VV, this.RT.getActiveMeshCandidates = () => this.getActiveMeshCandidates(), this.RT.getActiveSubMeshCandidat … [truncated]
-       }
-       register() {
-         this.RT.onMeshRemovedObservable.add((VV => {
-           const XV = this.RT.selectionOctree;
-           if (void 0 !== XV && null !== XV) {
-             const PV = XV.wgV.indexOf(VV); - 1 !== PV && XV.wgV.splice(PV, 1)
+       static DeepCopy(UU, oU, yU, DU) {
+         let VU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+         const kU = function(UU) {
+           const oU = [];
+           do {
+             const yU = Object.getOwnPropertyNames(UU);
+             for (const UU of yU) - 1 === oU.indexOf(UU) && oU.push(UU)
+           } while (UU = Object.getPrototypeOf(UU));
+           return oU
+         }(UU);
+         for (const ZU of kU) {
+           if ("_" === ZU[0] && (!DU || -1 === DU.indexOf(ZU))) continue;
+           if (ZU.endsWith("Observable")) continue;
+           if (yU && -1 !== yU.indexOf(ZU)) continue;
+           const kU = UU[ZU],
+             nU = typeof kU;
+ ... (13 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L224-L640` → after: `L62-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L62-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/291.js#L62-L67) · [Before (L224-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/291.js#L224-L640)

```diff
-   55346: (VV, XV, PV) => {
-     PV.d(XV, {
-       b: () => WV,
-       c: () => TV,
-       g: () => LV,
-       h: () => kV,
-       k: () => KV,
-       n: () => FV,
-       o: () => lV,
-       p: () => OV,
-       q: () => EV,
-       u: () => cV
-     });
-     var tV = PV(39975),
-       pV = PV(39969),
-       fV = PV(39982),
- ... (401 more removed lines; see GitHub link above)
+   40832: (UU, oU, yU) => {
+     function qU() {
+       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (UU => {
+         const oU = 16 * Math.random() | 0;
+         return ("x" === UU ? oU : 3 & oU | 8).toString(16)
+       }))
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L646-L670` → after: `L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/291.js#L70) · [Before (L646-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/291.js#L646-L670)

```diff
-       e: () => fV.u
-     });
-     var tV = PV(43431),
-       pV = PV(43544),
-       fV = PV(55346);
-     let IV = !1;
-     IV || (IV = !0, (0, fV.b)(tV.f, pV.e), tV.f.prototype.createPickingRayToRef = function(VV, XV, PV, tV, pV) {
-       let IV = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-         SV = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
-       return (0, fV.h)(this, VV, XV, PV, tV, pV, IV, SV)
-     }, tV.f.prototype.createPickingRayInCameraSpace = function(VV, XV, PV) {
-       return (0, fV.g)(this, VV, XV, PV)
-     }, tV.f.prototype.createPickingRayInCameraSpaceToRef = function(VV, XV, PV, tV) {
-       return (0, fV.c)(this, VV, XV, PV, tV)
-     }, tV.f.prototype.pickWithBoundingInfo = function(VV, XV, PV, tV, pV) {
-       return (0, fV.o)(this, VV, XV, PV, tV, pV)
- ... (9 more removed lines; see GitHub link above)
+       c: () => qU
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L673` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/291.js#L73) · [Before (L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/291.js#L673)

```diff
-   55355: (VV, XV, PV) => {
+   41680: (UU, oU, yU) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L677-L904` → after: `L77-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L77-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/291.js#L77-L142) · [Before (L677-L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/291.js#L677-L904)

```diff
-     var tV = PV(43335),
-       pV = PV(43343),
-       fV = PV(39969),
-       IV = PV(43582),
-       SV = PV(55363),
-       gV = PV(43549),
-       jV = PV(40011);
-     let ZV = (() => {
-         var VV;
-         let XV, PV, gV, jV, ZV, cV, bV, kV, LV = SV.d,
-           TV = [],
-           wV = [],
-           nV = [],
-           eV = [],
-           sV = [],
-           YV = [],
- ... (212 more removed lines; see GitHub link above)
+     class qU {
+       static _CheckLimit(UU, oU) {
+         let yU = qU._LogLimitOutputs[UU];
+         return yU ? yU.current++ : (yU = {
+           limit: oU,
+           current: 1
+         }, qU._LogLimitOutputs[UU] = yU), yU.current <= yU.limit
+       }
+       static _GenerateLimitMessage(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         const yU = qU._LogLimitOutputs[UU];
+         if (!yU || !qU.MessageLimitReached) return;
+         const RU = this._Levels[oU];
+         yU.current === yU.limit && qU[RU.name](qU.MessageLimitReached.replace(/%LIMIT%/g, "" + yU.limit).replace(/%TYPE%/g, RU.name ?? ""))
+       }
+       static _AddLogEntry(UU) {
+ ... (50 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L906` → after: `L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/291.js#L144) · [Before (L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/291.js#L906)

```diff
-   41701: (VV, XV, PV) => {
+   40003: (UU, oU, yU) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L908-L911` → after: `L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/291.js#L146) · [Before (L908-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/291.js#L908-L911)

```diff
-       b: () => pV,
-       e: () => fV,
-       h: () => IV,
-       l: () => SV
+       e: () => VU
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L913` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/291.js#L148) · [Before (L913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/291.js#L913)

```diff
-     var tV = PV(40089);
+     const qU = "undefined" !== typeof WeakRef;
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L915-L916` → after: `L150-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L150-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/291.js#L150-L154) · [Before (L915-L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/291.js#L915-L916)

```diff
-       constructor(VV, XV, PV) {
-         this.gradient = VV, this.color1 = XV, this.color2 = PV
+       constructor(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           yU = arguments.length > 2 ? arguments[2] : void 0,
+           qU = arguments.length > 3 ? arguments[3] : void 0;
+         this.initialize(UU, oU, yU, qU)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L918-L919` → after: `L156-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L156-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/291.js#L156-L160) · [Before (L918-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/291.js#L918-L919)

```diff
-       getColorToRef(VV) {
-         this.color2 ? tV.e.LerpToRef(this.color1, this.color2, Math.random(), VV) : VV.oB(this.color1)
+       initialize(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           yU = arguments.length > 2 ? arguments[2] : void 0,
+           qU = arguments.length > 3 ? arguments[3] : void 0;
+         return this.mask = UU, this.skipNextObservers = oU, this.target = yU, this.currentTarget = qU, this
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L924-L929` → after: `L165-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L165-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/291.js#L165-L166) · [Before (L924-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/291.js#L924-L929)

```diff
-         this.gradient = VV, this.color = XV
-       }
-     }
-     class IV {
-       constructor(VV, XV, PV) {
-         this.gradient = VV, this.factor1 = XV, this.factor2 = PV
+         let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+         this.callback = UU, this.mask = oU, this.scope = yU, this._willBeUnregistered = !1, this.unregisterOnNextCall = !1, this._remove = null
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L931-L946` → after: `L168-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L168-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/291.js#L168-L170) · [Before (L931-L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/291.js#L931-L946)

```diff
-       getFactor() {
-         return void 0 === this.factor2 || this.factor2 === this.factor1 ? this.factor1 : this.factor1 + (this.factor2 - this.factor1) * Math.random()
-       }
-     }
-     class SV {
-       static GetCurrentGradient(VV, XV, PV) {
-         if (XV[0].gradient > VV) return void PV(XV[0], XV[0], 1);
-         for (let pV = 0; pV < XV.length - 1; pV++) {
-           const tV = XV[pV],
-             fV = XV[pV + 1];
-           if (VV >= tV.gradient && VV <= fV.gradient) {
-             return void PV(tV, fV, (VV - tV.gradient) / (fV.gradient - tV.gradient))
-           }
-         }
-         const tV = XV.length - 1;
-         PV(XV[tV], XV[tV], 1)
+       remove() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         this._remove && this._remove(UU)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L958-L975` → after: `L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/291.js#L174) · [Before (L958-L975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/291.js#L958-L975)

```diff
-       constructor() {
-         this.direction1 = new tV.o(0, 1, 0), this.direction2 = new tV.o(0, 1, 0), this.minEmitBox = new tV.o(-.5, -.5, -.5), this.maxEmitBox = new tV.o(.5, .5, .5)
-       }
-       startDirectionFunction(VV, XV, PV, fV) {
-         const IV = (0, pV.RandomRange)(this.direction1.x, this.direction2.x),
-           SV = (0, pV.RandomRange)(this.direction1.y, this.direction2.y),
-           gV = (0, pV.RandomRange)(this.direction1.z, this.direction2.z);
-         if (fV) return XV.x = IV, XV.y = SV, void(XV.z = gV);
-         tV.o.TransformNormalFromFloatsToRef(IV, SV, gV, VV, XV)
-       }
-       startPositionFunction(VV, XV, PV, fV) {
-         const IV = (0, pV.RandomRange)(this.minEmitBox.x, this.maxEmitBox.x),
-           SV = (0, pV.RandomRange)(this.minEmitBox.y, this.maxEmitBox.y),
-           gV = (0, pV.RandomRange)(this.minEmitBox.z, this.maxEmitBox.z);
-         if (fV) return XV.x = IV, XV.y = SV, void(XV.z = gV);
-         tV.o.TransformCoordinatesFromFloatsToRef(IV, SV, gV, VV, XV)
- ... (2 more removed lines; see GitHub link above)
+       static FromPromise(UU, oU) {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L977-L986` → after: `L176-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L176-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/291.js#L176-L181) · [Before (L977-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/291.js#L977-L986)

```diff
-         return fV.d.DeepCopy(this, VV), VV
-       }
-       applyToShader(VV) {
-         VV.setVector3("direction1", this.direction1), VV.setVector3("direction2", this.direction2), VV.setVector3("minEmitBox", this.minEmitBox), VV.setVector3("maxEmitBox", this.maxEmitBox)
-       }
-       buildUniformLayout(VV) {
-         VV.addUniform("direction1", 3), VV.addUniform("direction2", 3), VV.addUniform("minEmitBox", 3), VV.addUniform("maxEmitBox", 3)
-       }
-       getEffectDefines() {
-         return "#define BOXEMITTER"
+         return UU.then((UU => {
+           yU.notifyObservers(UU)
+         })).catch((UU => {
+           if (!oU) throw UU;
+           oU.notifyObservers(UU)
+         })), yU
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L988-L989` → after: `L183-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L183-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/291.js#L183-L184) · [Before (L988-L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/291.js#L988-L989)

```diff
-       getClassName() {
-         return "BoxParticleEmitter"
+       get observers() {
+         return this._observers
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L991-L993` → after: `L186-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L186-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/291.js#L186-L188) · [Before (L991-L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/291.js#L991-L993)

```diff
-       serialize() {
-         const VV = {};
-         return VV.type = this.getClassName(), VV.direction1 = this.direction1.lfV(), VV.direction2 = this.direction2.lfV(), VV.minEmitBox = this.minEmitBox.lfV(), VV.maxEmitBox = this.maxEmitBox.lfV(), VV
+       constructor(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         this.notifyIfTriggered = oU, this._observers = new Array, this._numObserversMarkedAsDeleted = 0, this._hasNotified = !1, this._eventState = new RU(0), UU && (this._onObserverAdded = UU)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L995-L996` → after: `L190-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L190-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/291.js#L190-L203) · [Before (L995-L996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/291.js#L995-L996)

```diff
-       parse(VV) {
-         tV.o.FromArrayToRef(VV.direction1, 0, this.direction1), tV.o.FromArrayToRef(VV.direction2, 0, this.direction2), tV.o.FromArrayToRef(VV.minEmitBox, 0, this.minEmitBox), tV.o.FromArrayToRef(VV.maxEmitBox, 0, this.maxEmitBox)
+       add(UU) {
+         let oU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+           yU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+         if (!UU) return null;
+         const RU = new DU(UU, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null);
+         RU.unregisterOnNextCall = yU, oU ? this._observers.unshift(RU) : this._observers.push(RU), this._onObserverAdded && this._onObserverAdded(RU), this._hasNotified && this.notifyIfTriggered && this.notifyObserver(RU, this._lastNotifiedValue);
+         const VU = qU ? new WeakRef(this) : {
+           deref: () => this
+         };
+         return RU._remove = function() {
+           let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+           const oU = VU.deref();
+           oU && (UU ? oU.remove(RU) : oU._remove(RU))
+         }, RU
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L998-L1014` → after: `L205-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L205-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/291.js#L205-L206) · [Before (L998-L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/291.js#L998-L1014)

```diff
-     }
-   },
-   41660: (VV, XV, PV) => {
-     PV.d(XV, {
-       b: () => SV,
-       d: () => IV
-     });
-     var tV = PV(39969),
-       pV = PV(40003),
-       fV = PV(41663);
-     class IV {
-       constructor() {
-         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
-           XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
-           PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
-           pV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
- ... (1 more removed lines; see GitHub link above)
+       addOnce(UU) {
+         return this.add(UU, void 0, void 0, void 0, !0)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L1016-L1020` → after: `L208-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L208-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/291.js#L208-L211) · [Before (L1016-L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/291.js#L1016-L1020)

```diff
-       startDirectionFunction(VV, XV, PV, fV, IV) {
-         PV.position.subtractToRef(VV.getTranslation(), this._tempVector), this._tempVector.normalize(), tV.o.TransformNormalToRef(this._tempVector, IV, this._tempVector);
-         const SV = (0, pV.RandomRange)(-this.directionRandomizer / 2, this.directionRandomizer / 2);
-         let gV = Math.atan2(this._tempVector.x, this._tempVector.z);
-         gV += (0, pV.RandomRange)(-Math.PI / 2, Math.PI / 2) * this.directionRandomizer, this._tempVector.y = SV, this._tempVector.x = Math.sin(gV), this._tempVector.z = Math.cos(gV), this._tempVector.normalize(), fV ? XV.oB(this._tempVector) : tV.o.TransformNormalFromFloatsToRef … [truncated]
+       remove(UU) {
+         if (!UU) return !1;
+         UU._remove = null;
+         return -1 !== this._observers.indexOf(UU) && (this._deferUnregister(UU), !0)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L1022-L1029` → after: `L213-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L213-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/291.js#L213-L218) · [Before (L1022-L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/291.js#L1022-L1029)

```diff
-       startPositionFunction(VV, XV, PV, fV) {
-         const IV = (0, pV.RandomRange)(-this.height / 2, this.height / 2),
-           SV = (0, pV.RandomRange)(0, 2 * Math.PI),
-           gV = (0, pV.RandomRange)((1 - this.radiusRange) * (1 - this.radiusRange), 1),
-           jV = Math.sqrt(gV) * this.radius,
-           ZV = jV * Math.cos(SV),
-           cV = jV * Math.sin(SV);
-         fV ? XV.IPV(ZV, IV, cV) : tV.o.TransformCoordinatesFromFloatsToRef(ZV, IV, cV, VV, XV)
+       removeCallback(UU, oU) {
+         for (let yU = 0; yU < this._observers.length; yU++) {
+           const qU = this._observers[yU];
+           if (!qU._willBeUnregistered && (qU.callback === UU && (!oU || oU === qU.scope))) return this._deferUnregister(qU), !0
+         }
+         return !1
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L1031-L1033` → after: `L220-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L220-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/291.js#L220-L223) · [Before (L1031-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/291.js#L1031-L1033)

```diff
-       clone() {
-         const VV = new IV(this.radius, this.directionRandomizer);
-         return fV.d.DeepCopy(this, VV), VV
+       _deferUnregister(UU) {
+         UU._willBeUnregistered || (this._numObserversMarkedAsDeleted++, UU.unregisterOnNextCall = !1, UU._willBeUnregistered = !0, setTimeout((() => {
+           this._remove(UU)
+         }), 0))
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L1035-L1036` → after: `L225-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L225-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/291.js#L225-L229) · [Before (L1035-L1036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/291.js#L1035-L1036)

```diff
-       applyToShader(VV) {
-         VV.setFloat("radius", this.radius), VV.setFloat("height", this.height), VV.setFloat("radiusRange", this.radiusRange), VV.setFloat("directionRandomizer", this.directionRandomizer)
+       _remove(UU) {
+         let oU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         if (!UU) return !1;
+         const yU = this._observers.indexOf(UU);
+         return -1 !== yU && (oU && this._numObserversMarkedAsDeleted--, this._observers.splice(yU, 1), !0)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L1038-L1039` → after: `L231-L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L231-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/291.js#L231-L232) · [Before (L1038-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/291.js#L1038-L1039)

```diff
-       buildUniformLayout(VV) {
-         VV.addUniform("radius", 1), VV.addUniform("height", 1), VV.addUniform("radiusRange", 1), VV.addUniform("directionRandomizer", 1)
+       makeObserverTopPriority(UU) {
+         this._remove(UU, !1), this._observers.unshift(UU)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L1041-L1042` → after: `L234-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L234-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/291.js#L234-L235) · [Before (L1041-L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/291.js#L1041-L1042)

```diff
-       getEffectDefines() {
-         return "#define CYLINDEREMITTER"
+       makeObserverBottomPriority(UU) {
+         this._remove(UU, !1), this._observers.push(UU)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L1044-L1045` → after: `L237-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L237-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/291.js#L237-L247) · [Before (L1044-L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/291.js#L1044-L1045)

```diff
-       getClassName() {
-         return "CylinderParticleEmitter"
+       notifyObservers(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
+           yU = arguments.length > 2 ? arguments[2] : void 0,
+           qU = arguments.length > 3 ? arguments[3] : void 0,
+           RU = arguments.length > 4 ? arguments[4] : void 0;
+         if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = UU), !this._observers.length) return !0;
+         const DU = this._eventState;
+         DU.mask = oU, DU.target = yU, DU.currentTarget = qU, DU.skipNextObservers = !1, DU.lastReturnValue = UU, DU.userInfo = RU;
+         for (const VU of this._observers)
+           if (!VU._willBeUnregistered && (VU.mask & oU && (VU.unregisterOnNextCall && this._deferUnregister(VU), VU.scope ? DU.lastReturnValue = VU.callback.apply(VU.scope, [UU, DU]) : DU.lastReturnValue = VU.callback(UU, DU)), DU.skipNextObservers)) return !1;
+         return !0
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L1047-L1049` → after: `L249-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L249-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/291.js#L249-L253) · [Before (L1047-L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/291.js#L1047-L1049)

```diff
-       serialize() {
-         const VV = {};
-         return VV.type = this.getClassName(), VV.radius = this.radius, VV.height = this.height, VV.radiusRange = this.radiusRange, VV.directionRandomizer = this.directionRandomizer, VV
+       notifyObserver(UU, oU) {
+         let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
+         if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = oU), UU._willBeUnregistered) return;
+         const qU = this._eventState;
+         qU.mask = yU, qU.skipNextObservers = !1, UU.unregisterOnNextCall && this._deferUnregister(UU), UU.callback(oU, qU)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L1051-L1052` → after: `L255-L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L255-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/291.js#L255-L256) · [Before (L1051-L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/291.js#L1051-L1052)

```diff
-       parse(VV) {
-         this.radius = VV.radius, this.height = VV.height, this.radiusRange = VV.radiusRange, this.directionRandomizer = VV.directionRandomizer
+       hasObservers() {
+         return this._observers.length - this._numObserversMarkedAsDeleted > 0
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L1054-L1062` → after: `L258-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L258-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/291.js#L258-L263) · [Before (L1054-L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/291.js#L1054-L1062)

```diff
-     }
-     class SV extends IV {
-       constructor() {
-         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
-           XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
-           PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
-           pV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new tV.o(0, 1, 0),
-           fV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new tV.o(0, 1, 0);
-         super(VV, XV, PV), this.direction1 = pV, this.direction2 = fV
+       clear() {
+         for (; this._observers.length;) {
+           const UU = this._observers.pop();
+           UU && (UU._remove = null)
+         }
+         this._onObserverAdded = null, this._numObserversMarkedAsDeleted = 0, this.cleanLastNotifiedState()
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L1064-L1068` → after: `L265-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L265-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/291.js#L265-L266) · [Before (L1064-L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/291.js#L1064-L1068)

```diff
-       startDirectionFunction(VV, XV, PV, fV) {
-         const IV = (0, pV.RandomRange)(this.direction1.x, this.direction2.x),
-           SV = (0, pV.RandomRange)(this.direction1.y, this.direction2.y),
-           gV = (0, pV.RandomRange)(this.direction1.z, this.direction2.z);
-         fV ? XV.IPV(IV, SV, gV) : tV.o.TransformNormalFromFloatsToRef(IV, SV, gV, VV, XV)
+       cleanLastNotifiedState() {
+         this._hasNotified = !1, this._lastNotifiedValue = void 0
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L1071-L1088` → after: `L269-L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L269-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/291.js#L269-L270) · [Before (L1071-L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/291.js#L1071-L1088)

```diff
-         const VV = new SV(this.radius, this.height, this.radiusRange, this.direction1, this.direction2);
-         return fV.d.DeepCopy(this, VV), VV
-       }
-       applyToShader(VV) {
-         VV.setFloat("radius", this.radius), VV.setFloat("height", this.height), VV.setFloat("radiusRange", this.radiusRange), VV.setVector3("direction1", this.direction1), VV.setVector3("direction2", this.direction2)
-       }
-       buildUniformLayout(VV) {
-         VV.addUniform("radius", 1), VV.addUniform("height", 1), VV.addUniform("radiusRange", 1), VV.addUniform("direction1", 3), VV.addUniform("direction2", 3)
-       }
-       getEffectDefines() {
-         return "#define CYLINDEREMITTER\n#define DIRECTEDCYLINDEREMITTER"
-       }
-       getClassName() {
-         return "CylinderDirectedParticleEmitter"
-       }
-       serialize() {
- ... (2 more removed lines; see GitHub link above)
+         const UU = new VU;
+         return UU._observers = this._observers.slice(0), UU
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L1090-L1091` → after: `L272-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L272-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/291.js#L272-L276) · [Before (L1090-L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/291.js#L1090-L1091)

```diff
-       parse(VV) {
-         super.parse(VV), tV.o.FromArrayToRef(VV.direction1, 0, this.direction1), tV.o.FromArrayToRef(VV.direction2, 0, this.direction2)
+       hasSpecificMask() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : -1;
+         for (const oU of this._observers)
+           if (oU.mask & UU || oU.mask === UU) return !0;
+         return !1
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L1095` → after: `L280-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L280-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/291.js#L280-L290) · [Before (L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/291.js#L1095)

```diff
-   55367: (VV, XV, PV) => {
+   66761: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       AsyncLoop: () => qU.e,
+       RegisterTools: () => qU.i,
+       Tools: () => qU.m,
+       className: () => qU.p
+     });
+     var qU = yU(43483);
+     (0, qU.i)()
+   },
+   40021: (UU, oU, yU) => {
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L1097` → after: `L292-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L292-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/291.js#L292-L293) · [Before (L1097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/291.js#L1097)

```diff
-       b: () => NX
+       b: () => DU,
+       e: () => RU
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L1099-L4256` → after: `L295-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L295-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/291.js#L295-L298) · [Before (L1099-L4256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/291.js#L1099-L4256)

```diff
-     var tV = PV(41701),
-       pV = PV(39997),
-       fV = PV(39969),
-       IV = PV(43483),
-       SV = PV(55369),
-       gV = PV(39991),
-       jV = PV(43605),
-       ZV = PV(40089),
-       cV = PV(41703),
-       bV = PV(41663),
-       kV = PV(40003);
-     class LV {
-       constructor() {
-         this.direction1 = new fV.o(0, 1, 0), this.direction2 = new fV.o(0, 1, 0)
-       }
-       startDirectionFunction(VV, XV, PV, tV) {
- ... (3142 more removed lines; see GitHub link above)
+     const qU = {};
+ 
+     function RU(UU, oU) {
+       qU[UU] = oU
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L4260-L4267` → after: `L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/291.js#L302) · [Before (L4260-L4267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/291.js#L4260-L4267)

```diff
-       switch (VV) {
-         case jV.c.TEXTURETYPE_HALF_FLOAT:
-           return 65504;
-         case jV.c.TEXTURETYPE_FLOAT:
-           return 3e38;
-         default:
-           return 1
-       }
+       return qU[UU]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/292.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/292.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93)

#### 1. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L4` → after: `L4-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L4-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/292.js#L4-L72) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/292.js#L4)

```diff
-   44194: (VV, XV, PV) => {
+   40052: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => kU,
+       h: () => VU,
+       k: () => RU
+     });
+     const qU = 1024,
+       RU = 16,
+       DU = 36e4;
+     class VU {
+       constructor(UU) {
+         this.boneCount = UU, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * UU), this.position = new Float64Array(3 * UU), this.scale = new Float64Array(3 * UU).fill(1), this.touched = new Uint8Arra … [truncated]
+       }
+       clampToLimits() {
+         for (let UU = 0; UU < this.boneCount; UU++)
+           if (0 !== this.touched[UU])
+ ... (53 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L7-L8` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/292.js#L75) · [Before (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/292.js#L7-L8)

```diff
-       i: () => ZV,
-       m: () => jV
+       h: () => kU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L10-L14` → after: `L77-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L77-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/292.js#L77-L90) · [Before (L10-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/292.js#L10-L14)

```diff
-     var tV, pV = PV(40003),
-       fV = PV(39969);
-     ! function(VV) {
-       VV[VV.CW = 0] = "CW", VV[VV.CCW = 1] = "CCW"
-     }(tV || (tV = {}));
+     var qU = yU(40036),
+       RU = yU(411),
+       DU = yU(2298),
+       VU = yU(40052);
+ 
+     function kU(UU) {
+       if ("fU" in UU) return OU.createAnimationScript(UU);
+       return new nU(UU).createAnimationScript()
+     }
+ 
+     function MU(UU, oU, yU, RU) {
+       const DU = UU.fU <= 0 ? 1 : oU + yU * Math.max(0, RU) / UU.fU;
+       return UU.Uo === qU.l.LoopOnLastFrame ? DU % 1 : UU.Uo === qU.l.NoLoop && DU >= 1 ? null : Math.min(1, DU)
+     }
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L16-L28` → after: `L92-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L92-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/292.js#L92-L180) · [Before (L16-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/292.js#L16-L28)

```diff
-       static Interpolate(VV, XV, PV, tV, pV) {
-         if (0 === VV) return 0;
-         const fV = 1 - 3 * tV + 3 * XV,
-           IV = 3 * tV - 6 * XV,
-           SV = 3 * XV;
-         let gV = VV;
-         for (let jV = 0; jV < 5; jV++) {
-           const XV = gV * gV;
-           gV -= (fV * (XV * gV) + IV * XV + SV * gV - VV) * (1 / (3 * fV * XV + 2 * IV * gV + SV)), gV = Math.min(1, Math.max(0, gV))
-         }
-         return 3 * Math.pow(1 - gV, 2) * gV * PV + 3 * (1 - gV) * Math.pow(gV, 2) * pV + Math.pow(gV, 3)
-       }
-     }
+       createAnimationScript(UU) {
+         const {
+           fU: oU,
+           loop: yU,
+           oo: qU
+         } = UU;
+         return {
+           fU: Math.round(oU),
+           Uo: this.createLoopMode(null !== yU && void 0 !== yU && yU),
+           oo: this.createNodeSkeletonAnimationScript(null !== qU && void 0 !== qU ? qU : null)
+         }
+       }
+       createLoopMode(UU) {
+         switch (UU) {
+           case !1:
+             return qU.l.NoLoop;
+ ... (73 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L31-L146` → after: `L183-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L183-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/292.js#L183-L250) · [Before (L31-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/292.js#L31-L146)

```diff
-         this._radians = VV, this._radians < 0 && (this._radians += 2 * Math.PI)
-       }
-       degrees() {
-         return 180 * this._radians / Math.PI
-       }
-       radians() {
-         return this._radians
-       }
-       static BetweenTwoPoints(VV, XV) {
-         const PV = XV.subtract(VV),
-           tV = Math.atan2(PV.y, PV.x);
-         return new SV(tV)
-       }
-       static BetweenTwoVectors(VV, XV) {
-         let PV = VV.lengthSquared() * XV.lengthSquared();
-         if (0 === PV) return new SV(Math.PI / 2);
- ... (100 more removed lines; see GitHub link above)
+         this.animationSchema = UU
+       }
+       createAnimationScript() {
+         const {
+           animation_length: UU,
+           loop: oU,
+           bones: yU
+         } = this.animationSchema;
+         return {
+           fU: Math.round(1e3 * UU),
+           Uo: this.createLoopMode(null !== oU && void 0 !== oU && oU),
+           oo: this.createNodeSkeletonAnimationScript(null !== yU && void 0 !== yU ? yU : null)
+         }
+       }
+       createLoopMode(UU) {
+         switch (UU) {
+ ... (52 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L151-L224` → after: `L267-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L267-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/292.js#L267-L271) · [Before (L151-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/292.js#L151-L224)

```diff
-       close() {
-         return this.closed = !0, this
-       }
-       length() {
-         let VV = this._length;
-         if (this.closed) {
-           const XV = this._points[this._points.length - 1];
-           VV += this._points[0].subtract(XV).length()
-         }
-         return VV
-       }
-       area() {
-         const VV = this._points.length;
-         let XV = 0;
-         for (let PV = VV - 1, tV = 0; tV < VV; PV = tV++) XV += this._points[PV].x * this._points[tV].y - this._points[tV].x * this._points[PV].y;
-         return .5 * XV
- ... (58 more removed lines; see GitHub link above)
+       createAnimationFrameWithoutPrecomputes(UU, oU, yU) {
+         let qU, RU, DU = null;
+         if ("object" === typeof oU && "post" in oU) {
+           var VU;
+           DU = null !== (VU = oU.lerp_mode) && void 0 !== VU ? VU : null, RU = yU(oU.post), qU = void 0 !== oU.pre ? yU(oU.pre) : RU
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L226-L294` → after: `L273-L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L273-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/292.js#L273-L370) · [Before (L226-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/292.js#L226-L294)

```diff
-           const PV = [];
-           PV.push(VV[0].clone()), PV.push(...VV), PV.push(VV[VV.length - 1].clone());
-           let SV = 0;
-           for (; SV < PV.length - 3; SV++) {
-             IV = 0;
-             for (let VV = 0; VV < XV; VV++) tV.push(fV.o.CatmullRom(PV[SV], PV[SV + 1], PV[SV + 2], PV[SV + 3], IV)), IV += pV
-           }
-           SV--, tV.push(fV.o.CatmullRom(PV[SV], PV[SV + 1], PV[SV + 2], PV[SV + 3], IV))
-         }
-         return new ZV(tV)
-       }
-       static ArcThru3Points(VV, XV, PV) {
-         let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 32,
-           pV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-           IV = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
-         const SV = [],
- ... (53 more removed lines; see GitHub link above)
+           const UU = yU(oU);
+           RU = UU, qU = UU
+         }
+         return {
+           timeFraction: UU,
+           Ro: this.createLerpMode(DU),
+           pre: qU,
+           post: RU
+         }
+       }
+       createLerpMode(UU) {
+         return null === UU ? qU.h.Linear : nU.LERP_MODE_SCHEMA_MAPPING[UU]
+       }
+     }
+ 
+     function TU(UU) {
+ ... (82 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L296` → after: `L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/292.js#L372) · [Before (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/292.js#L296)

```diff
-   41663: (VV, XV, PV) => {
+   40036: (UU, oU, yU) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L298` → after: `L374-L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L374-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/292.js#L374-L377) · [Before (L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/292.js#L298)

```diff
-       d: () => fV
+       c: () => VU,
+       f: () => DU,
+       h: () => qU,
+       l: () => RU
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L300-L408` → after: `L379-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L379-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/292.js#L379-L390) · [Before (L300-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/292.js#L300-L408)

```diff
-     var tV = PV(41666);
-     const pV = (VV, XV, PV) => VV ? VV.getClassName && "Mesh" === VV.getClassName() ? null : !VV.getClassName || "SubMesh" !== VV.getClassName() && "PhysicsBody" !== VV.getClassName() ? VV.clone ? VV.clone() : Array.isArray(VV) ? VV.slice() : PV && "object" === typeof VV ? {
-       ...VV
-     } : null : VV.clone(XV) : null;
-     class fV {
-       static DeepCopy(VV, XV, PV, fV) {
-         let IV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         const SV = function(VV) {
-           const XV = [];
-           do {
-             const PV = Object.getOwnPropertyNames(VV);
-             for (const VV of PV) - 1 === XV.indexOf(VV) && XV.push(VV)
-           } while (VV = Object.getPrototypeOf(VV));
-           return XV
-         }(VV);
-         for (const jV of SV) {
- ... (93 more removed lines; see GitHub link above)
+     let qU = function(UU) {
+         return UU[UU.Linear = 0] = "Linear", UU[UU.CatmullRomSpline = 1] = "CatmullRomSpline", UU
+       }({}),
+       RU = function(UU) {
+         return UU[UU.NoLoop = 0] = "NoLoop", UU[UU.LoopOnLastFrame = 1] = "LoopOnLastFrame", UU[UU.HoldOnLastFrame = 2] = "HoldOnLastFrame", UU
+       }({}),
+       DU = function(UU) {
+         return UU[UU.Movement = 0] = "Movement", UU[UU.Action = 1] = "Action", UU[UU.Emote = 2] = "Emote", UU[UU.Custom = 3] = "Custom", UU
+       }({}),
+       VU = function(UU) {
+         return UU[UU.Start = 0] = "Start", UU[UU.Stop = 1] = "Stop", UU
+       }({})
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/293.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/293.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22)

#### 1. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L4-L61` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/293.js#L4) · [Before (L4-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/293.js#L4-L61)

```diff
-   41774: (VV, XV, PV) => {
-     var tV = {
-       "./cape_cow_cream.png": 29952,
-       "./cape_cow_normal.png": 29961,
-       "./cape_creator_level1.png": 29966,
-       "./cape_creator_level2.png": 29969,
-       "./cape_creator_level3.png": 29973,
-       "./cape_none.png": 29977,
-       "./cape_pig.png": 29982,
-       "./cape_sheep.png": 29985,
-       "./cape_super.png": 29987,
-       "./cape_super_inverted.png": 29992,
-       "./cape_youtuber.png": 29999
-     };
- 
-     function pV(VV) {
- ... (42 more removed lines; see GitHub link above)
+   40080: (UU, oU, yU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L63-L495` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/293.js#L6-L7) · [Before (L63-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/293.js#L63-L495)

```diff
-       c: () => pV
-     })
-   },
-   42118: (VV, XV, PV) => {
-     PV.d(XV, {
-       b: () => pV,
-       d: () => tV
-     });
-     const tV = 130,
-       pV = {
-         hat: {
-           hat_0_0: 141,
-           hat_0_1: 141,
-           hat_0_2: 141,
-           hat_0_3: 141,
-           hat_0_4: 141,
- ... (417 more removed lines; see GitHub link above)
+       Color3: () => qU.d,
+       c: () => qU.e
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L497-L1258` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/293.js#L9-L10) · [Before (L497-L1258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/293.js#L497-L1258)

```diff
-     const tV = 2.2;
- 
-     function pV(VV) {
-       let XV = 0;
-       return VV > 5 && (XV = .12 * Math.min(VV - 5, 15), VV > 20 && (XV += .01 * (VV - 20))), 1.4 + XV
-     }
-   },
-   41820: (VV, XV, PV) => {
-     PV.d(XV, {
-       d: () => IV,
-       f: () => SV,
-       g: () => fV,
-       k: () => kV,
-       n: () => gV,
-       q: () => ZV,
-       u: () => jV,
- ... (746 more removed lines; see GitHub link above)
+     var qU = yU(40088);
+     (0, qU.g)()
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/294.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/294.js` (47 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79)

#### 1. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/294.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/294.js#L4)

```diff
-   42666: (VV, XV, PV) => {
+   66781: (UU, oU, yU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/294.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/294.js#L6)

```diff
-       default: () => BP
+       DEVTOOLS_SHADERS: () => DU,
+       registerDevtoolsShader: () => VU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L8-L23` → after: `L9-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L9-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/294.js#L9-L30) · [Before (L8-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/294.js#L8-L23)

```diff
-     var tV = PV(219);
-     const pV = ["gingerbreadLane", "toyRow", "iceRink", "carousel", "greatTree", "cocoaCorner", "lanternWalk", "marketGate", "santasGrotto"];
-     var fV = PV(70),
-       IV = PV(3750),
-       SV = PV(1250),
-       gV = PV.n(SV),
-       jV = PV(24),
-       ZV = PV(1669),
-       cV = PV(42),
-       bV = PV(1338),
-       kV = PV(39400),
-       LV = PV(1728),
-       TV = PV(32);
-     var wV = PV(41474),
-       nV = PV(41471);
-     const eV = 2 * Math.PI * 17;
+     var qU = yU(43243),
+       RU = yU(40100);
+     const DU = {
+       devtoolsNormal: function(UU) {
+         return {
+           vertex: `\n\t\t\t${(0,RU.f)(UU,"position","vec3")}\n\t\t\t${(0,RU.f)(UU,"normal","vec3")}\n\t\t\t${(0,RU.Gb)(UU,"worldViewProjection","mat4")}\n\t\t\t${(0,RU.Gb)(UU,"world","mat4")}\n\t\t\t${(0,RU.Kb)(UU,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,RU.Mb)(UU,`\n\t\t\t\t${ … [truncated]
+           fragment: `\n\t\t\t${(0,RU.Kb)(UU,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,RU.R)(UU,`\n\t\t\t\t\n\t\t\t\t${(0,RU.F)(UU,"vec3","normalColor",`abs(${(0,RU.V)(UU,"vNormal")})`)}\n\t\t\t\t${(0,RU.N)(UU)} = ${(0,RU.p)(UU,"vec4","normalColor","1.0")};\n\t\t\t`)}\n\t\t`
+         }
+       },
+       devtoolsWhite: function(UU) {
+         return {
+           vertex: `\n\t\t\t${(0,RU.f)(UU,"position","vec3")}\n\t\t\t${(0,RU.Gb)(UU,"worldViewProjection","mat4")}\n\n\t\t\t${(0,RU.Mb)(UU,`\n\t\t\t\t${(0,RU.m)(UU)} = ${(0,RU.Hb)(UU,"worldViewProjection")} * ${(0,RU.p)(UU,"vec4",(0,RU.Ob)(UU,"position"),"1.0")};\n\t\t\t`)}\n\t\t` … [truncated]
+           fragment: `\n\t\t\t${(0,RU.R)(UU,`\n\t\t\t\t${(0,RU.N)(UU)} = ${(0,RU.p)(UU,"vec4","1.0","1.0","1.0","1.0")};\n\t\t\t`)}\n\t\t`
+         }
+       },
+       devtoolsDepth: function(UU) {
+ ... (6 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L25` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/294.js#L32) · [Before (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/294.js#L25)

```diff
-     function sV(VV, XV, PV) {
+     function VU(UU, oU) {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L27-L36` → after: `L34-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L34-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/294.js#L34-L86) · [Before (L27-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/294.js#L27-L36)

```diff
-         santaMarketMinX: tV,
-         santaMarketMinZ: pV,
-         santaMarketSize: fV
-       } = VV;
-       return (0, nV.e)(XV, PV, {
-         mapMinX: tV,
-         mapMaxX: tV + fV,
-         mapMinZ: pV,
-         mapMaxZ: pV + fV
-       })
+         vertex: yU,
+         fragment: RU
+       } = DU[UU](oU), VU = qU.c.GetShadersStore(oU);
+       VU[`${UU}VertexShader`] = yU, VU[`${UU}FragmentShader`] = RU
+     }
+   },
+   40100: (UU, oU, yU) => {
+     yU.d(oU, {
+       C: () => PU,
+       Cb: () => ZU,
+       E: () => TU,
+       F: () => nU,
+       Gb: () => wU,
+       Hb: () => QU,
+       I: () => aU,
+       J: () => HU,
+ ... (37 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L40-L44` → after: `L90-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L90-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/294.js#L90-L107) · [Before (L40-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/294.js#L40-L44)

```diff
-       return function(VV, XV, PV, tV, pV) {
-         const fV = PV / 3,
-           IV = VV => Math.min(2, Math.max(0, Math.floor(VV / fV)));
-         return 3 * IV(pV - XV) + 2 - IV(tV - VV)
-       }(VV.santaMarketMinX, VV.santaMarketMinZ, VV.santaMarketSize, XV, PV)
+       return RU(UU) ? yU : oU
+     }
+     const VU = new Map([
+       ["int", "i32"],
+       ["float", "f32"],
+       ["vec2", "vec2f"],
+       ["vec3", "vec3f"],
+       ["vec4", "vec4f"],
+       ["mat2", "mat2x2f"],
+       ["mat3", "mat3x3f"],
+       ["mat4", "mat4x4f"]
+     ]);
+ 
+     function kU(UU, oU) {
+       if (!RU(UU)) return oU;
+       const yU = VU.get(oU);
+ ... (2 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L46-L95` → after: `L109-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L109-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/294.js#L109-L112) · [Before (L46-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/294.js#L46-L95)

```diff
-     const UV = "secretSantaDistrictEntered",
-       CV = "data-here";
-     class lV {
-       constructor() {
-         this.here = -1, this.lastLeft = 0, this.lastTop = 0, this.lastAt = 0, this.drawnHere = -1, this.drawnCell = null, this.bannerAt = [], this.banner = null, this.bannerSeq = 0
-       }
-       reset() {
-         this.here = -1, this.bannerAt = [], this.setBanner(null)
-       }
-       unbind() {
-         this.drawnHere = -1, this.drawnCell = null
-       }
-       getBanner() {
-         return this.banner && performance.now() - this.banner.at < 2200 ? this.banner : null
-       }
-       update(VV, XV, PV, tV, pV) {
- ... (34 more removed lines; see GitHub link above)
+ 
+     function MU(UU, oU) {
+       for (var yU = arguments.length, qU = new Array(yU > 2 ? yU - 2 : 0), RU = 2; RU < yU; RU++) qU[RU - 2] = arguments[RU];
+       return `${kU(UU,oU)}(${qU.join(", ")})`
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L97-L150` → after: `L114-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L114-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/294.js#L114-L116) · [Before (L97-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/294.js#L97-L150)

```diff
-     const EV = {
-         blend: "person-walking",
-         clues: "magnifying-glass",
-         bells: "bells",
-         tree: "tree-christmas",
-         coal: "coins",
-         caught: "eyes",
-         coaled: "user-secret"
-       },
-       OV = ["blend", "clues", "bells", "tree", "coal"],
-       FV = "secretSantaGiftedTipNext";
-     const KV = "secretSantaTipChanged";
-     class rV {
-       constructor() {
-         this.shown = null, this.count = 0, this.lt = null, this.hideTimer = null
-       }
- ... (38 more removed lines; see GitHub link above)
+ 
+     function ZU(UU, oU) {
+       return MU(UU, "int", oU)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L152-L171` → after: `L118-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L118-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/294.js#L118-L120) · [Before (L152-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/294.js#L152-L171)

```diff
-     class WV {
-       constructor(VV) {
-         let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         this.at = VV, this.minSpanMs = XV, this.element = null, this.animation = null
-       }
-       bind(VV, XV, PV) {
-         this.element = VV, this.run(XV, PV)
-       }
-       run(VV) {
-         var XV;
-         let PV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e4;
-         if (null === (XV = this.animation) || void 0 === XV || XV.cancel(), this.animation = null, !this.element || null === VV) return;
-         const tV = Math.max(1, PV, this.minSpanMs),
-           pV = tV - PV,
-           fV = VV => Math.max(0, Math.min(1, VV / tV));
-         this.animation = this.element.animate([this.at(fV(Math.max(0, VV) + pV)), this.at(fV(pV))], {
- ... (4 more removed lines; see GitHub link above)
+ 
+     function nU(UU, oU, yU, qU, DU) {
+       return RU(UU) ? `var ${yU}: ${kU(UU,oU)} = ${qU};` : `${pU(UU,DU)}${oU} ${yU} = ${qU};`
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L174-L177` → after: `L123-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L123-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/294.js#L123-L124) · [Before (L174-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/294.js#L174-L177)

```diff
-     function dV() {
-       return new WV((VV => ({
-         opacity: .5 + .5 * VV
-       })), 5e3)
+     function TU(UU, oU, yU) {
+       return RU(UU) ? `var ${yU}: ${kU(UU,oU)};` : `${oU} ${yU};`
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L179-L239` → after: `L126-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L126-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/294.js#L126-L128) · [Before (L179-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/294.js#L179-L239)

```diff
-     class aV {
-       constructor() {
-         this.state = "idle", this.ownRing = !1, this.faded = !1, this.lastPressAt = -1 / 0, this.predictedAt = 0, this.timedOutPressAt = null, this.cooldownUntil = 0, this.averageRoundTrip = null, this.recentRoundTrips = []
-       }
-       press(VV, XV, PV) {
-         var tV, pV;
-         this.forgetOldRoundTrips(VV);
-         const fV = VV - this.lastPressAt;
-         if (this.lastPressAt = VV, fV < this.quietMs() || this.awaitingTimedOut(VV) || "idle" !== this.state || PV || VV < this.cooldownUntil || null === XV) return 0;
-         const IV = Math.max(0, XV.awaySpeed) * ((null !== (tV = this.averageRoundTrip) && void 0 !== tV ? tV : 300) / 1e3);
-         return XV.distance + IV > 3.5 ? 0 : (this.state = "predicted", this.predictedAt = VV, this.ownRing = !0, this.faded = !1, 500 + (null !== (pV = this.averageRoundTrip) && void 0 !== pV ? pV : 0))
-       }
-       turnedAway(VV, XV, PV) {
-         if (!this.mayTurnAway(VV)) return !1;
-         const tV = 4.6 * (this.averageRoundTrip + 150) / 1e3;
-         return !(XV <= 40 + (tV >= PV ? 180 : 180 * Math.asin(tV / PV) / Math.PI) && PV <= 5 + Math.max(.5, tV)) && (this.faded = !0, !0)
- ... (45 more removed lines; see GitHub link above)
+ 
+     function hU(UU, oU, yU, qU) {
+       return RU(UU) ? `const ${yU}: ${kU(UU,oU)} = ${qU};` : `const ${oU} ${yU} = ${qU};`
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L241-L464` → after: `L130-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L130-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/294.js#L130-L133) · [Before (L241-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/294.js#L241-L464)

```diff
-     const iV = "secretSantaHudChanged",
-       zV = "SecretSantaHudShown",
-       uV = "SecretSantaMatchOrFinish",
-       vV = "SecretSantaNaughtyLock",
-       DV = ["Wrapping", "Naughty", "Cancelled"],
-       BV = {
-         shown: !1,
-         market: null,
-         hint: null,
-         status: null,
-         endsAt: 0,
-         naughtyEndsAt: 0,
-         treeLitAt: 0,
-         nextHintAt: 0,
-         pulse: 0,
-         bells: 0,
- ... (208 more removed lines; see GitHub link above)
+ 
+     function PU(UU, oU, yU, qU, DU) {
+       if (RU(UU)) {
+         return `fn ${yU}(${qU.map((oU=>`${oU.name}: ${kU(UU,oU.type)}`)).join(", ")}) -> ${kU(UU,oU)} {${DU}}`
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L469` → after: `L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/294.js#L139) · [Before (L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/294.js#L469)

```diff
-       return 0 === VV || XV - VV > (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 5e3) ? XV : Math.min(VV, XV)
+       return !oU || RU(UU) ? "" : `${oU} `
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L551-L571` → after: `L142-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L142-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/294.js#L142-L143) · [Before (L551-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/294.js#L551-L571)

```diff
-     function HV(VV) {
-       let {
-         endsAt: XV
-       } = VV;
-       const {
-         t: PV
-       } = (0, bV.F)(), tV = (0, yV.g)(XV);
-       return tV <= 0 ? null : (0, hV.jsxs)("div", {
-         className: "SecretSantaNaughty SmallTextBold",
-         children: [(0, hV.jsxs)("span", {
-           className: "SecretSantaNaughtyTitle",
-           children: [(0, hV.jsx)(AV.e, {
-             name: "ban",
-             "aria-hidden": "true"
-           }), " ", PV("secretSantaHud:naughty")]
-         }), (0, hV.jsx)("span", {
- ... (5 more removed lines; see GitHub link above)
+     function mU(UU, oU, yU, qU) {
+       return RU(UU) ? `attribute ${oU}: ${kU(UU,yU)};` : `attribute ${pU(UU,qU)}${yU} ${oU};`
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L587-L588` → after: `L146-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L146-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/294.js#L146-L147) · [Before (L587-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/294.js#L587-L588)

```diff
-     function PX(VV) {
-       return VV && XX[VV] || "snowflake"
+     function CU(UU, oU, yU, qU) {
+       return RU(UU) ? `varying ${oU}: ${kU(UU,yU)};` : `varying ${pU(UU,qU)}${yU} ${oU};`
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L617-L630` → after: `L150-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/294.js#L150-L151) · [Before (L617-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/294.js#L617-L630)

```diff
-     function ZX(VV) {
-       let {
-         scarf: XV,
-         className: PV
-       } = VV;
-       const {
-         t: tV
-       } = (0, bV.F)();
-       return (0, hV.jsxs)("span", {
-         className: gV()("SecretSantaScarf", `Scarf-${XV}`, PV),
-         children: [(0, hV.jsx)("span", {
-           className: "SecretSantaScarfSwatch"
-         }), tV(`secretSantaHud:scarfName_${XV}`)]
-       })
+     function wU(UU, oU, yU) {
+       return RU(UU) ? `uniform ${oU}: ${kU(UU,yU)};` : `uniform ${yU} ${oU};`
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L640-L652` → after: `L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/294.js#L155) · [Before (L640-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/294.js#L640-L652)

```diff
-       let {
-         hat: XV,
-         className: PV
-       } = VV;
-       const {
-         t: tV
-       } = (0, bV.F)();
-       return (0, hV.jsxs)("span", {
-         className: gV()("SecretSantaHat", `Hat-${XV}`, PV),
-         children: [(0, hV.jsx)(AV.e, {
-           name: cX[XV]
-         }), " ", tV(`secretSantaHud:hatName_${XV}`)]
-       })
+       return RU(UU) ? "vertexOutputs.position" : "gl_Position"
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L655-L672` → after: `L158-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L158-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/294.js#L158-L159) · [Before (L655-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/294.js#L655-L672)

```diff
-     function kX(VV) {
-       let {
-         scarf: XV,
-         hat: PV
-       } = VV;
-       const {
-         t: tV
-       } = (0, bV.F)();
-       return (0, hV.jsx)(hV.Fragment, {
-         children: LX(tV("secretSantaHud:lookName", {
-           scarf: gX,
-           hat: jX
-         }), (0, hV.jsx)(ZX, {
-           scarf: XV
-         }), (0, hV.jsx)(bX, {
-           hat: PV
- ... (2 more removed lines; see GitHub link above)
+     function FU(UU, oU) {
+       return RU(UU) ? `@vertex\nfn main(input: VertexInputs) -> FragmentInputs {${oU}}` : `void main() {${oU}}`
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L675-L684` → after: `L162-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/294.js#L162-L163) · [Before (L675-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/294.js#L675-L684)

```diff
-     function LX(VV) {
-       for (var XV = arguments.length, PV = new Array(XV > 1 ? XV - 1 : 0), tV = 1; tV < XV; tV++) PV[tV - 1] = arguments[tV];
-       const pV = [];
-       return VV.split(gX).forEach(((VV, XV) => {
-         XV > 0 && pV.push(PV[0]), VV.split(jX).forEach(((VV, XV) => {
-           XV > 0 && pV.push(PV[1]), pV.push(VV)
-         }))
-       })), pV.map(((VV, XV) => (0, hV.jsx)(fV.Fragment, {
-         children: VV
-       }, XV)))
+     function eU(UU, oU) {
+       return RU(UU) ? `@fragment\nfn main(input: FragmentInputs) -> FragmentOutputs {${oU}}` : `void main() {${oU}}`
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L780-L833` → after: `L166-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L166-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/294.js#L166-L170) · [Before (L780-L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/294.js#L780-L833)

```diff
-     function nX(VV) {
-       let {
-         controller: XV,
-         nextHintAt: PV,
-         note: tV
-       } = VV;
-       const {
-         t: pV
-       } = (0, bV.F)(), IV = (0, yV.g)(PV), [SV, gV] = (0, fV.useState)(null), [jV, ZV] = (0, fV.useState)(null);
-       (0, fV.useLayoutEffect)((() => {
-         if (!SV) return;
-         const VV = () => {
-           const VV = SV.offsetWidth,
-             XV = SV.offsetHeight;
-           ZV((PV => PV && PV.width === VV && PV.height === XV ? PV : {
-             width: VV,
- ... (38 more removed lines; see GitHub link above)
+     function lU(UU, oU, yU) {
+       if (RU(UU)) {
+         return [`var ${oU}Sampler: sampler;`, `var ${oU}: ${"2dArray"===yU?"texture_2d_array<f32>":"texture_2d<f32>"};`].join("\n")
+       }
+       return `uniform highp ${"2dArray"===yU?"sampler2DArray":"sampler2D"} ${oU};`
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L836-L854` → after: `L173-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L173-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/294.js#L173-L174) · [Before (L836-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/294.js#L836-L854)

```diff
-     function eX(VV) {
-       let {
-         scarf: XV,
-         hat: PV
-       } = VV;
-       return (0, hV.jsxs)(hV.Fragment, {
-         children: [(0, hV.jsx)(ZX, {
-           scarf: XV,
-           className: "SecretSantaClueChip"
-         }), null !== PV && (0, hV.jsxs)(hV.Fragment, {
-           children: [(0, hV.jsx)("span", {
-             className: "SecretSantaClueJoin",
-             children: "+"
-           }), (0, hV.jsx)(bX, {
-             hat: PV,
-             className: "SecretSantaClueChip"
- ... (3 more removed lines; see GitHub link above)
+     function sU(UU, oU, yU) {
+       return RU(UU) ? `textureSample(${oU}, ${oU}Sampler, ${yU})` : `texture2D(${oU}, ${yU})`
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L857-L875` → after: `L177-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L177-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/294.js#L177-L182) · [Before (L857-L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/294.js#L857-L875)

```diff
-     function sX(VV) {
-       let {
-         kind: XV
-       } = VV;
-       const {
-         t: PV
-       } = (0, bV.F)(), {
-         icon: tV,
-         text: pV
-       } = TX[XV];
-       return (0, hV.jsxs)("div", {
-         className: gV()("SecretSantaClueTimer", "SecretSantaClueNote", `Note-${XV}`),
-         children: [(0, hV.jsx)("span", {
-           className: "SecretSantaClueNoteIcon",
-           children: (0, hV.jsx)(AV.e, {
-             name: tV
- ... (3 more removed lines; see GitHub link above)
+     function rU(UU, oU, yU, qU, DU) {
+       if (RU(UU)) {
+         return `${DU?"textureSampleLevel":"textureSample"}(${oU}, ${oU}Sampler, ${yU}, ${ZU(UU,`round(${qU})`)}${DU?`, ${DU}`:""})`
+       }
+       const VU = MU(UU, "vec3", yU, qU);
+       return DU ? `textureLod(${oU}, ${VU}, ${DU})` : `texture(${oU}, ${VU})`
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L944-L963` → after: `L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/294.js#L186) · [Before (L944-L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/294.js#L944-L963)

```diff
-       let {
-         litAt: XV,
-         hunters: PV
-       } = VV;
-       const {
-         t: tV
-       } = (0, bV.F)(), pV = (0, yV.g)(XV);
-       return (0, hV.jsxs)("span", {
-         className: gV()("SecretSantaHuntedBanner", "SecretSantaTreeLights", {
-           Lit: pV <= 0
-         }),
-         children: [(0, hV.jsx)("span", {
-           className: "SecretSantaTreeLightsIcon",
-           children: (0, hV.jsx)(AV.e, {
-             name: VX
-           })
- ... (4 more removed lines; see GitHub link above)
+       return RU(UU) ? "!baseColor\\=\\w+\\(diffuseSampler,diffuseSamplerSampler,fragmentInputs\\.vDiffuseUV\\+uvOffset\\);" : "!baseColor\\=\\w+\\(diffuseSampler,vDiffuseUV\\+uvOffset\\);"
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L967-L975` → after: `L190-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L190-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/294.js#L190-L194) · [Before (L967-L975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/294.js#L967-L975)

```diff
-       let {
-         on: XV
-       } = VV;
-       return (0, hV.jsx)("span", {
-         className: gV()("SecretSantaTreeLightString", {
-           On: XV
-         }),
-         "aria-hidden": "true"
-       })
+       return RU(UU) ? {
+         "!varying vMainUV1: vec2f;": "centroid varying vMainUV1: vec2f;"
+       } : {
+         "!varying vec2 vMainUV1;": "#ifdef WEBGL2\ncentroid varying vec2 vMainUV1;\n#else\nvarying vec2 vMainUV1;\n#endif"
+       }
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L1106-L1107` → after: `L197-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L197-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/294.js#L197-L198) · [Before (L1106-L1107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/294.js#L1106-L1107)

```diff
-     function rX(VV) {
-       return Math.min(91, Math.max(9, VV))
+     function JU(UU, oU) {
+       return RU(UU) ? `vertexInputs.${oU}` : oU
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L1110-L1120` → after: `L201-L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L201-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/294.js#L201-L202) · [Before (L1110-L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/294.js#L1110-L1120)

```diff
-     function WX(VV) {
-       let {
-         bells: XV
-       } = VV;
-       return (0, hV.jsx)("div", {
-         className: gV()("SecretSantaFrost", `Bells-${XV}`),
-         "aria-hidden": "true",
-         children: (0, hV.jsx)("div", {
-           className: "SecretSantaFrostPulse"
-         })
-       })
+     function GU(UU, oU) {
+       return RU(UU) ? `vertexOutputs.${oU}` : oU
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L1123-L1138` → after: `L205-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L205-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/294.js#L205-L206) · [Before (L1123-L1138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/294.js#L1123-L1138)

```diff
-     function dX(VV) {
-       let {
-         bells: XV
-       } = VV;
-       const {
-         t: PV
-       } = (0, bV.F)();
-       return (0, hV.jsxs)("span", {
-         className: gV()("SecretSantaHuntedBanner", "SecretSantaClose", `Bells-${XV}`),
-         children: [(0, hV.jsx)("span", {
-           className: "SecretSantaBell",
-           children: (0, hV.jsx)(AV.e, {
-             name: "bell"
-           })
-         }), " ", PV(2 === XV ? "secretSantaHud:santaClose" : "secretSantaHud:santaNear")]
-       })
+     function YU(UU, oU) {
+       return RU(UU) ? `fragmentInputs.${oU}` : oU
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L1142-L1183` → after: `L209-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L209-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/294.js#L209-L210) · [Before (L1142-L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/294.js#L1142-L1183)

```diff
-     function iX(VV) {
-       let {
-         controller: XV
-       } = VV;
-       const PV = (0, LV.j)(iV, XV.getView());
-       return (0, hV.jsxs)(hV.Fragment, {
-         children: [PV.shown && (0, hV.jsx)(WX, {
-           bells: PV.bells
-         }), (0, hV.jsx)("div", {
-           ref: XV.bindFlash,
-           className: "SecretSantaFlash",
-           "aria-hidden": "true"
-         }), (0, hV.jsx)(xV, {
-           controller: XV,
-           naughtyEndsAt: PV.naughtyEndsAt
-         }), PV.shown && (0, hV.jsxs)(hV.Fragment, {
- ... (26 more removed lines; see GitHub link above)
+     function QU(UU, oU) {
+       return RU(UU) ? `uniforms.${oU}` : oU
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L1186-L1205` → after: `L213-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L213-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/294.js#L213-L214) · [Before (L1186-L1205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/294.js#L1186-L1205)

```diff
-     function zX(VV) {
-       let {
-         controller: XV,
-         market: PV,
-         hint: tV,
-         pulse: pV,
-         treeLightsOn: IV
-       } = VV;
-       const [SV, gV] = (0, fV.useState)(null);
-       return (0, NV.p)(SV, uX), (0, hV.jsx)("div", {
-         ref: gV,
-         className: "SecretSantaMapPanel",
-         children: (0, hV.jsx)(KX, {
-           controller: XV,
-           market: PV,
-           hint: tV,
- ... (4 more removed lines; see GitHub link above)
+     function AU(UU, oU, yU) {
+       return RU(UU) ? `frame.${oU}` : yU
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L1209-L1228` → after: `L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/294.js#L218) · [Before (L1209-L1228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/294.js#L1209-L1228)

```diff
-       const XV = () => {
-         const XV = VV.getBoundingClientRect();
-         let PV = 0;
-         for (const VV of BX()) VV.left < XV.right && VV.right > XV.left && (PV = Math.max(PV, VV.bottom));
-         const tV = (0, NV.h)(XV.left, XV.right, PV);
-         vX(VV, "--ss-map-top", PV + 6), vX(VV, "--ss-map-bottom", null === tV ? null : (0, NV.e)(VV) - tV + 6)
-       };
-       XV();
-       const PV = DX(XV);
-       return {
-         layout: XV,
-         clear: () => {
-           PV(), VV.style.removeProperty("--ss-map-top"), VV.style.removeProperty("--ss-map-bottom")
-         }
-       }
-     }
- ... (4 more removed lines; see GitHub link above)
+       return RU(UU) ? "scene.vEyePosition" : "vEyePosition"
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L1232-L1243` → after: `L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/294.js#L222) · [Before (L1232-L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/294.js#L1232-L1243)

```diff
-       const XV = document.querySelector(`.${RV.h}`),
-         PV = new ResizeObserver(VV);
-       for (const fV of [document.querySelector(`.${RV.f}`), XV]) fV && PV.observe(fV);
-       const tV = new MutationObserver(VV),
-         pV = null === XV || void 0 === XV ? void 0 : XV.querySelector(".TopRightElementsRight");
-       return pV && tV.observe(pV, {
-         childList: !0,
-         subtree: !0,
-         characterData: !0
-       }), () => {
-         PV.disconnect(), tV.disconnect()
-       }
+       return RU(UU) ? "mesh.visibility" : "visibility"
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L1246-L1249` → after: `L225-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L225-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/294.js#L225-L226) · [Before (L1246-L1249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/294.js#L1246-L1249)

```diff
-     function BX() {
-       const VV = `.${RV.h}`,
-         XV = document.querySelectorAll(`.${RV.f}, ${VV} .TopRightIcon:not(.TopRightTray *), ${VV} .CondensedSocialBarInner`);
-       return Array.from(XV, (VV => VV.getBoundingClientRect())).filter((VV => VV.width > 0 && VV.height > 0))
+     function xU(UU) {
+       return RU(UU) ? "fragmentInputs.position" : "gl_FragCoord"
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L1367-L1387` → after: `L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/294.js#L230) · [Before (L1367-L1387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/294.js#L1367-L1387)

```diff
-       let {
-         endsAt: XV,
-         rush: PV
-       } = VV;
-       const tV = (0, yV.g)(XV);
-       return 0 === XV ? (0, hV.jsx)("span", {
-         className: "SecretSantaClock"
-       }) : (0, hV.jsxs)("span", {
-         className: gV()("SecretSantaClock", {
-           Rush: PV,
-           Urgent: tV <= 30
-         }),
-         children: [(0, hV.jsx)(AV.e, {
-           name: "stopwatch",
-           className: "SecretSantaClockIcon",
-           "aria-hidden": "true"
- ... (5 more removed lines; see GitHub link above)
+       return RU(UU) ? "fragmentOutputs.color" : "gl_FragColor"
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L1448-L1546` → after: `L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/294.js#L234) · [Before (L1448-L1546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/294.js#L1448-L1546)

```diff
-       let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-       return [{
-         timeFraction: 0,
-         minColor: [VV[0], VV[1], VV[2], PV],
-         maxColor: [XV[0], XV[1], XV[2], PV]
-       }, {
-         timeFraction: 1,
-         minColor: [VV[0], VV[1], VV[2], 0],
-         maxColor: [XV[0], XV[1], XV[2], 0]
-       }]
-     }
- 
-     function HX(VV, XV, PV) {
-       let [tV, pV, fV] = VV;
-       return {
-         pos1: [tV - XV, pV, fV - XV],
- ... (83 more removed lines; see GitHub link above)
+       return RU(UU) ? `dpdx(${oU})` : `dFdx(${oU})`
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L1550-L1571` → after: `L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/294.js#L238) · [Before (L1550-L1571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/294.js#L1550-L1571)

```diff
-       return {
-         texture: "glint",
-         ...HX(VV, .9, 1.9),
-         dir1: [-.5, .6, -.5],
-         dir2: [.5, 1.6, .5],
-         minEmitPower: .6,
-         maxEmitPower: 1.2,
-         minLifeTime: .8,
-         maxLifeTime: 1.5,
-         minSize: .05,
-         maxSize: .13,
-         manualEmitCount: XV,
-         gravity: [0, .4, 0],
-         velocityGradients: [{
-           timeFraction: 0,
-           factor: 1,
- ... (6 more removed lines; see GitHub link above)
+       return RU(UU) ? `dpdy(${oU})` : `dFdy(${oU})`
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L1615-L1618` → after: `L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/294.js#L242) · [Before (L1615-L1618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/294.js#L1615-L1618)

```diff
-       return 1 === XV ? VV : {
-         ...VV,
-         manualEmitCount: Math.max(1, Math.round(VV.manualEmitCount * XV))
-       }
+       return RU(UU) ? `inverseSqrt(${oU})` : `inversesqrt(${oU})`
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L1620-L1816` → after: `L244-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L244-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/294.js#L244-L246) · [Before (L1620-L1816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/294.js#L1620-L1816)

```diff
-     class kP {
-       constructor(VV, XV) {
-         this.api = VV, this.localPlayerId = XV, this.layers = [{
-           sound: null,
-           volume: 0,
-           target: 0,
-           rate: 1
-         }, {
-           sound: null,
-           volume: 0,
-           target: 0,
-           rate: 1
-         }], this.timers = new Set, this.camera = [0, 0, 0], this.look = [0, 0, 1], this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.bells = 0, this.rush = !1, this.lastFrameAt = 0, this.particleShare = (0, XP.isMobile)() ? .6 : 1, VV.preloadSounds([PP, gP, tP])
-       }
-       reset() {
-         this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.rush = !1, this.setBells(0)
- ... (181 more removed lines; see GitHub link above)
+ 
+     function gU(UU, oU, yU, qU) {
+       return RU(UU) ? `select(${qU}, ${yU}, ${oU})` : `((${oU}) ? (${yU}) : (${qU}))`
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L1818-L1895` → after: `L248-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L248-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/294.js#L248-L250) · [Before (L1818-L1895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/294.js#L1818-L1895)

```diff
-     var eP = PV(42107);
-     const sP = [20, 9, 20],
-       YP = [8, 12],
-       UP = .3,
-       CP = [.05, .13],
-       lP = {
-         kind: "smokePuff"
-       },
-       EP = [245, 250, 255],
-       OP = {
-         yc: 900,
-         perS: 80
-       },
-       FP = {
-         yc: 360,
-         perS: 34
- ... (62 more removed lines; see GitHub link above)
+ 
+     function LU(UU, oU, yU) {
+       return RU(UU) ? `((${oU}) - (${yU}) * floor((${oU}) / (${yU})))` : `mod(${oU}, ${yU})`
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L1897-L2020` → after: `L252-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L252-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/294.js#L252-L254) · [Before (L1897-L2020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/294.js#L1897-L2020)

```diff
-     var rP = PV(39482);
-     const WP = [{
-         icon: "user-secret",
-         title: "secretSantaHud:introHideTitle",
-         line: "secretSantaHud:introHide"
-       }, {
-         icon: "gift",
-         title: "secretSantaHud:introFindTitle",
-         line: "secretSantaHud:introFind"
-       }, {
-         icon: "eyes",
-         title: "secretSantaHud:introWatchTitle",
-         line: "secretSantaHud:introWatch"
-       }],
-       dP = (0, fV.memo)((function() {
-         const {
- ... (108 more removed lines; see GitHub link above)
+ 
+     function IU(UU, oU, yU) {
+       return RU(UU) ? `${oU} = vec4f(${yU}, ${oU}.a);` : `${oU}.rgb = ${yU};`
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L2063-L2064` → after: `L257-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L257-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/294.js#L257-L258) · [Before (L2063-L2064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/294.js#L2063-L2064)

```diff
-     function DP(VV) {
-       document.body.classList.toggle("SecretSantaPodium", VV)
+     function BU(UU, oU, yU) {
+       return RU(UU) ? `${oU} = vec4f(${oU}.rgb * (${yU}), ${oU}.a);` : `${oU}.rgb *= ${yU};`
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L2066-L2198` → after: `L260-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L260-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/294.js#L260-L262) · [Before (L2066-L2198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/294.js#L2066-L2198)

```diff
-     const BP = function(VV, XV, PV, tV) {
-       let {
-         localPlayerId: pV
-       } = tV;
-       const SV = new QV((() => {
-           var VV;
-           null === (VV = TV) || void 0 === VV || VV.wrapStarted()
-         })),
-         gV = new iP,
-         jV = [0, 0, 0];
-       let ZV = null;
-       const cV = [0, 0, 0],
-         bV = [0, 0, 0];
-       let kV = null,
-         LV = null,
-         TV = null,
- ... (117 more removed lines; see GitHub link above)
+ 
+     function jU(UU, oU, yU) {
+       return RU(UU) ? `${oU} = vec4f(${yU}, ${oU}.w);` : `${oU}.xyz = ${yU};`
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L2201` → after: `L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/294.js#L265) · [Before (L2201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/294.js#L2201)

```diff
-   42107: (VV, XV, PV) => {
+   43243: (UU, oU, yU) => {
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L2203-L2204` → after: `L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/294.js#L267) · [Before (L2203-L2204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/294.js#L2203-L2204)

```diff
-       c: () => tV,
-       f: () => fV
+       c: () => qU
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L2211-L2212` → after: `L270-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L270-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/294.js#L270-L271) · [Before (L2211-L2212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/294.js#L2211-L2212)

```diff
-       constructor(VV, XV, PV) {
-         this.style = VV, this.yc = XV, this.half = PV, this.particles = null, this.lastFrame = -1
+       static GetShadersRepository() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? qU.ShadersRepository : qU.ShadersRepositoryWGSL
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L2214-L2248` → after: `L273-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L273-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/294.js#L273-L274) · [Before (L2214-L2248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/294.js#L2214-L2248)

```diff
-       emit(VV, XV, PV) {
-         let fV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
-         return PV !== this.lastFrame && (this.lastFrame = PV, this.particles || (this.particles = VV.createParticles(function(VV, XV) {
-           const [
-             [PV, fV, IV],
-             [SV, gV, jV]
-           ] = VV.colours;
-           return {
-             texture: VV.soft ? pV : "square_particle",
-             yc: XV,
-             minLifeTime: VV.life[0] / tV,
-             maxLifeTime: VV.life[1] / tV,
-             minEmitPower: VV.power[0] * tV,
-             maxEmitPower: VV.power[1] * tV,
-             minSize: VV.size[0],
-             maxSize: VV.size[1],
- ... (19 more removed lines; see GitHub link above)
+       static GetShadersStore() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? qU.ShadersStore : qU.ShadersStoreWGSL
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L2250-L2252` → after: `L276-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L276-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/294.js#L276-L277) · [Before (L2250-L2252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/294.js#L2250-L2252)

```diff
-       dispose() {
-         var VV;
-         null === (VV = this.particles) || void 0 === VV || VV.stop(), this.particles = null
+       static GetIncludesShadersStore() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? qU.IncludesShadersStore : qU.IncludesShadersStoreWGSL
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L2255-L2265` → after: `L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/294.js#L280) · [Before (L2255-L2265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/294.js#L2255-L2265)

```diff
-   },
-   41833: (VV, XV, PV) => {
-     PV.d(XV, {
-       c: () => fV
-     });
-     const tV = 1400,
-       pV = .45;
- 
-     function fV(VV) {
-       return VV < tV ? Math.pow(tV / VV, pV) : 1
-     }
+     qU.ShadersRepository = "src/Shaders/", qU.ShadersStore = {}, qU.IncludesShadersStore = {}, qU.ShadersRepositoryWGSL = "src/ShadersWGSL/", qU.ShadersStoreWGSL = {}, qU.IncludesShadersStoreWGSL = {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/295.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/295.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad)

#### 1. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L4` → after: `L4-L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L4-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/295.js#L4-L489) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/295.js#L4)

```diff
-   44146: (VV, XV, PV) => {
+   44415: (UU, oU, yU) => {
+     yU.d(oU, {
+       noaDevTools: () => TU
+     });
+     var qU = yU(40350),
+       RU = yU(40334),
+       DU = yU(2794),
+       VU = yU(2105),
+       kU = yU(44177);
+ 
+     function MU(UU) {
+       const {
+         bT: oU
+       } = UU, yU = oU.engine, qU = {
+         width: yU.getRenderWidth(),
+         height: yU.getRenderHeight()
+ ... (470 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L7-L174` → after: `L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/295.js#L492) · [Before (L7-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/295.js#L7-L174)

```diff
-       c: () => IV
-     });
-     var tV = PV(2312);
-     let pV = !1;
- 
-     function fV() {
-       pV = !0
-     }
- 
-     function IV() {
-       pV && (pV = !1, (0, tV.d)())
-     }
-   },
-   44018: (VV, XV, PV) => {
-     PV.d(XV, {
-       A: () => vV,
- ... (152 more removed lines; see GitHub link above)
+       f: () => DU,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L179-L180` → after: `L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/295.js#L497) · [Before (L179-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/295.js#L179-L180)

```diff
-       t: () => ZV,
-       u: () => gV
+       s: () => ZU
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L182-L184` → after: `L499-L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L499-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/295.js#L499-L510) · [Before (L182-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/295.js#L182-L184)

```diff
-     let tV = null,
-       pV = null,
-       fV = null;
+     const qU = 6,
+       RU = [0, 2, 4, 1, 3, 5, 0, 2],
+       DU = 6,
+       VU = [1, 0, 3, 2, 5, 4];
+     for (let nU = DU; nU < RU.length; nU++)
+       if (RU[nU] !== RU[nU - DU]) throw new Error("FACE_LAYOUT must repeat a prefix of its base groups");
+     const kU = RU.length + 1,
+       MU = (() => {
+         const UU = [];
+         for (let oU = 0; oU < DU; oU++) UU[RU[oU]] = oU;
+         return UU
+       })();
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L187-L212` → after: `L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/295.js#L513) · [Before (L187-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/295.js#L187-L212)

```diff
-       tV = VV
-     }
- 
-     function SV() {
-       return tV
-     }
- 
-     function gV(VV) {
-       pV = VV
-     }
- 
-     function jV() {
-       return pV
-     }
- 
-     function ZV(VV) {
- ... (10 more removed lines; see GitHub link above)
+       return !!UU && UU.backFaceCulling && (0 === UU.transparencyMode || 1 === UU.transparencyMode)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L215-L401` → after: `L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/295.js#L516) · [Before (L215-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/295.js#L215-L401)

```diff
-   44142: (VV, XV, PV) => {
-     PV.d(XV, {
-       c: () => IV,
-       f: () => fV,
-       g: () => SV
-     });
-     var tV = PV(43896),
-       pV = PV(39051);
- 
-     function fV(VV) {
-       if (VV.queries.drawCensus() < tV.Db.BYTES) return null;
-       const XV = VV.memoryData(VV.scratch(), tV.Db.BYTES, 4, "the draw census");
-       return null === XV ? null : {
-         terrainOpaque: tV.Db.terrainOpaque(XV, 0),
-         terrainTransparent: tV.Db.terrainTransparent(XV, 0),
-         terrainPack: tV.Db.terrainPack(XV, 0),
- ... (171 more removed lines; see GitHub link above)
+   40356: (UU, oU, yU) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L405` → after: `L520-L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L520-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/295.js#L520-L522) · [Before (L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/295.js#L405)

```diff
-       i: () => cV
+       h: () => nU,
+       k: () => ZU,
+       l: () => pU
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L407-L544` → after: `L524-L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L524-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/295.js#L524-L532) · [Before (L407-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/295.js#L407-L544)

```diff
-     var tV = PV(41963),
-       pV = PV(2305),
-       fV = PV(1462),
-       IV = PV(43923),
-       SV = PV(43928),
-       gV = PV(43942);
-     const jV = new tV.e;
-     let ZV = {};
- 
-     function cV(VV) {
-       return ZV[VV]
-     }
-     const bV = new fV.e;
- 
-     function kV(VV) {
-       return bV.add(VV)
- ... (122 more removed lines; see GitHub link above)
+     var qU = yU(40345);
+     const RU = 1 / 16,
+       DU = 1 / 64,
+       VU = 2048;
+     qU.k;
+ 
+     function kU(UU, oU, yU) {
+       return Math.min(Math.abs(UU[0] * oU), Math.abs(UU[5] * yU)) / 2
+     }
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L547-L676` → after: `L535-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L535-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/295.js#L535-L556) · [Before (L547-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/295.js#L547-L676)

```diff
-       var PV;
-       return cV.e.has(VV) ? null === (PV = cV.e.getSettings(VV)) || void 0 === PV ? void 0 : PV[XV] : (0, ZV.e)(VV, XV)
-     }
- 
-     function YV(VV) {
-       var XV, PV, IV, SV, ZV;
-       let {
-         eId: bV,
-         name: kV,
-         colour: LV,
-         lifeformType: TV
-       } = VV;
-       if (void 0 === bV || null === bV || "" === bV) {
-         const VV = kV || null;
-         return {
-           id: null,
- ... (114 more removed lines; see GitHub link above)
+       return RU + DU * UU * UU / oU
+     }
+ 
+     function ZU(UU, oU, yU, RU, DU) {
+       const VU = qU.n;
+       return nU(UU[VU], UU[VU + 1], UU[VU + 2], UU[VU + 3], UU[VU + 4], UU[VU + 5], oU, yU, RU, DU)
+     }
+ 
+     function nU(UU, oU, yU, qU, RU, DU, VU, kU, MU, ZU) {
+       return (VU <= UU - ZU ? 0 : 1) | (VU >= oU + ZU ? 0 : 2) | (kU <= yU - ZU ? 0 : 4) | (kU >= qU + ZU ? 0 : 8) | (MU <= RU - ZU ? 0 : 16) | (MU >= DU + ZU ? 0 : 32)
+     }
+     const TU = (() => {
+         const UU = [];
+         for (let oU = 0; oU < qU.q.length; oU++) {
+           let yU = 0;
+           for (let RU = oU + 1; RU <= qU.q.length; RU++) {
+ ... (6 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L689-L710` → after: `L561-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L561-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/295.js#L561-L603) · [Before (L689-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/295.js#L689-L710)

```diff
-       }
-       has(VV) {
-         return this.members.has(VV)
-       }
-       ids() {
-         return [...this.members.keys()]
-       }
-       getName(VV) {
-         var XV, PV;
-         return null !== (XV = null === (PV = this.members.get(VV)) || void 0 === PV ? void 0 : PV.name) && void 0 !== XV ? XV : void 0
-       }
-       getSettings(VV) {
-         var XV;
-         return null === (XV = this.members.get(VV)) || void 0 === XV ? void 0 : XV.settings
-       }
-       getSetting(VV, XV) {
- ... (6 more removed lines; see GitHub link above)
+       })(),
+       hU = [];
+ 
+     function PU(UU, oU) {
+       const yU = qU.i[oU];
+       return UU[yU + 1] - UU[yU]
+     }
+ 
+     function pU(UU, oU, yU) {
+       let RU = 0;
+       for (let VU = 0; VU < qU.k; VU++) PU(UU, VU) > 0 && (RU |= 1 << VU);
+       if (0 === (oU &= RU)) return 0;
+       if (oU === RU) return yU[0] = 0, yU[1] = UU[qU.f], 1;
+       let DU = null,
+         kU = 1 / 0;
+       for (const ZU of function(UU) {
+ ... (27 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/296.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/296.js` (56 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/296.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/296.js#L2)

```diff
- export const ids = [296];
+ export const ids = [296, 297];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/296.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/296.js#L4)

```diff
-   42261: (VV, XV, PV) => {
+   43625: (UU, oU, yU) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/296.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/296.js#L6)

```diff
-       b: () => pV
+       c: () => nU,
+       g: () => hU
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L8` → after: `L9-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L9-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/296.js#L9-L92) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/296.js#L8)

```diff
-     const tV = 1e3;
+     var qU = yU(43384),
+       RU = yU(43388),
+       DU = yU(39975),
+       VU = yU(40088),
+       kU = yU(43633),
+       MU = yU(43595),
+       ZU = yU(40021);
+     let nU = (() => {
+         var UU;
+         let oU, yU, MU = kU.c,
+           ZU = [],
+           nU = [],
+           TU = [],
+           hU = [];
+         return UU = class extends MU {
+           constructor(UU, oU, yU, RU) {
+ ... (68 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L10-L12` → after: `L94-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/296.js#L94-L95) · [Before (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/296.js#L10-L12)

```diff
-     function pV(VV, XV) {
-       const PV = performance.now() + VV;
-       return 0 !== XV && Math.abs(PV - XV) < tV ? XV : PV
+     function hU() {
+       TU || (TU = !0, MU.b.AddNodeConstructor("Light_Type_3", ((UU, oU) => () => new nU(UU, DU.q.Zero(), oU))), (0, ZU.e)("BABYLON.HemisphericLight", nU))
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L15` → after: `L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/296.js#L98) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/296.js#L15)

```diff
-   42255: (VV, XV, PV) => {
+   40653: (UU, oU, yU) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L17-L18` → after: `L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/296.js#L100) · [Before (L17-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/296.js#L17-L18)

```diff
-       d: () => fV,
-       g: () => IV
+       d: () => RU
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L20-L21` → after: `L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/296.js#L102) · [Before (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/296.js#L20-L21)

```diff
-     var tV = PV(32),
-       pV = PV(1675);
+     var qU = yU(40662);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L23-L24` → after: `L104-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L104-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/296.js#L104-L107) · [Before (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/296.js#L23-L24)

```diff
-       constructor(VV, XV) {
-         this.sliceEvent = VV, this.slices = XV, this.seq = 0
+       static GetPlanes(UU) {
+         const oU = [];
+         for (let yU = 0; yU < 6; yU++) oU.push(new qU.b(0, 0, 0, 0));
+         return RU.GetPlanesToRef(UU, oU), oU
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L26-L27` → after: `L109-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L109-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/296.js#L109-L111) · [Before (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/296.js#L26-L27)

```diff
-       get(VV) {
-         return this.slices[VV]
+       static GetNearPlaneToRef(UU, oU) {
+         const yU = UU.m;
+         oU.normal.x = yU[3] + yU[2], oU.normal.y = yU[7] + yU[6], oU.normal.z = yU[11] + yU[10], oU.d = yU[15] + yU[14], oU.normalize()
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L29-L30` → after: `L113-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L113-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/296.js#L113-L115) · [Before (L29-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/296.js#L29-L30)

```diff
-       set(VV, XV) {
-         this.slices[VV] = XV, tV.j.mZ(this.sliceEvent(VV), XV, !0)
+       static GetFarPlaneToRef(UU, oU) {
+         const yU = UU.m;
+         oU.normal.x = yU[3] - yU[2], oU.normal.y = yU[7] - yU[6], oU.normal.z = yU[11] - yU[10], oU.d = yU[15] - yU[14], oU.normalize()
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L32-L37` → after: `L117-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L117-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/296.js#L117-L119) · [Before (L32-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/296.js#L32-L37)

```diff
-       entry(VV) {
-         return {
-           seq: ++this.seq,
-           at: performance.now(),
-           wire: VV
-         }
+       static GetLeftPlaneToRef(UU, oU) {
+         const yU = UU.m;
+         oU.normal.x = yU[3] + yU[0], oU.normal.y = yU[7] + yU[4], oU.normal.z = yU[11] + yU[8], oU.d = yU[15] + yU[12], oU.normalize()
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L39-L76` → after: `L121-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L121-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/296.js#L121-L123) · [Before (L39-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/296.js#L39-L76)

```diff
-     }
- 
-     function IV(VV, XV) {
-       return (0, pV.e)(VV.sliceEvent(XV), (() => VV.get(XV)))
-     }
-   },
-   42668: (VV, XV, PV) => {
-     PV.r(XV), PV.d(XV, {
-       default: () => GX
-     });
-     var tV = PV(70);
-     const pV = "shootingLobby",
-       fV = {
-         Red: "#fc6464",
-         Blue: "#4f94f1"
-       };
- ... (22 more removed lines; see GitHub link above)
+       static GetRightPlaneToRef(UU, oU) {
+         const yU = UU.m;
+         oU.normal.x = yU[3] - yU[0], oU.normal.y = yU[7] - yU[4], oU.normal.z = yU[11] - yU[8], oU.d = yU[15] - yU[12], oU.normalize()
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L78-L274` → after: `L125-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L125-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/296.js#L125-L127) · [Before (L78-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/296.js#L78-L274)

```diff
-     }
-     const UV = {
-         Red: `${eV}teamRed`,
-         Blue: `${eV}teamBlue`
-       },
-       CV = {
-         diamonds: `${eV}mutation_diamonds`,
-         explosives: `${eV}mutation_explosives`,
-         gungame: `${eV}mutation_gungame`
-       };
- 
-     function lV(VV) {
-       return Object.hasOwn(fV, VV)
-     }
-     const EV = {
-       normal: "streak",
- ... (181 more removed lines; see GitHub link above)
+       static GetTopPlaneToRef(UU, oU) {
+         const yU = UU.m;
+         oU.normal.x = yU[3] - yU[1], oU.normal.y = yU[7] - yU[5], oU.normal.z = yU[11] - yU[9], oU.d = yU[15] - yU[13], oU.normalize()
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L276-L296` → after: `L129-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L129-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/296.js#L129-L131) · [Before (L276-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/296.js#L276-L296)

```diff
-       receiveHud(VV) {
-         var XV;
-         const PV = this.get("hud"),
-           tV = (null === (XV = PV.wire) || void 0 === XV ? void 0 : XV[1]) === VV[1];
-         PV.wire && !tV && (this.set("kill", null), this.set("tier", null), this.set("death", null)), this.set("hud", {
-           wire: VV,
-           endsAt: (0, iV.b)(VV[4], tV ? PV.endsAt : 0),
-           spawnProtectionEndsAt: 0 === VV[13] ? 0 : (0, iV.b)(VV[13], PV.spawnProtectionEndsAt)
-         })
-       }
-       receiveEvent(VV) {
-         switch (VV[0]) {
-           case "kill":
-             this.set("kill", this.entry(VV));
-             break;
-           case "tier":
- ... (5 more removed lines; see GitHub link above)
+       static GetBottomPlaneToRef(UU, oU) {
+         const yU = UU.m;
+         oU.normal.x = yU[3] + yU[1], oU.normal.y = yU[7] + yU[5], oU.normal.z = yU[11] + yU[9], oU.d = yU[15] + yU[13], oU.normalize()
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L298-L1128` → after: `L133-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/296.js#L133-L134) · [Before (L298-L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/296.js#L298-L1128)

```diff
-     }
-     var vV = PV(42264),
-       DV = PV(42269),
-       BV = PV(42277);
- 
-     function QV(VV) {
-       var XV;
-       let {
-         store: PV,
-         votes: tV,
-         variation: pV
-       } = VV;
-       const {
-         t: fV
-       } = (0, LV.F)(), IV = (0, FV.g)(PV, "lobby");
-       if ("lobby" !== IV.wire[0]) return null;
- ... (815 more removed lines; see GitHub link above)
+       static GetPlanesToRef(UU, oU) {
+         RU.GetNearPlaneToRef(UU, oU[0]), RU.GetFarPlaneToRef(UU, oU[1]), RU.GetLeftPlaneToRef(UU, oU[2]), RU.GetRightPlaneToRef(UU, oU[3]), RU.GetTopPlaneToRef(UU, oU[4]), RU.GetBottomPlaneToRef(UU, oU[5])
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1130-L1281` → after: `L136-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L136-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/296.js#L136-L139) · [Before (L1130-L1281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/296.js#L1130-L1281)

```diff
-     }
-     var KX = PV(2337);
-     const rX = [1, 0, 2],
-       WX = [`${eV}place1`, `${eV}place2`, `${eV}place3`],
-       dX = [`${eV}place1Short`, `${eV}place2Short`, `${eV}place3Short`],
-       aX = {
-         streak: `${eV}reasonTimeUp_streak`,
-         diamonds: `${eV}reasonTimeUp_diamonds`,
-         kills: `${eV}reasonTimeUp_kills`
-       },
-       iX = {
-         streak: null,
-         diamonds: `${eV}reasonTarget_diamonds`,
-         kills: `${eV}reasonTarget_kills`
-       };
- 
- ... (136 more removed lines; see GitHub link above)
+       static IsPointInFrustum(UU, oU) {
+         for (let yU = 0; yU < 6; yU++)
+           if (oU[yU].dotCoordinate(UU) < 0) return !1;
+         return !0
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1399` → after: `L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/296.js#L143) · [Before (L1399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/296.js#L1399)

```diff
-   42284: (VV, XV, PV) => {
+   40662: (UU, oU, yU) => {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1401` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/296.js#L145) · [Before (L1401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/296.js#L1401)

```diff
-       e: () => SV
+       b: () => RU
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1403-L1427` → after: `L147-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L147-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/296.js#L147-L224) · [Before (L1403-L1427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/296.js#L1403-L1427)

```diff
-     var tV = PV(1250),
-       pV = PV.n(tV),
-       fV = PV(39510),
-       IV = PV(1452);
- 
-     function SV(VV) {
-       let {
-         place: XV,
-         hidden: PV = !1,
-         children: tV
-       } = VV;
-       return "OverHotbar" !== XV ? (0, IV.jsx)("div", {
-         className: pV()("ClientGameCentreSlot", XV, {
-           Hidden: PV
-         }),
-         children: tV
- ... (9 more removed lines; see GitHub link above)
+     var qU = yU(39975);
+     class RU {
+       constructor(UU, oU, yU, RU) {
+         this.normal = new qU.q(UU, oU, yU), this.d = RU
+       }
+       LVU() {
+         return [this.normal.x, this.normal.y, this.normal.z, this.d]
+       }
+       clone() {
+         return new RU(this.normal.x, this.normal.y, this.normal.z, this.d)
+       }
+       getClassName() {
+         return "Plane"
+       }
+       getHashCode() {
+         let UU = this.normal.getHashCode();
+ ... (62 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1430-L1454` → after: `L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/296.js#L228) · [Before (L1430-L1454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/296.js#L1430-L1454)

```diff
-   42490: (VV, XV, PV) => {
-     PV.d(XV, {
-       d: () => fV
-     });
-     var tV = PV(70),
-       pV = PV(1452);
-     const fV = (0, tV.memo)((function(VV) {
-       let {
-         controller: XV
-       } = VV;
-       return (0, pV.jsxs)("div", {
-         className: "DamageFeedback",
-         ref: XV.bindElement,
-         children: [(0, pV.jsx)("div", {
-           className: "DamageFeedbackLow",
-           children: (0, pV.jsx)("div", {
- ... (9 more removed lines; see GitHub link above)
+   41034: (UU, oU, yU) => {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1463-L1493` → after: `L233-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L233-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/296.js#L233-L234) · [Before (L1463-L1493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/296.js#L1463-L1493)

```diff
-       constructor(VV, XV) {
-         let {
-           arcs: PV = !0,
-           edgeGlow: pV = !0,
-           lowHealthShade: fV = !0,
-           enabled: IV = !0
-         } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         this.api = VV, this.localPlayerId = XV, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
-           frac: 0,
-           at: -1 / 0
-         }, this.maxHealth = null, this.rp = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.bindElement = VV => {
-           var XV, PV;
-           this.clearHits(), this.root = VV, this.lowLayer = null !== (XV = null === VV || void 0 === VV ? void 0 : VV.querySelector(".DamageFeedbackLow")) && void 0 !== XV ? XV : null, this.arcLayer = null !== (PV = null === VV || void 0 === VV ? void 0 : VV.querySelector(".Damag … [truncated]
-         }, this.parts = {
-           arcs: PV,
-           edgeGlow: pV,
- ... (15 more removed lines; see GitHub link above)
+       constructor(UU, oU, yU, qU) {
+         this.x = UU, this.y = oU, this.width = yU, this.height = qU
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1495-L1593` → after: `L236-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L236-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/296.js#L236-L237) · [Before (L1495-L1593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/296.js#L1495-L1593)

```diff
-       dispose() {
-         tV.j.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(pV)
-       }
-       showCustomDamage() {
-         document.body.classList.toggle(pV, this.enabled && this.parts.arcs)
-       }
-       showRoot() {
-         this.root && (this.root.style.display = this.enabled ? "" : "none")
-       }
-       syncHealth() {
-         const VV = this.api.getClientOption(this.localPlayerId, "_health"),
-           XV = this.api.getClientOption(this.localPlayerId, "_shield"),
-           PV = this.api.getClientOption(this.localPlayerId, "_totalMaxHealth");
-         if (Object.is(VV, this.readHealth) && Object.is(XV, this.readShield) && Object.is(PV, this.readMaxHealth)) return;
-         if (this.readHealth = VV, this.readShield = XV, this.readMaxHealth = PV, null === VV || void 0 === VV || !PV) return this.lastHealthPool = null, this.maxHealth = null, this.rp = 1, this.dead = !1, void this.drawLow();
-         const tV = VV + (null !== XV && void 0 !== XV ? XV : 0);
- ... (83 more removed lines; see GitHub link above)
+       toGlobal(UU, oU) {
+         return new qU(this.x * UU, this.y * oU, this.width * UU, this.height * oU)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1595-L1676` → after: `L239-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L239-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/296.js#L239-L240) · [Before (L1595-L1676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/296.js#L1595-L1676)

```diff
-       drawArcAngle(VV) {
-         const XV = VV.direction - this.cameraHeading;
-         (null === VV.drawnAngle || Math.abs(XV - VV.drawnAngle) > .005) && (VV.drawnAngle = XV, VV.element.style.rotate = `${XV}rad`)
-       }
-       flashEdge(VV, XV) {
-         var PV, tV, pV;
-         if (!this.root) return;
-         let fV = this.flashes.find((XV => null === XV.angle || null === VV ? XV.angle === VV : gV(XV.angle, VV) < .5));
-         if (!fV) {
-           const XV = document.createElement("div");
-           XV.className = "DamageFeedbackFlash";
-           const PV = XV.appendChild(document.createElement("div"));
-           PV.className = "DamageFeedbackFlashGlow", this.root.insertBefore(XV, this.arcLayer), fV = {
-             element: XV,
-             glow: PV,
-             angle: VV,
- ... (66 more removed lines; see GitHub link above)
+       toGlobalToRef(UU, oU, yU) {
+         return yU.x = this.x * UU, yU.y = this.y * oU, yU.width = this.width * UU, yU.height = this.height * oU, this
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1678-L1688` → after: `L242-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L242-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/296.js#L242-L243) · [Before (L1678-L1688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/296.js#L1678-L1688)

```diff
-       clearHits() {
-         for (const tV of this.arcs) {
-           var VV, XV;
-           null === (VV = tV.fade) || void 0 === VV || VV.cancel(), tV.fade = null, null === (XV = tV.pop) || void 0 === XV || XV.cancel(), tV.element.remove()
-         }
-         this.arcs.length = 0;
-         for (const tV of this.flashes) {
-           var PV;
-           null === (PV = tV.animation) || void 0 === PV || PV.cancel(), tV.element.remove()
-         }
-         this.flashes.length = 0
+       clone() {
+         return new qU(this.x, this.y, this.width, this.height)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1704` → after: `L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/296.js#L247) · [Before (L1704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/296.js#L1704)

```diff
-   42264: (VV, XV, PV) => {
+   41678: (UU, oU, yU) => {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1706` → after: `L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/296.js#L249) · [Before (L1706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/296.js#L1706)

```diff
-       d: () => SV
+       e: () => DU
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1708-L1723` → after: `L251-L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L251-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/296.js#L251-L287) · [Before (L1708-L1723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/296.js#L1708-L1723)

```diff
-     var tV = PV(39510),
-       pV = PV(2337),
-       fV = PV(42250),
-       IV = PV(1452);
- 
-     function SV(VV) {
-       let {
-         status: XV,
-         cards: PV
-       } = VV;
-       const SV = (0, pV.h)("localPlayerAlive");
-       return (0, fV.k)() ? null : (0, IV.jsxs)(IV.Fragment, {
-         children: [XV, SV && PV && (0, IV.jsx)(tV.g, {
-           children: PV
-         })]
-       })
+     var qU = yU(41680);
+     const RU = (UU, oU, yU) => UU ? UU.getClassName && "Mesh" === UU.getClassName() ? null : !UU.getClassName || "SubMesh" !== UU.getClassName() && "PhysicsBody" !== UU.getClassName() ? UU.clone ? UU.clone() : Array.isArray(UU) ? UU.slice() : yU && "object" === typeof UU ? {
+       ...UU
+     } : null : UU.clone(oU) : null;
+     class DU {
+       static DeepCopy(UU, oU, yU, DU) {
+         let VU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+         const kU = function(UU) {
+           const oU = [];
+           do {
+             const yU = Object.getOwnPropertyNames(UU);
+             for (const UU of yU) - 1 === oU.indexOf(UU) && oU.push(UU)
+           } while (UU = Object.getPrototypeOf(UU));
+           return oU
+         }(UU);
+         for (const ZU of kU) {
+ ... (21 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1726-L1859` → after: `L290-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L290-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/296.js#L290-L295) · [Before (L1726-L1859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/296.js#L1726-L1859)

```diff
-   42269: (VV, XV, PV) => {
-     PV.d(XV, {
-       d: () => TV,
-       g: () => nV,
-       j: () => kV,
-       m: () => wV
-     });
-     var tV = PV(70),
-       pV = PV(1250),
-       fV = PV.n(pV),
-       IV = PV(1596),
-       SV = PV(36623),
-       gV = PV(39555),
-       jV = PV(24),
-       ZV = PV(1338),
-       cV = PV(1452);
- ... (118 more removed lines; see GitHub link above)
+   40832: (UU, oU, yU) => {
+     function qU() {
+       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (UU => {
+         const oU = 16 * Math.random() | 0;
+         return ("x" === UU ? oU : 3 & oU | 8).toString(16)
+       }))
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1862` → after: `L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/296.js#L301) · [Before (L1862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/296.js#L1862)

```diff
-   42234: (VV, XV, PV) => {
+   41680: (UU, oU, yU) => {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1864-L1865` → after: `L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/296.js#L303) · [Before (L1864-L1865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/296.js#L1864-L1865)

```diff
-       d: () => IV,
-       g: () => gV
+       d: () => qU
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1872-L1886` → after: `L306-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L306-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/296.js#L306-L311) · [Before (L1872-L1886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/296.js#L1872-L1886)

```diff
-       constructor(VV, XV) {
-         this.mZ = VV, this.api = XV, this.view = {
-           hidden: !1,
-           pending: null
-         }, this.unsent = !1, this.spacingTimer = null, this.cardsKey = "", this.pendingTimer = null, this.vote = VV => {
-           this.unsent = !0, this.set({
-             ...this.view,
-             pending: VV
-           }), this.flush()
-         }, this.setHidden = VV => {
-           this.set({
-             ...this.view,
-             hidden: VV
-           })
-         }
+       static _CheckLimit(UU, oU) {
+         let yU = qU._LogLimitOutputs[UU];
+         return yU ? yU.current++ : (yU = {
+           limit: oU,
+           current: 1
+         }, qU._LogLimitOutputs[UU] = yU), yU.current <= yU.limit
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1888-L1903` → after: `L313-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L313-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/296.js#L313-L318) · [Before (L1888-L1903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/296.js#L1888-L1903)

```diff
-       getView() {
-         return this.view
-       }
-       onCards(VV) {
-         const XV = VV.map((VV => VV[0])).join("\n");
-         if (XV !== this.cardsKey) return this.cardsKey = XV, this.unsent = !1, void this.set({
-           hidden: !1,
-           pending: null
-         });
-         const PV = this.view.pending;
-         if (null === PV) return;
-         const tV = VV.find((VV => VV[0] === PV));
-         (!tV || tV[6] && !this.unsent) && (this.unsent = !1, this.set({
-           ...this.view,
-           pending: null
-         }))
+       static _GenerateLimitMessage(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         const yU = qU._LogLimitOutputs[UU];
+         if (!yU || !qU.MessageLimitReached) return;
+         const RU = this._Levels[oU];
+         yU.current === yU.limit && qU[RU.name](qU.MessageLimitReached.replace(/%LIMIT%/g, "" + yU.limit).replace(/%TYPE%/g, RU.name ?? ""))
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1905-L1919` → after: `L320-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L320-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/296.js#L320-L321) · [Before (L1905-L1919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/296.js#L1905-L1919)

```diff
-       dispose() {
-         this.clearPendingTimer(), null !== this.spacingTimer && (clearTimeout(this.spacingTimer), this.spacingTimer = null)
-       }
-       flush() {
-         const VV = this.view.pending;
-         this.unsent && null !== VV && null === this.spacingTimer && (this.unsent = !1, this.api.sendMessageToServer(tV.c, {
-           lobbyMapKey: VV
-         }), this.spacingTimer = setTimeout((() => {
-           this.spacingTimer = null, this.flush()
-         }), 1e3), this.clearPendingTimer(), this.pendingTimer = setTimeout((() => {
-           this.pendingTimer = null, this.unsent || this.view.pending !== VV || this.set({
-             ...this.view,
-             pending: null
-           })
-         }), pV.b))
+       static _AddLogEntry(UU) {
+         qU._LogCache = UU + qU._LogCache, qU.OnNewCacheEntry && qU.OnNewCacheEntry(UU)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1921-L1922` → after: `L323-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L323-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/296.js#L323-L326) · [Before (L1921-L1922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/296.js#L1921-L1922)

```diff
-       clearPendingTimer() {
-         null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
+       static _FormatMessage(UU) {
+         const oU = UU => UU < 10 ? "0" + UU : "" + UU,
+           yU = new Date;
+         return "[" + oU(yU.getHours()) + ":" + oU(yU.getMinutes()) + ":" + oU(yU.getSeconds()) + "]: " + UU
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1924-L1925` → after: `L328-L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L328-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/296.js#L328-L355) · [Before (L1924-L1925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/296.js#L1924-L1925)

```diff
-       set(VV) {
-         this.view = VV, this.mZ(VV)
+       static _LogDisabled(UU, oU) {}
+       static _LogEnabled() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
+           oU = arguments.length > 1 ? arguments[1] : void 0,
+           yU = arguments.length > 2 ? arguments[2] : void 0;
+         const RU = Array.isArray(oU) ? oU[0] : oU;
+         if (void 0 !== yU && !qU._CheckLimit(RU, yU)) return;
+         const DU = qU._FormatMessage(RU),
+           VU = this._Levels[UU],
+           kU = Array.isArray(oU) ? oU.slice(1) : [];
+         VU.logFunc && VU.logFunc("BJS - " + DU, ...kU);
+         const MU = `<div style='color:${VU.color}'>${DU}</div><br>`;
+         qU._AddLogEntry(MU), qU._GenerateLimitMessage(RU, UU)
+       }
+       static get LogCache() {
+         return qU._LogCache
+ ... (12 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1928-L1933` → after: `L358-L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L358-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/296.js#L358-L370) · [Before (L1928-L1933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/296.js#L1928-L1933)

```diff
- 
-     function gV(VV) {
-       return new SV((VV => {
-         fV.j.mZ(IV, VV, !0)
-       }), VV)
-     }
+     qU.NoneLogLevel = 0, qU.MessageLogLevel = 1, qU.WarningLogLevel = 2, qU.ErrorLogLevel = 4, qU.AllLogLevel = 7, qU.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", qU._LogCache = "", qU._LogLimitOutputs = {}, qU._Levels =  … [truncated]
+       color: "white",
+       logFunc: console.log,
+       name: "Log"
+     }, {
+       color: "orange",
+       logFunc: console.warn,
+       name: "Warn"
+     }, {}, {
+       color: "red",
+       logFunc: console.error,
+       name: "Error"
+     }], qU.errorsCount = 0, qU.Log = qU._LogEnabled.bind(qU, qU.MessageLogLevel), qU.Warn = qU._LogEnabled.bind(qU, qU.WarningLogLevel), qU.Error = qU._LogEnabled.bind(qU, qU.ErrorLogLevel)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1935-L1937` → after: `L372-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L372-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/296.js#L372-L381) · [Before (L1935-L1937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/296.js#L1935-L1937)

```diff
-   42277: (VV, XV, PV) => {
-     PV.d(XV, {
-       c: () => aV
+   66763: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       CreateScreenshot: () => zU,
+       CreateScreenshotAsync: () => vU,
+       CreateScreenshotForFrameGraphAsync: () => IU,
+       CreateScreenshotUsingRenderTarget: () => gU,
+       CreateScreenshotUsingRenderTargetAsync: () => LU,
+       CreateScreenshotWithResizeAsync: () => tU,
+       RegisterScreenshotTools: () => dU,
+       ScreenshotTools: () => jU
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1939-L1994` → after: `L383-L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L383-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/296.js#L383-L407) · [Before (L1939-L1994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/296.js#L1939-L1994)

```diff
-     var tV = PV(70),
-       pV = PV(1250),
-       fV = PV.n(pV),
-       IV = PV(42238),
-       SV = PV(2416),
-       gV = PV(2421),
-       jV = PV(1596),
-       ZV = PV(2445),
-       cV = PV(2448),
-       bV = PV(2412),
-       kV = PV(1736),
-       LV = PV(6345),
-       TV = PV(3633),
-       wV = PV(2349),
-       nV = PV(5858),
-       eV = PV(4036),
- ... (40 more removed lines; see GitHub link above)
+     var qU = yU(43857),
+       RU = yU(56255),
+       DU = yU(56240),
+       VU = yU(43411),
+       kU = yU(56242),
+       MU = yU(39996),
+       ZU = yU(39975);
+     class nU extends kU.d {
+       static _GetDefines(UU) {
+         if (!UU) return null;
+         return UU.extractDriverInfo().toLowerCase().indexOf("mali") > -1 ? "#define MALI 1\n" : null
+       }
+       _gatherImports(UU, oU) {
+         UU ? (this._webGPUReady = !0, oU.push(Promise.all([yU.e(724).then((() => yU(66991))), yU.e(725).then((() => yU(66999)))]))) : oU.push(Promise.all([yU.e(726).then((() => yU(67002))), yU.e(727).then((() => yU(67007)))]))
+       }
+       constructor(UU) {
+ ... (9 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1996-L2168` → after: `L409-L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L409-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/296.js#L409-L417) · [Before (L1996-L2168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/296.js#L1996-L2168)

```diff
-         return window.addEventListener("pointerdown", VV, {
-           capture: !0
-         }), () => {
-           window.removeEventListener("pointerdown", VV, {
-             capture: !0
-           })
-         }
-       }), [AV, dV]), (0, tV.useEffect)((() => {
-         if (!oV.hidden && !hV) return document.body.classList.add(rV), () => {
-           document.body.classList.remove(rV)
-         }
-       }), [oV.hidden, hV]);
-       const yV = null !== (XV = null !== (PV = oV.pending) && void 0 !== PV ? PV : null === (pV = TV.find((VV => VV[6]))) || void 0 === pV ? void 0 : pV[0]) && void 0 !== XV ? XV : null,
-         xV = null !== (SV = null === (LV = TV.find((VV => VV[0] === yV))) || void 0 === LV ? void 0 : LV[1]) && void 0 !== SV ? SV : null;
-       return JV ? null : oV.hidden ? (0, KV.jsxs)("button", {
-         type: "button",
- ... (157 more removed lines; see GitHub link above)
+         super({
+           ...oU,
+           defines: nU._GetDefines(oU.engine)
+         }), this.texelSize = new ZU.p(0, 0)
+       }
+       bind() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         super.bind(UU), this._drawWrapper.effect.setFloat2("texelSize", this.texelSize.x, this.texelSize.y)
+       }
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L2170-L2183` → after: `L419-L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L419-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/296.js#L419-L444) · [Before (L2170-L2183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/296.js#L2170-L2183)

```diff
- 
-     function zV(VV) {
-       let {
-         voters: XV
-       } = VV;
-       const PV = (0, lV.h)("players");
-       return (0, KV.jsx)("span", {
-         className: "MapVoteCardHeads",
-         children: XV.slice(0, dV).map((VV => {
-           var XV;
-           const tV = null === (XV = PV.byId[VV]) || void 0 === XV ? void 0 : XV.cosmetics;
-           return tV && (0, KV.jsx)(TV.b, {
-             cosmetics: tV
-           }, VV)
+     nU.VertexUrl = "fxaa", nU.FragmentUrl = "fxaa", nU.Uniforms = ["texelSize"];
+     class TU extends DU.b {
+       getClassName() {
+         return "FxaaPostProcess"
+       }
+       constructor(UU, oU) {
+         let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+           RU = arguments.length > 3 ? arguments[3] : void 0,
+           DU = arguments.length > 4 ? arguments[4] : void 0,
+           VU = arguments.length > 5 ? arguments[5] : void 0,
+           kU = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
+         const MU = {
+           uniforms: nU.Uniforms,
+           size: "number" === typeof oU ? oU : void 0,
+           camera: yU,
+           samplingMode: RU || qU.f.BILINEAR_SAMPLINGMODE,
+ ... (10 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L2185-L2350` → after: `L446-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L446-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/296.js#L446-L449) · [Before (L2185-L2350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/296.js#L2185-L2350)

```diff
-       })
-     }
-   },
-   42243: (VV, XV, PV) => {
-     PV.d(XV, {
-       i: () => bV,
-       b: () => LV,
-       f: () => kV
-     });
-     var tV = PV(1250),
-       pV = PV.n(tV),
-       fV = PV(1596),
-       IV = PV(1736),
-       SV = PV(5843),
-       gV = PV(6351),
-       jV = PV(3750),
- ... (150 more removed lines; see GitHub link above)
+       }
+       static _Parse(UU, oU, yU, qU) {
+         return VU.c.Parse((() => new TU(UU.name, UU.options, oU, UU.renderTargetSamplingMode, yU.Ep(), UU.reusable)), UU, yU, qU)
+       }
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L2352-L2399` → after: `L451-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L451-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/296.js#L451-L476) · [Before (L2352-L2399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/296.js#L2352-L2399)

```diff
-   },
-   42302: (VV, XV, PV) => {
-     PV.d(XV, {
-       c: () => SV
-     });
-     var tV = PV(1596),
-       pV = PV(42306),
-       fV = PV(42250),
-       IV = PV(1452);
- 
-     function SV(VV) {
-       let {
-         killerId: XV,
-         eyebrow: PV,
-         title: SV,
-         detail: gV,
- ... (32 more removed lines; see GitHub link above)
+     var hU = yU(41680),
+       PU = yU(43483),
+       pU = yU(56269),
+       mU = yU(56252),
+       CU = yU(43272);
+     const wU = 0;
+     class KU {
+       constructor(UU, oU, yU) {
+         this.name = UU, this._parentTask = oU, this._context = yU, this.disabled = !1
+       }
+       setInitializeFunc(UU) {
+         this._initFunc = UU
+       }
+       setExecuteFunc(UU) {
+         this._executeFunc = UU
+       }
+ ... (10 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L2401-L2421` → after: `L478-L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L478-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/296.js#L478-L494) · [Before (L2401-L2421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/296.js#L2401-L2421)

```diff
-   },
-   42250: (VV, XV, PV) => {
-     PV.d(XV, {
-       b: () => cV,
-       c: () => TV,
-       d: () => LV,
-       h: () => bV,
-       k: () => kV,
-       n: () => ZV
-     });
-     var tV = PV(70),
-       pV = PV(1250),
-       fV = PV.n(pV),
-       IV = PV(2337),
-       SV = PV(3633),
-       gV = PV(1422),
- ... (5 more removed lines; see GitHub link above)
+     class FU extends KU {
+       static IsObjectListPass(UU) {
+         return void 0 !== UU.setObjectList
+       }
+       get objectList() {
+         return this._objectList
+       }
+       setObjectList(UU) {
+         this._objectList = UU
+       }
+       constructor(UU, oU, yU, qU) {
+         super(UU, oU, yU), this._engine = qU
+       }
+       _isValid() {
+         const UU = super._isValid();
+         return UU || (void 0 !== this._objectList ? null : "Object list is not set (call setObjectList to set it)")
+ ... (1 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L2423-L2432` → after: `L496-L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L496-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/296.js#L496-L550) · [Before (L2423-L2432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/296.js#L2423-L2432)

```diff
- 
-     function cV(VV) {
-       var XV;
-       let {
-         playerId: PV
-       } = VV;
-       const tV = null === (XV = (0, IV.h)("players").byId[PV]) || void 0 === XV ? void 0 : XV.cosmetics;
-       return (0, jV.jsx)(SV.b, {
-         cosmetics: null !== tV && void 0 !== tV ? tV : {}
-       })
+     class eU extends KU {
+       static IsRenderPass(UU) {
+         return void 0 !== UU.setRenderTarget
+       }
+       get renderTarget() {
+         return this._renderTarget
+       }
+       get renderTargetDepth() {
+         return this._renderTargetDepth
+       }
+       get frameGraphRenderTarget() {
+         return this._frameGraphRenderTarget
+       }
+       constructor(UU, oU, yU, qU) {
+         super(UU, oU, yU), this._dependencies = new Set, this.depthReadOnly = !1, this.stencilReadOnly = !1, this._engine = qU
+       }
+ ... (39 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L2434-L2436` → after: `L552-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L552-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/296.js#L552-L659) · [Before (L2434-L2436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/296.js#L2434-L2436)

```diff
- 
-     function bV() {
-       return (0, IV.d)("players", (VV => VV.localId))
+     var lU = yU(40003);
+     class sU {
+       get name() {
+         return this._name
+       }
+       set name(UU) {
+         this._name = UU
+       }
+       get disabled() {
+         return this._disabled
+       }
+       set disabled(UU) {
+         this._disabled = UU
+       }
+       get passes() {
+         return this._passes
+ ... (92 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L2438-L2440` → after: `L661-L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L661-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/296.js#L661-L707) · [Before (L2438-L2440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/296.js#L2438-L2440)

```diff
- 
-     function kV() {
-       return (0, IV.d)("connectedGame", (VV => VV.replay))
+     class rU extends sU {
+       get alphaMode() {
+         return this.postProcess.alphaMode
+       }
+       set alphaMode(UU) {
+         this.postProcess.alphaMode = UU
+       }
+       get drawWrapper() {
+         return this._postProcessDrawWrapper
+       }
+       constructor(UU, oU, yU) {
+         super(UU, oU), this.sourceSamplingMode = 2, this.depthReadOnly = !1, this.stencilReadOnly = !1, this.disableColorWrite = !1, this.drawBackFace = !1, this.depthTest = !0, this.postProcess = yU, this._postProcessDrawWrapper = this.postProcess.drawWrapper, this.outputTexture … [truncated]
+       }
+       isReady() {
+         return this.postProcess.isReady()
+       }
+ ... (31 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L2442-L2461` → after: `L709-L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L709-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/296.js#L709-L722) · [Before (L2442-L2461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/296.js#L2442-L2461)

```diff
- 
-     function LV(VV) {
-       let {
-         icon: XV,
-         value: PV,
-         label: tV,
-         gold: pV = !1
-       } = VV;
-       return (0, jV.jsxs)("div", {
-         className: "MatchStat",
-         children: [(0, jV.jsxs)("b", {
-           className: fV()("FullyFancyText", {
-             Gold: pV
-           }),
-           children: [XV, PV]
-         }), (0, jV.jsx)("span", {
- ... (4 more removed lines; see GitHub link above)
+     class aU extends rU {
+       constructor(UU, oU, yU) {
+         super(UU, oU, yU || new nU(UU, oU.engine))
+       }
+       getClassName() {
+         return "FrameGraphFXAATask"
+       }
+       record() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
+           oU = arguments.length > 1 ? arguments[1] : void 0,
+           yU = arguments.length > 2 ? arguments[2] : void 0;
+         const qU = super.record(UU, oU, yU);
+         return this.postProcess.texelSize.x = 1 / this._sourceWidth, this.postProcess.texelSize.y = 1 / this._sourceHeight, qU
+       }
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L2463-L2471` → after: `L724-L731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L724-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/296.js#L724-L731) · [Before (L2463-L2471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/296.js#L2463-L2471)

```diff
- 
-     function TV(VV) {
-       let {
-         children: XV
-       } = VV;
-       return (0, jV.jsx)("div", {
-         className: "MatchResultsTitle FullyFancyText",
-         children: XV
-       })
+     var OU = yU(56260);
+     class JU extends rU {
+       constructor(UU, oU, yU) {
+         super(UU, oU, yU || new OU.d(UU, oU.engine))
+       }
+       getClassName() {
+         return "FrameGraphPassTask"
+       }
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L2473-L2486` → after: `L733-L743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L733-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/296.js#L733-L743) · [Before (L2473-L2486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/296.js#L2473-L2486)

```diff
-   },
-   42294: (VV, XV, PV) => {
-     PV.d(XV, {
-       e: () => fV
-     });
-     var tV = PV(70),
-       pV = PV(3750);
- 
-     function fV(VV) {
-       (0, tV.useEffect)((() => {
-         if (!VV) return;
-         const XV = (0, pV.M)(pV.G);
-         return () => {
-           XV(), (0, pV.n)()
+     var GU = yU(43476),
+       YU = yU(43555),
+       QU = yU(43518),
+       AU = yU(43625),
+       HU = yU(40088);
+     class bU {
+       getRenderCamera(UU) {
+         if (this._renderCamera) return this._renderCamera;
+         {
+           let oU;
+           return oU = this.originalScene.activeCameras && this.originalScene.activeCameras.length > 1 ? this.originalScene.activeCameras[this.originalScene.activeCameras.length - 1] : this.originalScene.activeCamera, UU && oU && oU.isRigCamera ? oU.rigParent : oU
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L2488-L2507` → after: `L745-L820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L745-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/296.js#L745-L820) · [Before (L2488-L2507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/296.js#L2488-L2507)

```diff
-       }), [VV])
-     }
-   },
-   42309: (VV, XV, PV) => {
-     PV.d(XV, {
-       d: () => fV
-     });
-     var tV = PV(70);
-     const pV = 3e3;
- 
-     function fV(VV, XV) {
-       var PV;
-       const fV = (0, tV.useRef)(performance.now()),
-         IV = (0, tV.useRef)(XV);
-       !XV && IV.current && (fV.current = performance.now()), IV.current = XV;
-       const SV = (0, tV.useRef)(null);
- ... (4 more removed lines; see GitHub link above)
+       }
+       setRenderCamera(UU) {
+         this._renderCamera = UU
+       }
+       _getSharedGizmoLight() {
+         return this._sharedGizmoLight || (this._sharedGizmoLight = new AU.c("shared gizmo light", new ZU.q(0, 1, 0), this.utilityLayerScene), this._sharedGizmoLight.intensity = 2, this._sharedGizmoLight.groundColor = HU.d.Gray()), this._sharedGizmoLight
+       }
+       static get DefaultUtilityLayer() {
+         return null == bU._DefaultUtilityLayer ? bU._CreateDefaultUtilityLayerFromScene(MU.c.LastCreatedScene) : bU._DefaultUtilityLayer
+       }
+       static _CreateDefaultUtilityLayerFromScene(UU) {
+         return bU._DefaultUtilityLayer = new bU(UU), bU._DefaultUtilityLayer.originalScene.fW.addOnce((() => {
+           bU._DefaultUtilityLayer = null
+         })), bU._DefaultUtilityLayer
+       }
+       static get DefaultKeepDepthUtilityLayer() {
+ ... (60 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L2509-L2525` → after: `L822-L1066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L822-L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/296.js#L822-L1066) · [Before (L2509-L2525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/296.js#L2509-L2525)

```diff
-   },
-   42282: (VV, XV, PV) => {
-     PV.d(XV, {
-       b: () => gV
-     });
-     var tV = PV(70),
-       pV = PV(36623),
-       fV = PV(2068);
-     const IV = "--clientGameKillfeedOffset",
-       SV = .3;
- 
-     function gV(VV, XV) {
-       (0, tV.useLayoutEffect)((() => {
-         if (!VV || null === XV) return;
-         let PV = null;
-         const tV = VV => {
- ... (1 more removed lines; see GitHub link above)
+     bU._DefaultUtilityLayer = null, bU._DefaultKeepDepthUtilityLayer = null;
+     const xU = {
+       FindMainCamera: function(UU) {
+         return UU.findMainCamera()
+       },
+       FindMainObjectRenderer: function(UU) {
+         return UU.findMainObjectRenderer()
+       },
+       CreateUtilityLayerRenderer: function(UU) {
+         let oU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         const yU = UU.kC,
+           qU = new bU(yU, oU, !0);
+         qU.utilityLayerScene.activeCamera = yU.activeCamera;
+         let RU = xU.FindMainCamera(yU.frameGraph);
+         !RU && yU.cameras.length > 0 && (RU = yU.cameras[0]), RU && (qU.setRenderCamera(RU), qU.utilityLayerScene.activeCamera = RU);
+         const DU = yU.onAfterRenderObservable.add((() => {
+ ... (229 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L2527-L2533` → after: `L1068-L1074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R1068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L1068-L1074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/296.js#L1068-L1074) · [Before (L2527-L2533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/296.js#L2527-L2533)

```diff
-           gV = () => {
-             var XV;
-             const IV = document.querySelector(".InGameUi .Killfeed");
-             if (!IV) return void tV(null);
-             const gV = SV * (0, fV.getRemInPx)(),
-               jV = IV.getBoundingClientRect().top - (null !== (XV = PV) && void 0 !== XV ? XV : gV);
-             tV(Math.max(Math.ceil(gV), Math.ceil(VV.getBoundingClientRect().bottom + pV.b - jV)))
+           options: {
+             createMipMaps: !1,
+             types: [0],
+             formats: [5],
+             samples: 1,
+             labels: ["screenshot_final_texture"],
+             useSRGBBuffers: [!1]
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L2535-L2559` → after: `L1076-L1109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R1076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L1076-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/296.js#L1076-L1109) · [Before (L2535-L2559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/296.js#L2535-L2559)

```diff
-           jV = new ResizeObserver(gV);
-         jV.observe(VV);
-         const ZV = document.querySelector(`.InGameUi .${pV.h}`);
-         return ZV && jV.observe(ZV), gV(), window.addEventListener("resize", gV), () => {
-           jV.disconnect(), window.removeEventListener("resize", gV), tV(null)
-         }
-       }), [VV, XV])
-     }
-   },
-   42287: (VV, XV, PV) => {
-     PV.d(XV, {
-       b: () => pV
-     });
-     var tV = PV(70);
- 
-     function pV(VV) {
- ... (9 more removed lines; see GitHub link above)
+           sizeIsPercentage: !1
+         }), GU = oU.outputTexture, UU.addTask(oU)
+       }
+       const YU = xU.FindMainObjectRenderer(UU);
+       let QU = null;
+       YU && (QU = YU.camera, YU.camera = oU), TU.getCaps().parallelShaderCompile = void 0, await UU.buildAsync();
+       const AU = nU ?? (hU.hasHistoryTextures ? 32 : 1);
+       for (let pU = 0; pU < AU; ++pU) UU.execute();
+       UU.pausedExecution = !0, TU.getCaps().parallelShaderCompile = OU;
+       for (let pU = sU; pU < lU.length; ++pU) UU.tasks[pU].dispose();
+       UU.tasks.length = sU, YU && QU && (YU.camera = QU);
+       const HU = UU.textureManager.getTextureFromHandle(GU);
+       return HU.incrementReferences(), hU.resetBackBufferTextures(), await UU.buildAsync(), UU.pausedExecution = rU, new Promise((UU => {
+         TU._readTexturePixels(HU, CU, KU, -1, 0, null, !0, !1, 0, 0).then((async oU => {
+           HU.dispose(), eU(CU, KU, oU, ZU ? void 0 : oU => UU(oU), qU, VU, !0, void 0, kU), ZU && UU(null)
+         }))
+ ... (18 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L2561-L2567` → after: `L1111-L1119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R1111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L1111-L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/296.js#L1111-L1119) · [Before (L2561-L2567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/296.js#L2561-L2567)

```diff
-   },
-   42238: (VV, XV, PV) => {
-     PV.d(XV, {
-       c: () => tV,
-       e: () => pV
-     });
-     const tV = "lobbyMapVote";
+     const jU = {
+       CreateScreenshot: zU,
+       CreateScreenshotAsync: vU,
+       CreateScreenshotWithResizeAsync: tU,
+       CreateScreenshotUsingRenderTarget: gU,
+       CreateScreenshotUsingRenderTargetAsync: LU,
+       CreateScreenshotForFrameGraphAsync: IU
+     };
+     let SU = !1;
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L2569-L2571` → after: `L1121-L1124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R1121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L1121-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/296.js#L1121-L1124) · [Before (L2569-L2571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/296.js#L2569-L2571)

```diff
-     function pV(VV, XV) {
-       const PV = VV.reduce(((VV, XV) => VV + XV[5]), 0);
-       return 0 === PV ? 0 === VV.length ? 0 : Math.round(100 / VV.length) : Math.round(VV[XV][5] / PV * 100)
+     function dU() {
+       if (SU) return;
+       SU = !0;
+       PU.m.CreateScreenshot = zU, PU.m.CreateScreenshotAsync = vU, PU.m.CreateScreenshotUsingRenderTarget = gU, PU.m.CreateScreenshotUsingRenderTargetAsync = LU
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/297.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/297.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/297.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/297.js#L4-L6)

```diff
-   42682: (VV, XV, PV) => {
-     PV.r(XV), PV.d(XV, {
-       default: () => UX
+   40653: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => RU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L8-L42` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/297.js#L8) · [Before (L8-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/297.js#L8-L42)

```diff
-     const tV = 2.5,
-       pV = 1500,
-       fV = {
-         jingle: 3,
-         scatter: 2,
-         reindeer: 0,
-         mistletoe: 0
-       };
-     var IV = PV(70),
-       SV = PV(3750),
-       gV = PV(1250),
-       jV = PV.n(gV),
-       ZV = PV(39510),
-       cV = PV(1338),
-       bV = PV(1728);
- 
- ... (19 more removed lines; see GitHub link above)
+     var qU = yU(40662);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L44-L70` → after: `L10-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L10-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/297.js#L10-L13) · [Before (L44-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/297.js#L44-L70)

```diff
-       constructor() {
-         this.round = {
-           wire: ["none"],
-           endsAt: 0
-         }, this.self = {
-           reloadEndsAt: 0,
-           reloadMs: 1,
-           frozenEndsAt: 0,
-           frozenMs: 1,
-           thawing: !1,
-           protectedEndsAt: 0,
-           frost: 0,
-           frostMax: 1
-         }, this.toasts = {
-           plate: null,
-           big: null,
- ... (11 more removed lines; see GitHub link above)
+       static GetPlanes(UU) {
+         const oU = [];
+         for (let yU = 0; yU < 6; yU++) oU.push(new qU.b(0, 0, 0, 0));
+         return RU.GetPlanesToRef(UU, oU), oU
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L72-L78` → after: `L15-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/297.js#L15-L17) · [Before (L72-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/297.js#L72-L78)

```diff
-       receiveRound(VV) {
-         let XV = "round" === VV[0] && "starting" !== VV[5] ? performance.now() + VV[4] : 0;
-         const PV = this.round.endsAt;
-         0 !== XV && 0 !== PV && Math.abs(XV - PV) < 1e3 && (XV = PV), this.round = {
-           wire: VV,
-           endsAt: XV
-         }, "round" === VV[0] && "none" !== this.roundEnd.wire[0] && this.receiveRoundEnd(["none"]), TV.j.mZ(wV, this.round, !0)
+       static GetNearPlaneToRef(UU, oU) {
+         const yU = UU.m;
+         oU.normal.x = yU[3] + yU[2], oU.normal.y = yU[7] + yU[6], oU.normal.z = yU[11] + yU[10], oU.d = yU[15] + yU[14], oU.normalize()
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L80-L93` → after: `L19-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L19-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/297.js#L19-L21) · [Before (L80-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/297.js#L80-L93)

```diff
-       receiveSelf(VV) {
-         let [XV, PV, tV, pV, fV, IV, SV] = VV;
-         const gV = performance.now(),
-           jV = this.self.frozenEndsAt > gV;
-         this.self = {
-           reloadEndsAt: gV + XV,
-           reloadMs: Math.max(1, PV),
-           frozenEndsAt: tV > 0 ? gV + tV : 0,
-           frozenMs: tV > 0 ? jV ? this.self.frozenMs : tV : 1,
-           thawing: pV,
-           protectedEndsAt: fV > 0 ? gV + fV : 0,
-           frost: IV,
-           frostMax: Math.max(1, SV)
-         }, TV.j.mZ(nV, this.self, !0)
+       static GetFarPlaneToRef(UU, oU) {
+         const yU = UU.m;
+         oU.normal.x = yU[3] - yU[2], oU.normal.y = yU[7] - yU[6], oU.normal.z = yU[11] - yU[10], oU.d = yU[15] - yU[14], oU.normalize()
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L95-L103` → after: `L23-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L23-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/297.js#L23-L25) · [Before (L95-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/297.js#L95-L103)

```diff
-       receiveToast(VV) {
-         this.toasts = {
-           ...this.toasts,
-           [VV[0]]: {
-             wire: VV,
-             key: ++this.toastKey,
-             until: performance.now() + VV[4]
-           }
-         }, TV.j.mZ(eV, this.toasts, !0)
+       static GetLeftPlaneToRef(UU, oU) {
+         const yU = UU.m;
+         oU.normal.x = yU[3] + yU[0], oU.normal.y = yU[7] + yU[4], oU.normal.z = yU[11] + yU[8], oU.d = yU[15] + yU[12], oU.normalize()
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L105-L106` → after: `L27-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L27-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/297.js#L27-L29) · [Before (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/297.js#L105-L106)

```diff
-       receiveMarkers(VV) {
-         this.markers = VV, this.markersAt = performance.now(), TV.j.mZ(sV, this.markers, !0)
+       static GetRightPlaneToRef(UU, oU) {
+         const yU = UU.m;
+         oU.normal.x = yU[3] - yU[0], oU.normal.y = yU[7] - yU[4], oU.normal.z = yU[11] - yU[8], oU.d = yU[15] - yU[12], oU.normalize()
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L108-L114` → after: `L31-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L31-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/297.js#L31-L33) · [Before (L108-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/297.js#L108-L114)

```diff
-       receiveRoundEnd(VV) {
-         const XV = "roundEnd" === VV[0] ? performance.now() + VV[6] : 0;
-         this.roundEnd = {
-           wire: VV,
-           key: this.roundEnd.key + 1,
-           nextAt: XV
-         }, TV.j.mZ(YV, this.roundEnd, !0)
+       static GetTopPlaneToRef(UU, oU) {
+         const yU = UU.m;
+         oU.normal.x = yU[3] - yU[1], oU.normal.y = yU[7] - yU[5], oU.normal.z = yU[11] - yU[9], oU.d = yU[15] - yU[13], oU.normalize()
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L116-L123` → after: `L35-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L35-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/297.js#L35-L37) · [Before (L116-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/297.js#L116-L123)

```diff
-       receiveItem(VV) {
-         let [XV, PV, tV, pV] = VV;
-         this.item = {
-           item: XV,
-           charges: PV,
-           endsAt: performance.now() + tV,
-           ms: Math.max(1, pV)
-         }, TV.j.mZ(CV, this.item, !0)
+       static GetBottomPlaneToRef(UU, oU) {
+         const yU = UU.m;
+         oU.normal.x = yU[3] + yU[1], oU.normal.y = yU[7] + yU[5], oU.normal.z = yU[11] + yU[9], oU.d = yU[15] + yU[13], oU.normalize()
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L125-L126` → after: `L39-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/297.js#L39-L40) · [Before (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/297.js#L125-L126)

```diff
-       receiveBoard(VV) {
-         this.board = VV, TV.j.mZ(lV, this.board, !0)
+       static GetPlanesToRef(UU, oU) {
+         RU.GetNearPlaneToRef(UU, oU[0]), RU.GetFarPlaneToRef(UU, oU[1]), RU.GetLeftPlaneToRef(UU, oU[2]), RU.GetRightPlaneToRef(UU, oU[3]), RU.GetTopPlaneToRef(UU, oU[4]), RU.GetBottomPlaneToRef(UU, oU[5])
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L128-L537` → after: `L42-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L42-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/297.js#L42-L45) · [Before (L128-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/297.js#L128-L537)

```diff
-       receiveFrozenBy(VV) {
-         this.frozenBy = VV, TV.j.mZ(UV, this.frozenBy, !0)
-       }
-     }
-     var OV = PV(1452);
- 
-     function FV(VV) {
-       let {
-         className: XV
-       } = VV;
-       return (0, OV.jsx)("svg", {
-         className: XV,
-         viewBox: "-12 -12 24 24",
-         "aria-hidden": !0,
-         children: (0, OV.jsx)("g", {
-           stroke: "currentColor",
- ... (394 more removed lines; see GitHub link above)
+       static IsPointInFrustum(UU, oU) {
+         for (let yU = 0; yU < 6; yU++)
+           if (oU[yU].dotCoordinate(UU) < 0) return !1;
+         return !0
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L841-L1281` → after: `L48-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L48-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/297.js#L48-L53) · [Before (L841-L1281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/297.js#L841-L1281)

```diff
-     const JV = (0, IV.forwardRef)((function(VV, XV) {
-         let {
-           item: PV
-         } = VV;
-         const {
-           t: tV
-         } = (0, cV.F)(), {
-           Icon: pV,
-           fill: fV
-         } = dV[PV && PV in dV ? PV : "crate"];
-         return (0, OV.jsxs)("div", {
-           ref: XV,
-           className: "FortsMarker Kind-crate",
-           children: [(0, OV.jsx)("div", {
-             className: `FortsCrateBadge Fill-${fV}`,
-             children: (0, OV.jsx)(pV, {
- ... (425 more removed lines; see GitHub link above)
+   },
+   40662: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => RU
+     });
+     var qU = yU(39975);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1283-L1302` → after: `L55-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/297.js#L55-L56) · [Before (L1283-L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/297.js#L1283-L1302)

```diff
-       constructor(VV, XV, PV) {
-         this.api = VV, this.localPlayerId = XV, this.store = PV, this.markers = new Map, this.rings = new Map, this.refs = new Map, this.ringRefs = new Map, this.thaw = new Map, this.arrow = null, this.root = null, this.shownSelfFrozen = !1, this.bar = null, this.barShownPct = -1 … [truncated]
-           width: window.innerWidth,
-           height: window.innerHeight
-         }, this.target = [0, 0, 0], this.shownMarkers = null, this.shownCount = 0, this.shownFlags = new Map, this.topBarBottom = 0, this.rootFontPx = SX(), this.touch = window.matchMedia("(pointer: coarse)").matches, this.bindThawBar = VV => {
-           this.bar = VV ? {
-             root: VV,
-             fill: VV.querySelector(".FortsThawBarFill"),
-             seconds: VV.querySelector(".FortsThawBarSeconds")
-           } : null, this.barShownPct = -1
-         }, this.bindRoot = VV => {
-           this.root = VV, this.shownSelfFrozen = !1
-         }, this.bindArrow = VV => {
-           this.arrow = VV, this.shownArrowDeg = NaN
-         }, this.shownMarkerEls = new Map, this.shownEdgeDeg = new Map, this.edgePlaced = [], this.screenPlaced = [], this.AY = () => {
-           this.viewport = {
- ... (4 more removed lines; see GitHub link above)
+       constructor(UU, oU, yU, RU) {
+         this.normal = new qU.q(UU, oU, yU), this.d = RU
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1304-L1312` → after: `L58-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/297.js#L58-L59) · [Before (L1304-L1312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/297.js#L1304-L1312)

```diff
-       bindMarker(VV) {
-         let XV = this.refs.get(VV);
-         return XV || (XV = XV => {
-           this.shownFlags.delete(VV), this.shownEdgeDeg.delete(VV), XV ? this.markers.set(VV, {
-             marker: XV,
-             meter: XV.querySelector(".FortsThawMeterFill"),
-             seconds: XV.querySelector(".FortsThawSeconds")
-           }) : this.markers.delete(VV)
-         }, this.refs.set(VV, XV)), XV
+       LVU() {
+         return [this.normal.x, this.normal.y, this.normal.z, this.d]
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1314-L1321` → after: `L61-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/297.js#L61-L62) · [Before (L1314-L1321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/297.js#L1314-L1321)

```diff
-       bindRing(VV) {
-         let XV = this.ringRefs.get(VV);
-         return XV || (XV = XV => {
-           XV ? this.rings.set(VV, {
-             group: XV,
-             paths: [...XV.querySelectorAll("path")]
-           }) : this.rings.delete(VV)
-         }, this.ringRefs.set(VV, XV)), XV
+       clone() {
+         return new RU(this.normal.x, this.normal.y, this.normal.z, this.d)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1323-L1324` → after: `L64-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/297.js#L64-L65) · [Before (L1323-L1324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/297.js#L1323-L1324)

```diff
-       setTopBarBottom(VV) {
-         this.topBarBottom = VV
+       getClassName() {
+         return "Plane"
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1326-L1327` → after: `L67-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/297.js#L67-L69) · [Before (L1326-L1327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/297.js#L1326-L1327)

```diff
-       refreshRootFont() {
-         this.rootFontPx = SX()
+       getHashCode() {
+         let UU = this.normal.getHashCode();
+         return UU = 397 * UU ^ this.d, UU
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1329-L1387` → after: `L71-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L71-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/297.js#L71-L72) · [Before (L1329-L1387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/297.js#L1329-L1387)

```diff
-       frame(VV) {
-         const XV = (50 - VV.screenBandPct.y) / 100 * this.viewport.height,
-           PV = {
-             x: 30,
-             top: Math.max(30, this.topBarBottom + 22),
-             bottom: 22 + XV
-           },
-           pV = this.api.checkValid(this.localPlayerId) ? this.api.jU(this.localPlayerId) : null,
-           fV = performance.now(),
-           IV = this.store.self.frozenEndsAt > fV;
-         this.root && IV !== this.shownSelfFrozen && (this.shownSelfFrozen = IV, this.root.classList.toggle("SelfFrozen", IV)), this.shownMarkers !== this.store.markers && (this.shownMarkers = this.store.markers, this.keepThawFor(this.store.markers.filter((VV => {
-           let [XV] = VV;
-           return "frozenFriend" === XV
-         })).length));
-         let SV = -1;
-         this.edgePlaced.length = 0, this.screenPlaced.length = 0;
- ... (43 more removed lines; see GitHub link above)
+       normalize() {
+         const UU = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1389-L1467` → after: `L74-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L74-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/297.js#L74-L129) · [Before (L1389-L1467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/297.js#L1389-L1467)

```diff
-         var jV;
-         (fV && (gV = tV + (IV - this.store.markersAt) / pV * 100), PV && (gV = Math.max(gV, (IV - SV.enteredAt) / pV * 100)), gV = PV || fV ? Math.min(100, Math.max(gV, SV.shownPct)) : 0, PV !== SV.inRange && (SV.inRange = PV, XV.marker.classList.toggle("InRange", PV)), Math.roun … [truncated]
-         SV.shownPct = gV;
-         const ZV = gX(gV);
-         return XV.seconds && ZV !== SV.seconds && (SV.seconds = ZV, XV.seconds.textContent = ZV), gV
-       }
-       showFlags(VV, XV, PV, tV) {
-         const pV = (PV ? 1 : 0) | (tV ? 2 : 0);
-         this.shownFlags.get(VV) === pV && this.shownMarkerEls.get(VV) === XV || (this.shownFlags.set(VV, pV), this.shownMarkerEls.set(VV, XV), XV.classList.toggle("AtEdge", PV), XV.classList.toggle("NearCentre", tV))
-       }
-       spreadOnScreen(VV) {
-         const {
-           width: XV,
-           height: PV
-         } = this.viewport;
-         for (let tV = 0; tV < 4; tV++) {
- ... (63 more removed lines; see GitHub link above)
+         return 0 !== UU && (oU = 1 / UU), this.normal.x *= oU, this.normal.y *= oU, this.normal.z *= oU, this.d *= oU, this
+       }
+       transform(UU) {
+         const oU = RU._TmpMatrix;
+         UU.invertToRef(oU);
+         const yU = oU.m,
+           qU = this.normal.x,
+           DU = this.normal.y,
+           VU = this.normal.z,
+           kU = this.d,
+           MU = qU * yU[0] + DU * yU[1] + VU * yU[2] + kU * yU[3],
+           ZU = qU * yU[4] + DU * yU[5] + VU * yU[6] + kU * yU[7],
+           nU = qU * yU[8] + DU * yU[9] + VU * yU[10] + kU * yU[11],
+           TU = qU * yU[12] + DU * yU[13] + VU * yU[14] + kU * yU[15];
+         return new RU(MU, ZU, nU, TU)
+       }
+ ... (40 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1470-L1472` → after: `L132-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L132-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/297.js#L132-L141) · [Before (L1470-L1472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/297.js#L1470-L1472)

```diff
-     const SX = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
-       gX = VV => `${Math.max(0,(100-VV)/100*1.5).toFixed(1)}s`,
-       jX = "FortsHudActive";
+     RU._TmpMatrix = qU.e.Identity()
+   },
+   41678: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => DU
+     });
+     var qU = yU(41680);
+     const RU = (UU, oU, yU) => UU ? UU.getClassName && "Mesh" === UU.getClassName() ? null : !UU.getClassName || "SubMesh" !== UU.getClassName() && "PhysicsBody" !== UU.getClassName() ? UU.clone ? UU.clone() : Array.isArray(UU) ? UU.slice() : yU && "object" === typeof UU ? {
+       ...UU
+     } : null : UU.clone(oU) : null;
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1474-L1526` → after: `L143-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L143-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/297.js#L143-L173) · [Before (L1474-L1526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/297.js#L1474-L1526)

```diff
-       constructor(VV, XV, PV) {
-         this.api = VV, this.localPlayerId = XV, this.store = PV, this.element = null, this.frostElement = null, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.timers = new Map, this.bindElement = VV => {
-           this.element = VV, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null
-         }, this.bindFrost = VV => {
-           this.frostElement = VV
-         }, document.body.classList.add(jX)
-       }
-       frame() {
-         const VV = this.element;
-         if (!VV) return;
-         const XV = performance.now(),
-           {
-             reloadEndsAt: PV,
-             reloadMs: tV,
-             frozenEndsAt: pV
-           } = this.store.self,
- ... (37 more removed lines; see GitHub link above)
+       static DeepCopy(UU, oU, yU, DU) {
+         let VU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+         const kU = function(UU) {
+           const oU = [];
+           do {
+             const yU = Object.getOwnPropertyNames(UU);
+             for (const UU of yU) - 1 === oU.indexOf(UU) && oU.push(UU)
+           } while (UU = Object.getPrototypeOf(UU));
+           return oU
+         }(UU);
+         for (const ZU of kU) {
+           if ("_" === ZU[0] && (!DU || -1 === DU.indexOf(ZU))) continue;
+           if (ZU.endsWith("Observable")) continue;
+           if (yU && -1 !== yU.indexOf(ZU)) continue;
+           const kU = UU[ZU],
+             nU = typeof kU;
+ ... (15 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1529-L1601` → after: `L176-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L176-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/297.js#L176-L182) · [Before (L1529-L1601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/297.js#L1529-L1601)

```diff
-     var cX = PV(3333),
-       bX = PV(112);
-     const kX = [22, 7, 22],
-       LX = [6, 8],
-       TX = .35,
-       wX = 1 / .6,
-       nX = {
-         light: 30,
-         heavy: 120
-       },
-       eX = {
-         light: 12,
-         heavy: 50
-       };
-     class sX {
-       constructor(VV) {
- ... (57 more removed lines; see GitHub link above)
+   },
+   40832: (UU, oU, yU) => {
+     function qU() {
+       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (UU => {
+         const oU = 16 * Math.random() | 0;
+         return ("x" === UU ? oU : 3 & oU | 8).toString(16)
+       }))
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1604-L1702` → after: `L193-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L193-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/297.js#L193-L241) · [Before (L1604-L1702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/297.js#L1604-L1702)

```diff
-       constructor(VV) {
-         this.api = VV, this.root = document.createElement("div"), this.splats = [], this.target = [0, 0, 0], this.root.className = "FortsSplats", document.body.append(this.root)
-       }
-       add(VV, XV, PV) {
-         const tV = document.createElement("div");
-         tV.className = PV ? "FortsSplat Froze" : "FortsSplat", tV.hidden = !0;
-         for (let pV = 0; pV < 8; pV++) {
-           const VV = document.createElement("i");
-           VV.style.rotate = 45 * pV + "deg", tV.append(VV)
-         }
-         if (PV) {
-           const VV = document.createElement("b");
-           VV.textContent = "FROZEN!", tV.append(VV)
-         }
-         this.root.append(tV), this.splats.push({
-           element: tV,
- ... (83 more removed lines; see GitHub link above)
+       static _CheckLimit(UU, oU) {
+         let yU = qU._LogLimitOutputs[UU];
+         return yU ? yU.current++ : (yU = {
+           limit: oU,
+           current: 1
+         }, qU._LogLimitOutputs[UU] = yU), yU.current <= yU.limit
+       }
+       static _GenerateLimitMessage(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         const yU = qU._LogLimitOutputs[UU];
+         if (!yU || !qU.MessageLimitReached) return;
+         const RU = this._Levels[oU];
+         yU.current === yU.limit && qU[RU.name](qU.MessageLimitReached.replace(/%LIMIT%/g, "" + yU.limit).replace(/%TYPE%/g, RU.name ?? ""))
+       }
+       static _AddLogEntry(UU) {
+         qU._LogCache = UU + qU._LogCache, qU.OnNewCacheEntry && qU.OnNewCacheEntry(UU)
+ ... (33 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/298.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/298.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/298.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/298.js#L2)

```diff
- export const ids = [298];
+ export const ids = [297, 298];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L4` → after: `L4-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L4-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/298.js#L4-L195) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/298.js#L4)

```diff
-   42849: (VV, XV, PV) => {
+   66768: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       RegisterShaderMaterial: () => qU.e,
+       ShaderMaterial: () => qU.x,
+       ShaderMaterialCreateFromSnippetAsync: () => qU.i,
+       ShaderMaterialParse: () => qU.u,
+       ShaderMaterialParseFromFileAsync: () => qU.m,
+       ShaderMaterialParseFromSnippetAsync: () => qU.q
+     });
+     var qU = yU(43849);
+     (0, qU.e)()
+   },
+   40653: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => RU
+     });
+ ... (176 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L7-L83` → after: `L198-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L198-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/298.js#L198-L253) · [Before (L7-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/298.js#L7-L83)

```diff
-     });
-     var tV = PV(6045);
-     const pV = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail"];
- 
-     function fV(VV) {
-       return new Promise(((XV, PV) => {
-         VV.onsuccess = () => {
-           XV(VV.result)
-         }, VV.onerror = () => {
-           PV(VV.error)
-         }
-       }))
-     }
- 
-     function IV(VV) {
-       return new Promise(((XV, PV) => {
- ... (61 more removed lines; see GitHub link above)
+     })
+   },
+   41680: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => qU
+     });
+     class qU {
+       static _CheckLimit(UU, oU) {
+         let yU = qU._LogLimitOutputs[UU];
+         return yU ? yU.current++ : (yU = {
+           limit: oU,
+           current: 1
+         }, qU._LogLimitOutputs[UU] = yU), yU.current <= yU.limit
+       }
+       static _GenerateLimitMessage(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+ ... (40 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L85-L785` → after: `L255-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L255-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/298.js#L255-L269) · [Before (L85-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/298.js#L85-L785)

```diff
-         }))
-       }
-       removeVideoChunks(VV, XV) {
-         this.write(["videoChunks"], (PV => {
-           PV.objectStore("videoChunks").delete(gV(VV, XV))
-         }))
-       }
-       removeVideo(VV, XV) {
-         this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (PV => {
-           PV.objectStore("videoHeaders").delete([VV, XV]), PV.objectStore("videoChunks").delete(gV(VV, XV)), PV.objectStore("videoSequences").delete([VV, XV]), PV.objectStore("videoProgress").delete([VV, XV])
-         }))
-       }
-       putTelemetry(VV) {
-         this.write(["telemetry"], (XV => {
-           XV.objectStore("telemetry").put(VV)
-         }))
- ... (685 more removed lines; see GitHub link above)
+       }
+     }
+     qU.NoneLogLevel = 0, qU.MessageLogLevel = 1, qU.WarningLogLevel = 2, qU.ErrorLogLevel = 4, qU.AllLogLevel = 7, qU.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", qU._LogCache = "", qU._LogLimitOutputs = {}, qU._Levels =  … [truncated]
+       color: "white",
+       logFunc: console.log,
+       name: "Log"
+     }, {
+       color: "orange",
+       logFunc: console.warn,
+       name: "Warn"
+     }, {}, {
+       color: "red",
+       logFunc: console.error,
+       name: "Error"
+     }], qU.errorsCount = 0, qU.Log = qU._LogEnabled.bind(qU, qU.MessageLogLevel), qU.Warn = qU._LogEnabled.bind(qU, qU.WarningLogLevel), qU.Error = qU._LogEnabled.bind(qU, qU.ErrorLogLevel)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/299.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/299.js` (485 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L4)

```diff
-   42875: (VV, XV, PV) => {
+   41451: (UU, oU, yU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L7` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L8-L11) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L7)

```diff
-       i: () => Rk
+       f: () => MU,
+       i: () => nU,
+       j: () => TU,
+       n: () => ZU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L9-L131` → after: `L13-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L13-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L13-L15) · [Before (L9-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L9-L131)

```diff
-     const tV = "0.9.4",
-       pV = {
-         DEBUG: !1,
-         LIB_VERSION: "1.438.7",
-         LIB_NAME: "web",
-         JS_SDK_VERSION: tV
-       };
-     var fV = pV;
-     const IV = "$early_access_features",
-       SV = "$active_feature_flags",
-       gV = "$feature_flag_details",
-       jV = "$feature_flag_errors",
-       ZV = "$feature_flag_evaluated_at",
-       cV = "$feature_flag_request_id",
-       bV = "$minimal_flag_called_events",
-       kV = "$enabled_feature_flags",
- ... (107 more removed lines; see GitHub link above)
+     const qU = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
+       RU = [0, 1, 2, 0, 2, 3],
+       DU = [4, 5];
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L133-L134` → after: `L17-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L17-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L17-L18) · [Before (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L133-L134)

```diff
-     function bP(VV, XV) {
-       return -1 !== VV.indexOf(XV)
+     function VU(UU, oU, yU, qU, RU) {
+       for (let VU = 0; VU < 6; VU++) DU.includes(VU) === RU && hU(UU, oU, yU, qU, VU)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L143-L161` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L21-L22) · [Before (L143-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L143-L161)

```diff
-     function TP(VV) {
-       var XV;
-       const PV = [];
-       return null !== (XV = JSON.stringify(VV, (function(VV, XV) {
-         if ("bigint" == typeof XV) return XV.toString();
-         if ("function" != typeof XV && "symbol" != typeof XV) {
-           if (XV instanceof Error) return {
-             name: XV.name,
-             message: XV.message,
-             stack: XV.stack
-           };
-           if (XV && "object" == typeof XV) {
-             for (; PV.length > 0 && PV[PV.length - 1] !== this;) PV.pop();
-             if (PV.includes(XV)) return "[Circular]";
-             PV.push(XV)
-           }
- ... (3 more removed lines; see GitHub link above)
+     function kU(UU, oU, yU, qU) {
+       for (let RU = 0; RU < 6; RU++) hU(UU, oU, yU, qU, RU)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L190-L191` → after: `L25-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L25-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L25-L41) · [Before (L190-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L190-L191)

```diff
-     function zP(VV) {
-       return null === VV || "object" != typeof VV
+     function MU(UU, oU, yU, DU, VU) {
+       for (let kU = 0; kU < 6; kU++)
+         for (const MU of [0, 1]) {
+           const [ZU, nU, TU] = [MU + 2, MU + 1, (MU + 3) % 4], hU = UU.length / 3;
+           for (const [oU, RU] of [
+               [MU, nU],
+               [ZU, nU],
+               [ZU, TU],
+               [MU, TU]
+             ])
+             for (let MU = 0; MU < 3; MU++) {
+               const ZU = qU[3 * (4 * kU + oU) + MU],
+                 nU = qU[3 * (4 * kU + RU) + MU];
+               UU.push((ZU + (nU - ZU) * VU) * DU / 2 + yU[MU])
+             }
+           for (const UU of RU) oU.push(hU + UU)
+ ... (1 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L194-L195` → after: `L44-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L44-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L44-L58) · [Before (L194-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L194-L195)

```diff
-     function uP(VV, XV) {
-       return {}.toString.call(VV) === `[object ${XV}]`
+     function ZU(UU, oU, yU) {
+       const qU = [oU[0] - UU[0], oU[1] - UU[1], oU[2] - UU[2]],
+         RU = [(UU[0] + oU[0]) / 2, (UU[1] + oU[1]) / 2, (UU[2] + oU[2]) / 2],
+         DU = [];
+       for (let VU = 0; VU < 3; VU++) {
+         const kU = (VU + 1) % 3,
+           MU = (VU + 2) % 3;
+         for (const ZU of [UU[kU], oU[kU]])
+           for (const nU of [UU[MU], oU[MU]]) {
+             const UU = [0, 0, 0],
+               oU = [yU, yU, yU];
+             UU[VU] = RU[VU], oU[VU] = qU[VU] + yU, UU[kU] = ZU, UU[MU] = nU, DU.push([UU, oU])
+           }
+       }
+       return DU
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L198-L208` → after: `L61-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L61-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L61-L69) · [Before (L198-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L198-L208)

```diff
-     function vP(VV) {
-       switch ({}.toString.call(VV)) {
-         case "[object Error]":
-         case "[object Exception]":
-         case "[object DOMException]":
-         case "[object DOMError]":
-         case "[object WebAssembly.Exception]":
-           return !0;
-         default:
-           return BP(VV, Error)
-       }
+     function nU(UU, oU, yU) {
+       const qU = oU[0][0],
+         RU = [],
+         DU = [];
+       for (const [VU, MU] of oU) kU(RU, DU, [VU[0] - qU[0], VU[1] - qU[1], VU[2] - qU[2]], MU);
+       return UU.createGameMesh({
+         positions: RU,
+         indices: DU
+       }, yU, qU)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L211-L212` → after: `L72-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L72-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L72-L79) · [Before (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L211-L212)

```diff
-     function DP(VV) {
-       return "u" > typeof Event && BP(VV, Event)
+     function TU(UU, oU, yU, qU) {
+       const RU = [],
+         DU = [];
+       for (const [VU, MU, ZU, nU, TU, hU] of oU) kU(RU, DU, [nU + .5, TU + .5, hU + .5], [VU, MU, ZU]);
+       return UU.createGameMesh({
+         positions: RU,
+         indices: DU
+       }, yU, qU)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L215-L220` → after: `L82-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L82-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L82-L86) · [Before (L215-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L215-L220)

```diff
-     function BP(VV, XV) {
-       try {
-         return VV instanceof XV
-       } catch (VV) {
-         return !1
-       }
+     function hU(UU, oU, yU, DU, VU) {
+       let [kU, MU, ZU] = yU, [nU, TU, hU] = DU;
+       const PU = UU.length / 3;
+       for (let RU = 4 * VU; RU < 4 * VU + 4; RU++) UU.push(qU[3 * RU] * nU / 2 + kU, qU[3 * RU + 1] * TU / 2 + MU, qU[3 * RU + 2] * hU / 2 + ZU);
+       for (const qU of RU) oU.push(PU + qU)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L222-L224` → after: `L88-L552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L88-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L88-L552) · [Before (L222-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L222-L224)

```diff
-     const QP = [!0, "true", 1, "1", "yes"],
-       oP = VV => bP(QP, VV),
-       hP = [!1, "false", 0, "0", "no"];
+   },
+   41402: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       default: () => Iw
+     });
+     var qU = yU(68);
+     const RU = [{
+         nameKey: "tierBurner",
+         cost: [],
+         islandRadius: 11.5,
+         machineAllowance: 16,
+         beltAllowance: 64,
+         newDeposits: [],
+         unlocks: [],
+         reward: null
+       }, {
+ ... (449 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L226-L233` → after: `L554-L555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L554-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L554-L555) · [Before (L226-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L226-L233)

```diff
-     function qP(VV, XV, PV, tV, pV, fV, IV) {
-       try {
-         var SV = VV[fV](IV),
-           gV = SV.value
-       } catch (VV) {
-         return void PV(VV)
-       }
-       SV.done ? XV(gV) : Promise.resolve(gV).then(tV, pV)
+     function kU() {
+       return VU
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L237-L252` → after: `L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L559) · [Before (L237-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L237-L252)

```diff
-       return function() {
-         var XV = this,
-           PV = arguments;
-         return new Promise((function(tV, pV) {
-           var fV = VV.apply(XV, PV);
- 
-           function IV(VV) {
-             qP(fV, tV, pV, IV, SV, "next", VV)
-           }
- 
-           function SV(VV) {
-             qP(fV, tV, pV, IV, SV, "throw", VV)
-           }
-           IV(void 0)
-         }))
-       }
+       VU = UU
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L254-L272` → after: `L561-L567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L561-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L561-L567) · [Before (L254-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L254-L272)

```diff
-     const JP = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatal … [truncated]
-       NP = new Map,
-       RP = function(VV) {
-         let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
-         if (!VV) return !1;
-         const PV = function(VV, XV) {
-             let PV = "";
-             for (let tV = 0; XV.length > tV; tV++) {
-               const VV = XV[tV];
-               PV += VV.length + ":" + VV
-             }
-             return VV.length + ":" + VV + "|" + XV.length + ":" + PV
-           }(VV, XV),
-           tV = NP.get(PV);
-         if (void 0 !== tV) return tV;
-         const pV = VV.toLowerCase(),
- ... (3 more removed lines; see GitHub link above)
+     const ZU = {
+       11: "uraniumLine",
+       12: "centrifuge",
+       13: "reactorOnline",
+       14: "cryoCoolant",
+       15: "moreLasers"
+     };
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L274-L275` → after: `L569-L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L569-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L569-L570) · [Before (L274-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L274-L275)

```diff
-     function MP(VV, XV, PV, tV, pV) {
-       return XV > PV && (tV.warn("min cannot be greater than max."), XV = PV), rP(VV) ? VV > PV ? (tV.warn(" cannot be  greater than max: " + PV + ". Using max value instead."), PV) : XV > VV ? (tV.warn(" cannot be less than min: " + XV + ". Using min value instead."), XV) : VV : … [truncated]
+     function nU() {
+       return VU ? RU.length : DU
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L477-L486` → after: `L574-L575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L574-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L574-L575) · [Before (L477-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L477-L486)

```diff
-       let XV = "";
-       for (let PV = 0; VV.length > PV; PV++) {
-         const tV = VV.charCodeAt(PV);
-         if (55296 > tV || tV > 56319) XV += 56320 > tV || tV > 57343 ? VV[PV] : "\ufffd";
-         else {
-           const tV = VV.charCodeAt(PV + 1);
-           56320 > tV || tV > 57343 ? XV += "\ufffd" : (XV += VV[PV] + VV[PV + 1], PV++)
-         }
-       }
-       return XV
+       var oU, yU;
+       return null !== (oU = null === (yU = RU[UU - 1]) || void 0 === yU ? void 0 : yU.reactorTier) && void 0 !== oU ? oU : 0
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L490-L511` → after: `L579-L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L579-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L579-L580) · [Before (L490-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L490-L511)

```diff
-       if (!XV) return VV;
-       let PV = [];
-       try {
-         PV = Object.keys(XV)
-       } catch (VV) {
-         PV = []
-       }
-       for (const tV of PV) {
-         let PV;
-         try {
-           PV = XV[tV]
-         } catch (VV) {
-           PV = tp
-         }
-         Object.defineProperty(VV, tV, {
-           value: PV,
- ... (6 more removed lines; see GitHub link above)
+       let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : TU(UU) > 0;
+       return yU && !VU ? "hidden" : UU <= oU ? "open" : yU ? oU < 5 ? "hidden" : oU < DU ? "teaser" : "locked" : "locked"
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L545-L546` → after: `L584-L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L584-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L584-L594) · [Before (L545-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L545-L546)

```diff
-       return "string" == typeof(PV = VV) && gp.test(PV) ? VV : XV();
-       var PV
+       let yU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+       const {
+         kind: qU,
+         n: RU
+       } = CU(UU);
+       return {
+         key: oU[qU],
+         params: {
+           [qU]: yU ? String(RU) : RU
+         }
+       }
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L550-L559` → after: `L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L603) · [Before (L550-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L550-L559)

```diff
-       const PV = new Error(XV);
-       try {
-         Object.defineProperty(PV, "name", {
-           value: VV,
-           writable: !0,
-           enumerable: !0,
-           configurable: !0
-         })
-       } catch (VV) {}
-       return PV
+       return TU(UU) > 0 && oU < DU
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L563` → after: `L607-L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L607-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L607-L624) · [Before (L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L563)

```diff
-       return VV ? VV.split("#")[0] : VV
+       const oU = TU(UU);
+       if (oU > 0) return {
+         kind: "atomic",
+         n: oU,
+         short: `A${oU}`
+       };
+       const yU = function(UU) {
+         return UU >= 6 && UU <= 10 ? UU - 6 + 1 : 0
+       }(UU);
+       return yU > 0 ? {
+         kind: "stage",
+         n: yU,
+         short: `S${yU}`
+       } : {
+         kind: "tier",
+         n: UU,
+ ... (2 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L567-L571` → after: `L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L628) · [Before (L567-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L567-L571)

```diff
-       try {
-         return VV()
-       } catch (VV) {
-         return
-       }
+       return RU[Math.max(1, Math.min(UU, RU.length)) - 1]
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L575-L576` → after: `L632-L635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L632-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L632-L635) · [Before (L575-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L575-L576)

```diff
-       const PV = setTimeout(VV, XV);
-       return null != PV && PV.unref && (null == PV || PV.unref()), PV
+       return UU < oU ? function(UU) {
+         var oU;
+         return null !== (oU = RU[UU]) && void 0 !== oU ? oU : null
+       }(UU) : null
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L579-L580` → after: `L639-L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L639-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L639-L641) · [Before (L579-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L579-L580)

```diff
-     function Lp(VV, XV, PV) {
-       return Tp.apply(this, arguments)
+     function eU(UU) {
+       var oU;
+       return null !== (oU = UU.baf2CoreOpen) && void 0 !== oU ? oU : DU
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L583-L599` → after: `L645-L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L645-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L645-L646) · [Before (L583-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L583-L599)

```diff
-     function Tp() {
-       return (Tp = GP((function*(VV, XV, PV) {
-         let tV;
-         try {
-           return yield Promise.race([VV, new Promise(((VV, pV) => {
-             tV = kp((() => {
-               try {
-                 null == PV || PV(), VV()
-               } catch (VV) {
-                 pV(VV)
-               }
-             }), XV)
-           }))])
-         } finally {
-           clearTimeout(tV)
-         }
- ... (1 more removed lines; see GitHub link above)
+     function sU(UU) {
+       return lU.includes(UU)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L603-L607` → after: `L653-L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L653-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L653-L654) · [Before (L603-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L603-L607)

```diff
-       return wp = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
-         return typeof VV
-       } : function(VV) {
-         return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
-       }, wp(VV)
+       var oU;
+       return null !== (oU = aU[UU]) && void 0 !== oU ? oU : ["Workbench"]
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L610-L628` → after: `L657-L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L657-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L657-L665) · [Before (L610-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L610-L628)

```diff
-     function np(VV, XV, PV) {
-       return (XV = function(VV) {
-         var XV = function(VV) {
-           if ("object" != wp(VV) || !VV) return VV;
-           var XV = VV[Symbol.toPrimitive];
-           if (void 0 !== XV) {
-             var PV = XV.call(VV, "string");
-             if ("object" != wp(PV)) return PV;
-             throw new TypeError("@@toPrimitive must return a primitive value.")
-           }
-           return String(VV)
-         }(VV);
-         return "symbol" == wp(XV) ? XV : XV + ""
-       }(XV)) in VV ? Object.defineProperty(VV, XV, {
-         value: PV,
-         enumerable: !0,
- ... (3 more removed lines; see GitHub link above)
+     function JU(UU) {
+       return OU(UU)[0]
+     }
+     RU.slice(1).map(((UU, oU) => `Core Tier ${oU+2}`));
+     var GU = yU(11120);
+     const YU = ["on", "hud", "off"];
+ 
+     function QU(UU) {
+       return "on" === UU
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L632-L637` → after: `L670-L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L670-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L670-L674) · [Before (L632-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L632-L637)

```diff
-       var PV = Object.keys(VV);
-       if (Object.getOwnPropertySymbols) {
-         var tV = Object.getOwnPropertySymbols(VV);
-         XV && (tV = tV.filter((function(XV) {
-           return Object.getOwnPropertyDescriptor(VV, XV).enumerable
-         }))), PV.push.apply(PV, tV)
+       for (var yU = arguments.length, qU = new Array(yU > 2 ? yU - 2 : 0), RU = 2; RU < yU; RU++) qU[RU - 2] = arguments[RU];
+       return {
+         baf2RxAt: [UU[0], UU[1], UU[2]],
+         baf2RxVerb: oU,
+         baf2RxArgs: qU
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L643-L649` → after: `L709-L716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L709-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L709-L716) · [Before (L643-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L643-L649)

```diff
-       for (var XV = 1; arguments.length > XV; XV++) {
-         var PV = null != arguments[XV] ? arguments[XV] : {};
-         XV % 2 ? ep(Object(PV), !0).forEach((function(XV) {
-           np(VV, XV, PV[XV])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(PV)) : ep(Object(PV)).forEach((function(XV) {
-           Object.defineProperty(VV, XV, Object.getOwnPropertyDescriptor(PV, XV))
-         }))
+       return `lifeform:${(0,BU.Pe)(UU)}`
+     }
+ 
+     function cU(UU) {
+       if (!UU) return null;
+       if (UU.startsWith(XU)) {
+         const oU = UU.slice(6);
+         return dU.includes(oU) ? oU : null
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L651` → after: `L718-L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L718-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L718-L722) · [Before (L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L651)

```diff
-       return VV
+       if (UU.endsWith(EU)) {
+         const oU = UU.slice(0, -14);
+         return void 0 !== SU[oU] ? oU : null
+       }
+       return null
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L656-L684` → after: `L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L726) · [Before (L656-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L656-L684)

```diff
-       var XV;
-       const PV = globalThis._posthogChunkIds,
-         tV = globalThis._debugIds;
-       if (!PV && !tV) return;
-       const pV = PV ? Object.keys(PV) : [],
-         fV = tV ? Object.keys(tV) : [];
-       if (lp && Op(PV, pV, Up) && Op(tV, fV, Cp)) return lp;
-       Up = PV ? sp({}, PV) : void 0, Cp = tV ? sp({}, tV) : void 0, lp = {}, null !== (XV = Yp) && void 0 !== XV || (Yp = {});
-       const IV = (XV, PV) => {
-         for (const pV of XV) {
-           const XV = PV[pV];
-           if (!XV) continue;
-           const fV = null == Yp ? void 0 : Yp[pV];
-           if (fV) {
-             lp[fV] = XV;
-             continue
- ... (13 more removed lines; see GitHub link above)
+       return !0 === UU.mobFarm
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L687-L688` → after: `L729-L730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L729-L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L729-L730) · [Before (L687-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L687-L688)

```diff
-     function Op(VV, XV, PV) {
-       return VV && PV ? XV.length === Object.keys(PV).length && XV.every((XV => VV[XV] === PV[XV])) : VV === PV
+     function fU(UU, oU) {
+       return uU[SU[oU]] * UU.opMs / 1e3
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L690-L707` → after: `L732-L767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L732-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L732-L767) · [Before (L690-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L690-L707)

```diff
-     var Fp = class {
-       constructor(VV, XV) {
-         let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
-         this.coercers = VV, this.stackParser = XV, this.modifiers = PV
-       }
-       buildFromUnknown(VV) {
-         let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-         const PV = XV && XV.mechanism || {
-             handled: !0,
-             type: "generic"
-           },
-           tV = this.buildCoercingContext(PV, XV, 0).apply(VV),
-           pV = this.buildParsingContext(XV),
-           fV = this.parseStacktrace(tV, pV);
-         return {
-           $exception_list: this.convertToExceptionList(fV, PV),
- ... (2 more removed lines; see GitHub link above)
+     const Uo = new Map;
+     const oo = "baf2IslandsRequest",
+       yo = "baf2CoopRequest";
+ 
+     function qo(UU) {
+       const oU = RU.findIndex((oU => oU.unlocks.includes(UU)));
+       return oU < 0 ? 1 : oU + 1
+     }
+ 
+     function Ro(UU) {
+       return Math.floor(UU).toLocaleString("en-US")
+     }
+     var Do = yU(41364);
+     const Vo = "baf2TerminalRequest";
+ 
+     function ko(UU, oU) {
+ ... (20 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L709-L714` → after: `L769-L805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L769-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L769-L805) · [Before (L709-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L709-L714)

```diff
-       modifyFrames(VV) {
-         var XV = this;
-         return GP((function*() {
-           for (const PV of VV) PV.stacktrace && PV.stacktrace.frames && sP(PV.stacktrace.frames) && (PV.stacktrace.frames = yield XV.applyModifiers(PV.stacktrace.frames));
-           return VV
-         }))()
+     }
+     const To = "baf2ColRequest",
+       ho = [{
+         item: "Raw Voltite",
+         chance: .55
+       }, {
+         item: "Raw Gold",
+         chance: .43
+       }, {
+         item: "Diamond",
+         chance: .02
+       }],
+       Po = [{
+         item: "Raw Voltite",
+         chance: .545
+       }, {
+ ... (21 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L716-L717` → after: `L807-L811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L807-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L807-L811) · [Before (L716-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L716-L717)

```diff
-       coerceFallback(VV) {
-         var XV;
+     }
+     const wo = ["Burner Drill", "Crusher", "Smelter", "Generator", "Press", "Wire Mill", "Alloy Kiln", "Electric Drill", "Assembler", "Tree Cutter", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Crystal Vat", "Recycler", "Crop Harvester", "Condenser", "Centrifuge", "Sy … [truncated]
+       Ko = ["Raw Porkchop", "Raw Beef", "Raw Mutton", "Raw Venison"],
+       Fo = ["Cooked Porkchop", "Steak", "Cooked Mutton", "Cooked Venison"],
+       eo = function(UU, oU) {
```
