# Changed — Bundle Modifications Report (Part 019 / 090)

- **Updated at**: `2026-12-04T01:06 JST`
- **Part**: `19 / 90` (**300** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 018](part-018.md) · [Part 020 →](part-020.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/268.js` (rnibpp.06cc369f → gn1nl.b9ab5dee · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/268.js` (64 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813)

#### 11. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L64-L66` → after: `L130-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L130-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/268.js#L130-L301) · [Before (L64-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/268.js#L64-L66)

```diff
-       var oU, yU;
-       const qU = (0, DU.j)();
-       return qU ? null === (oU = (0, RU.e)(qU.api, UU[0], UU[1], UU[2])) || void 0 === oU || null === (yU = oU.persisted) || void 0 === yU ? void 0 : yU.shared : void 0
+       const uU = (0, tU.p)();
+       uU.catch((() => {}));
+       let aU = null;
+       return {
+         glbUrl: UU,
+         lifeformAtlasUrl: async UU => (await uU).lifeformAtlasUrl(UU),
+         armourAtlasUrl: async () => (await FU.e(259).then((() => FU(36979)))).armourAtlasUrl,
+         capeUrl: async UU => (await uU).capeUrl(UU),
+         attachmentImageUrl: async UU => (await uU).attachmentImageUrl(UU),
+         blockImageUrl: async UU => (await uU).blockImageUrl(UU),
+         groupAtlasUrl: async UU => (await uU).groupAtlasUrl(UU),
+         particleTextureUrl: async UU => (await uU).particleTextureUrl(UU),
+         particleItemUrl: async UU => (aU ??= FU.e(49).then((() => FU(57720))).catch((UU => {
+           throw aU = null, UU
+         })), (await aU).particleItemUrl(UU))
+       }
+ ... (156 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L70` → after: `L305-L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L305-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/268.js#L305-L310) · [Before (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/268.js#L70)

```diff
-       return `${UU[0]},${UU[1]},${UU[2]}`
+       let {
+         kind: uU,
+         index: FU,
+         word: tU
+       } = UU;
+       return `${uU}:${FU}:${tU}`
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L76` → after: `L313-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L313-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/268.js#L313-L316) · [Before (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/268.js#L76)

```diff
-     function mU() {
+     function qU(UU, uU) {
+       if (null === UU) throw new gU.d("fetch", `no URL for image ${bU(uU)}`, {
+         cause: null
+       });
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L80-L98` → after: `L320-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L320-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/268.js#L320-L324) · [Before (L80-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/268.js#L80-L98)

```diff
-     function CU(UU) {
-       const oU = null !== PU && PU.key === TU(UU.pos) ? PU.type : null;
-       if (null === oU) return UU;
-       let yU = null;
-       if ("Iron" === oU) {
-         const {
-           cachedPasskey: oU,
-           ...qU
-         } = wU(UU.pos);
-         yU = {
-           zV: null !== oU && void 0 !== oU ? oU : [0, 0, 0, 0],
-           ...qU
-         }
-       }
-       return {
-         ...UU,
- ... (3 more removed lines; see GitHub link above)
+     function CU(UU, uU, FU) {
+       var tU, aU, gU;
+       const pU = new Uint8Array(16),
+         nU = new DataView(pU.buffer);
+       return nU.setUint8(0, UU.kind), nU.setUint8(1, UU.index), nU.setUint8(2, uU), nU.setUint32(4, UU.word, !0), nU.setUint32(8, null !== (tU = null === FU || void 0 === FU ? void 0 : FU.id) && void 0 !== tU ? tU : 0, !0), nU.setUint16(12, Math.min(null !== (aU = null === FU ||  … [truncated]
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L102-L204` → after: `L331-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L331-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/268.js#L331-L338) · [Before (L102-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/268.js#L102-L204)

```diff
-       const oU = nU(UU),
-         yU = null === oU || void 0 === oU ? void 0 : oU.ownerDbId,
-         qU = function(UU) {
-           var oU;
-           let yU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nU(UU);
-           const qU = TU(UU),
-             RU = hU.get(qU);
-           return RU ? RU.lastOpened < (null !== (oU = null === yU || void 0 === yU ? void 0 : yU.passkeyLastUpdated) && void 0 !== oU ? oU : 0) ? (hU.delete(qU), null) : [...RU.zV] : null
-         }(UU, oU);
-       return void 0 === yU ? {
-         cachedPasskey: qU
-       } : {
-         ownerDbId: yU,
-         cachedPasskey: qU
-       }
-     }(0, ZU.n)(VU.d, (UU => {
- ... (87 more removed lines; see GitHub link above)
+       var uU;
+       const FU = new DataView(UU.buffer, UU.byteOffset, UU.byteLength);
+       if (UU.byteLength < 20 || FU.getUint32(0, !0) !== vU || FU.getUint32(16, !0) !== iU) return [];
+       let tU, aU = 20 + FU.getUint32(12, !0);
+       try {
+         tU = JSON.parse((new TextDecoder).decode(UU.subarray(20, aU)))
+       } catch {
+         return []
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L207` → after: `L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/268.js#L354) · [Before (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/268.js#L207)

```diff
-   44022: (UU, oU, yU) => {
+   44615: (UU, uU, FU) => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L209-L211` → after: `L356-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L356-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/268.js#L356-L359) · [Before (L209-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/268.js#L209-L211)

```diff
-       b: () => MU,
-       f: () => VU,
-       j: () => kU
+       e: () => AU,
+       i: () => gU,
+       m: () => oU,
+       p: () => pU
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L213-L215` → after: `L361-L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L361-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/268.js#L361-L439) · [Before (L213-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/268.js#L213-L215)

```diff
-     var qU = yU(43959),
-       RU = yU(6282),
-       DU = yU(38958);
+     var tU = FU(44599),
+       aU = FU(39425);
+     const gU = new class {
+       constructor() {
+         this.page = null, this.session = void 0, this.follower = null, this.isWanted = !1, this.listeners = new Set, this.pageListeners = new Set, this.wantedListeners = new Set
+       }
+       get current() {
+         return void 0 === this.session ? this.page : this.session
+       }
+       setPageFiles(UU) {
+         this.change((() => {
+           this.page = UU
+         }))
+       }
+       setSessionFiles(UU) {
+         const uU = void 0 !== this.session && void 0 === UU;
+ ... (63 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L218-L220` → after: `L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/268.js#L442) · [Before (L218-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/268.js#L218-L220)

```diff
-       var UU;
-       const oU = null === (UU = (0, DU.j)()) || void 0 === UU ? void 0 : UU.api.localId;
-       return void 0 === oU || oU === qU.Qc ? null : String(oU)
+       return (0, aU.p)().catch((() => null))
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L223-L231` → after: `L445-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L445-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/268.js#L445-L446) · [Before (L223-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/268.js#L223-L231)

```diff
-     function kU(UU) {
-       const oU = (0, DU.j)();
-       if (null !== oU) return UU(oU);
-       let yU = null;
-       const qU = (0, RU.u)((() => {
-         const oU = (0, DU.j)();
-         null !== oU && null === yU && (qU(), yU = UU(oU))
-       }));
-       return () => {
+     function NU(UU, uU, FU) {
+       return dU(UU, (async () => {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L233` → after: `L448-L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L448-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/268.js#L448-L458) · [Before (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/268.js#L233)

```diff
-         qU(), null === (UU = yU) || void 0 === UU || UU()
+         const FU = await nU(),
+           tU = null === FU ? null : uU(FU),
+           aU = null !== (UU = null === tU || void 0 === tU ? void 0 : tU.slice(tU.lastIndexOf("/") + 1)) && void 0 !== UU ? UU : null;
+         return "Player_Atlas" === aU ? null : aU
+       }), FU)
+     }
+     async function dU(UU, uU, FU) {
+       if (null !== UU) {
+         const FU = await uU(),
+           tU = null === FU ? null : UU.textureUrl(FU);
+         if (null !== tU) return tU
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L237-L251` → after: `L464-L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L464-L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/268.js#L464-L475) · [Before (L237-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/268.js#L237-L251)

```diff
-     function MU(UU, oU, yU) {
-       return {
-         current: () => {
-           const yU = (0, DU.j)();
-           return null === yU ? oU : UU(yU)()
-         },
-         watch: oU => kU((qU => {
-           const RU = UU(qU);
-           let DU = RU();
-           return oU(DU), yU((() => {
-             const UU = RU();
-             UU !== DU && (DU = UU, oU(UU))
-           }))
-         }))
-       }
+     function oU(UU) {
+       const uU = [tU.i.ArmourAtlas, tU.i.LifeformAtlas, tU.i.GroupAtlas, tU.i.BlockImage, tU.i.Particle];
+       UU.reload(uU, (UU => {
+         switch (UU.kind) {
+           case tU.i.Particle:
+             return UU.index === tU.l.Item;
+           case tU.i.LifeformAtlas:
+             return UU.word !== AU;
+           default:
+             return !0
+         }
+       }))
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L254` → after: `L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/268.js#L478) · [Before (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/268.js#L254)

```diff
-   44019: (UU, oU, yU) => {
+   44531: (UU, uU, FU) => {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L256` → after: `L480-L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L480-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/268.js#L480-L483) · [Before (L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/268.js#L256)

```diff
-       d: () => ZU
+       c: () => tU,
+       g: () => nU,
+       h: () => aU,
+       l: () => gU
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L258-L260` → after: `L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/268.js#L485) · [Before (L258-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/268.js#L258-L260)

```diff
-     var qU = yU(38958),
-       RU = yU(44022),
-       DU = yU(44028);
+     const tU = 1e3;
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L263-L264` → after: `L488-L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L488-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/268.js#L488-L490) · [Before (L263-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/268.js#L263-L264)

```diff
-       var UU, oU;
-       return null !== (UU = null === (oU = (0, qU.j)()) || void 0 === oU ? void 0 : oU.itemBridgeSources) && void 0 !== UU ? UU : DU.e
+       NU((() => {
+         window.location.reload()
+       }))
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L267-L274` → after: `L493-L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L493-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/268.js#L493-L494) · [Before (L267-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/268.js#L267-L274)

```diff
-     function kU(UU) {
-       return {
-         current: () => VU().states[UU].current(),
-         watch: oU => (0, RU.j)((yU => {
-           const qU = yU.itemBridgeSources.states[UU];
-           return oU(qU.current()), qU.watch(oU)
-         }))
-       }
+     function gU() {
+       return new Promise((() => {}))
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L278-L280` → after: `L498-L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L498-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/268.js#L498-L500) · [Before (L278-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/268.js#L278-L280)

```diff
-       return {
-         watch: oU => (0, RU.j)((yU => yU.itemBridgeSources.events[UU].watch(oU)))
-       }
+       NU((() => {
+         window.location.replace(UU(window.location.href))
+       }))
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L324-L327` → after: `L504-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L504-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/268.js#L504-L511) · [Before (L324-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/268.js#L324-L327)

```diff
-       return {
-         current: () => UU,
-         watch: () => () => {}
-       }
+       Promise.resolve().then((() => FU(112))).then((uU => {
+         let {
+           currentUrl: FU
+         } = uU;
+         pU((() => FU.mergeSearchParamsInto(UU)))
+       }), (() => {
+         pU((() => UU))
+       }))
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L330-L559` → after: `L514-L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L514-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/268.js#L514-L522) · [Before (L330-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/268.js#L330-L559)

```diff
-     function VU() {}
-     const kU = Object.freeze([0, 0, 0]),
-       MU = {
-         states: {
-           health: DU({
-             health: null,
-             maxHealth: null,
-             shield: null,
-             maxShield: null
-           }),
-           inventory: DU({
-             player: [],
-             chestOrCreative: [],
-             chest: null,
-             creative: !1,
-             selectedSlot: 0,
- ... (214 more removed lines; see GitHub link above)
+     function NU(UU) {
+       null !== window.onbeforeunload ? Promise.resolve().then((() => FU(2155))).then((uU => {
+         let {
+           prepareForUnloadWithoutConfirmation: FU
+         } = uU;
+         try {
+           FU()
+         } catch (tU) {
+           console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", tU), window.onbeforeunload = null
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L561` → after: `L524-L528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L524-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/268.js#L524-L528) · [Before (L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/268.js#L561)

```diff
-       }
+         UU()
+       }), (() => {
+         window.onbeforeunload = null, UU()
+       })) : UU()
+     }
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L563` → after: `L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/268.js#L530) · [Before (L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/268.js#L563)

```diff
-   43964: (UU, oU, yU) => {
+   44502: (UU, uU, FU) => {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L566` → after: `L533-L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L533-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/268.js#L533-L554) · [Before (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/268.js#L566)

```diff
-       e: () => aU,
+       c: () => dU
+     });
+     var tU = FU(39061),
+       aU = FU(44484),
+       gU = FU(5891),
+       pU = FU(349),
+       nU = FU(39287);
+     async function NU(UU, uU) {
+       return await Promise.all([(0, gU.h)(void 0, !0), (0, pU.n)()]), (0, tU.n)(UU, aU.h, {
+         ...uU,
+         memoryMaximumBytes: (0, nU.k)()
+       })
+     }
+     async function dU() {
+       return await (0, gU.h)(void 0, !0), (0, tU.r)((0, nU.k)())
+     }
+ ... (6 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L569` → after: `L558-L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L558-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/268.js#L558-L559) · [Before (L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/268.js#L569)

```diff
-       o: () => lU
+       p: () => LU,
+       s: () => WU
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L571-L584` → after: `L561-L567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L561-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/268.js#L561-L567) · [Before (L571-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/268.js#L571-L584)

```diff
-     var qU = yU(42224),
-       RU = yU(1477),
-       DU = yU(2367),
-       VU = yU(2381),
-       kU = yU(5132),
-       MU = yU(39675),
-       ZU = yU(1667),
-       nU = yU(38958),
-       TU = yU(6316),
-       hU = yU(3725),
-       PU = yU(43968),
-       pU = yU(43972),
-       mU = yU(44019);
-     let CU = null;
+     const tU = 30,
+       aU = 4;
+     let gU = 0,
+       pU = !1,
+       nU = !1,
+       NU = Number.NEGATIVE_INFINITY,
+       dU = [];
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L586-L596` → after: `L569-L574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L569-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/268.js#L569-L574) · [Before (L586-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/268.js#L586-L596)

```diff
-     function wU(UU) {
-       const oU = new Map,
-         yU = yU => {
-           if ("string" !== typeof yU) return;
-           let qU = oU.get(yU);
-           return void 0 === qU && (qU = UU(yU), void 0 !== qU && oU.set(yU, qU)), qU
-         };
-       return new Proxy({}, {
-         get: (UU, oU) => yU(oU),
-         has: (UU, oU) => void 0 !== yU(oU)
-       })
+     function AU() {
+       0 === gU && (pU = !1, nU = !1), gU++;
+       let UU = !1;
+       return () => {
+         UU || (UU = !0, gU--)
+       }
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L600-L601` → after: `L578-L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L578-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/268.js#L578-L582) · [Before (L600-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/268.js#L600-L601)

```diff
-       const oU = (0, kU.e)(UU);
-       return void 0 !== oU && (0, kU.g)(oU) === UU
+       UU && (nU = !0)
+     }
+ 
+     function WU() {
+       return nU
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L621-L622` → after: `L587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/268.js#L587) · [Before (L621-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/268.js#L621-L622)

```diff
-     }));
-     const eU = (0, VU.l)("DisplayName", "Description");
+     }
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L625` → after: `L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/268.js#L590) · [Before (L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/268.js#L625)

```diff
-       return Boolean(DU.d.get("useInventory") && DU.d.get("useFullInventory"))
+       return gU > 0
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L627-L743` → after: `L592-L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L592-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/268.js#L592-L599) · [Before (L627-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/268.js#L627-L743)

```diff
-     let sU = null;
-     const rU = {
-         inventory: function() {
-           const UU = mU.d.states.inventory;
-           let oU = null;
-           const yU = UU => {
-             var yU;
-             return null === UU.chest ? UU : ((null === (yU = oU) || void 0 === yU ? void 0 : yU.from) === UU && oU.chestVersion === (0, pU.b)() || (oU = {
-               from: UU,
-               chestVersion: (0, pU.b)(),
-               view: {
-                 ...UU,
-                 chest: (0, pU.j)(UU.chest)
-               }
-             }), oU.view)
-           };
- ... (101 more removed lines; see GitHub link above)
+ 
+     function LU(UU) {
+       return !(gU > 0 && (pU || UU - NU < 1e3 / tU - aU)) && (NU = UU, !0)
+     }
+ 
+     function eU(UU) {
+       return dU.push(UU), () => {
+         dU = dU.filter((uU => uU !== UU))
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L746` → after: `L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/268.js#L614) · [Before (L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/268.js#L746)

```diff
-   38915: (UU, oU, yU) => {
+   44545: (UU, uU, FU) => {
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L749-L750` → after: `L617-L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L617-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/268.js#L617-L618) · [Before (L749-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/268.js#L749-L750)

```diff
-       f: () => nU,
-       g: () => VU,
+       e: () => WU,
+       h: () => CU,
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L752-L753` → after: `L620-L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L620-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/268.js#L620-L621) · [Before (L752-L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/268.js#L752-L753)

```diff
-       l: () => kU,
-       m: () => ZU
+       n: () => vU,
+       r: () => GU
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L755-L758` → after: `L623-L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L623-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/268.js#L623-L643) · [Before (L755-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/268.js#L755-L758)

```diff
-     class qU extends Error {
-       constructor() {
-         super(...arguments), this.name = "CoreCorruption"
-       }
+     var tU = FU(194),
+       aU = FU(22),
+       gU = FU(25),
+       pU = FU(4742),
+       nU = FU(1576),
+       NU = FU(36652),
+       dU = FU(326),
+       AU = FU(101),
+       oU = FU(192);
+ 
+     function WU() {
+       var UU;
+       const uU = (0, pU.K)(),
+         FU = function(UU, uU) {
+           return {
+             sampleCount: UU.antiAliasing ? 4 : 1,
+ ... (5 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L761-L762` → after: `L650-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L650-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/268.js#L650-L659) · [Before (L761-L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/268.js#L761-L762)

```diff
-     function RU(UU) {
-       return UU instanceof RangeError && /call stack/i.test(UU.message) || UU instanceof Error && "InternalError" === UU.name && /recursion/i.test(UU.message)
+     function bU() {
+       for (const UU of LU) UU()
+     }
+ 
+     function qU() {
+       if (null === KU) {
+         const UU = document.createElement("div");
+         UU.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", UU.setAttribute("aria-hidden", "true"), document.body.append(UU), xU = UU, KU = new pU.e(UU, bU)
+       }
+       return KU
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L767-L768` → after: `L663-L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L663-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/268.js#L663-L665) · [Before (L767-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/268.js#L767-L768)

```diff
-       var oU;
-       return UU instanceof WebAssembly.RuntimeError || UU instanceof qU || RU(UU) && DU.test(null !== (oU = UU.stack) && void 0 !== oU ? oU : "")
+       const uU = (0, pU.r)(),
+         [FU, tU] = qU().size(uU);
+       return (0, pU.k)(FU, tU, uU, UU.n)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L771-L773` → after: `L668-L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L668-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/268.js#L668-L674) · [Before (L771-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/268.js#L771-L773)

```diff
-     function kU(UU, oU) {
-       if (VU(UU)) throw UU;
-       console.error(oU, UU)
+     function vU(UU) {
+       var uU, FU, tU, aU;
+       const gU = (0, pU.r)(),
+         [NU, dU] = qU().size(gU);
+       if (NU <= 0 || dU <= 0) return null;
+       const AU = (0, pU.k)(NU, dU, gU, WU().n);
+       return (0, pU.h)(UU, AU), UU.style.left = `${null!==(uU=null===(FU=eU)||void 0===FU?void 0:FU.rect.left)&&void 0!==uU?uU:0}px`, UU.style.top = `${null!==(tU=null===(aU=eU)||void 0===aU?void 0:aU.rect.top)&&void 0!==tU?tU:0}px`, (0, nU.X)(UU.style, eU), AU
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L776-L777` → after: `L677-L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L677-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/268.js#L677-L678) · [Before (L776-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/268.js#L776-L777)

```diff
-     function MU(UU, oU, yU, RU, DU) {
-       if (oU % RU !== 0 || oU + yU > UU.byteLength) throw new qU(`${DU}: ${yU} bytes at ${oU}, ${RU}-aligned, outside ${UU.byteLength} bytes of memory`)
+     function iU(UU) {
+       eU = UU, qU(), (0, nU.Q)(xU.style, UU, ""), bU()
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L780-L781` → after: `L681-L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L681-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/268.js#L681-L682) · [Before (L780-L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/268.js#L780-L781)

```diff
-     function ZU(UU, oU, yU, qU, RU) {
-       return 0 === yU ? null : (MU(oU, yU, qU * UU.BYTES_PER_ELEMENT, UU.BYTES_PER_ELEMENT, RU), new UU(oU, yU, qU))
+     function sU(UU, uU) {
+       UU.style.imageRendering = (0, pU.O)(uU.pixelated)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L784-L785` → after: `L685-L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L685-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/268.js#L685-L693) · [Before (L784-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/268.js#L784-L785)

```diff
-     function nU(UU, oU, yU, qU, RU) {
-       return 0 === oU ? null : (MU(UU, oU, yU, qU, RU), new DataView(UU, oU, yU))
+     function GU(UU, uU) {
+       const FU = (0, gU.j)("appManagerUpdated|clientEscMenuOptions", (() => {
+           sU(UU, WU()), uU()
+         })),
+         tU = (0, NU.H)(uU),
+         aU = (0, dU.r)(uU);
+       return qU(), LU.add(uU), () => {
+         FU(), tU(), aU(), LU.delete(uU)
+       }
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L788` → after: `L696-L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L696-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/268.js#L696-L747) · [Before (L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/268.js#L788)

```diff
-   38958: (UU, oU, yU) => {
+   44620: (UU, uU, FU) => {
+     FU.d(uU, {
+       e: () => gU
+     });
+     var tU = FU(44622),
+       aU = FU(44615);
+     const gU = new class {
+       constructor(UU) {
+         this.pack = UU, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, UU.onWanted((() => {
+           this.release()
+         }))
+       }
+       setGame(UU) {
+         if (void 0 === UU && null !== this.hold) return void(this.endedWhileHeld = !0);
+         this.hold = null, this.endedWhileHeld = !1;
+         const uU = this.inGame();
+ ... (36 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L796-L798` → after: `L754-L755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L754-L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/268.js#L754-L755) · [Before (L796-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/268.js#L796-L798)

```diff
-       u: () => nU,
-       w: () => TU,
-       z: () => pU
+       r: () => hU,
+       s: () => EU
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L801-L802` → after: `L762-L776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L762-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/268.js#L762-L776) · [Before (L801-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/268.js#L801-L802)

```diff
-       constructor(UU) {
-         super(`the join's code did not load: ${UU instanceof Error?UU.message:String(UU)}`, {
+       constructor(UU, uU, FU) {
+         super(`${"fetch"===UU?"fetching":"decoding"} ${uU} failed`, FU), this.stage = UU, this.source = uU, this.name = "ShellImageError"
+       }
+     }
+     async function NU(UU) {
+       let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tU.K,
+         FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
+       return AU(await dU(UU, uU), "string" === typeof UU ? UU : null, FU)
+     }
+     async function dU(UU, uU) {
+       if ("string" !== typeof UU) return UU;
+       try {
+         return await uU(UU)
+       } catch (FU) {
+         throw new nU("fetch", UU, {
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L804` → after: `L778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/268.js#L778) · [Before (L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/268.js#L804)

```diff
-         }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === UU || void 0 === UU ? void 0 : UU.request
+         })
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L807-L813` → after: `L781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/268.js#L781) · [Before (L807-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/268.js#L807-L813)

```diff
-     let RU = null,
-       DU = null,
-       VU = null;
-     const kU = [];
-     let MU = null;
- 
-     function ZU(UU, oU) {
+     async function AU(UU, uU, FU) {
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L815` → after: `L783-L790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L783-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/268.js#L783-L790) · [Before (L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/268.js#L815)

```diff
-         UU(oU)
+         const uU = new Blob([UU.slice()], {
+           type: "image/png"
+         });
+         return await createImageBitmap(uU, {
+           premultiplyAlpha: "none",
+           colorSpaceConversion: "none",
+           imageOrientation: FU
+         })
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L817` → after: `L792-L794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L792-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/268.js#L792-L794) · [Before (L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/268.js#L817)

```diff
-         console.error("[bloxd-wasm-client] the game chunk's listener failed", yU)
+         throw new nU("decode", null !== uU && void 0 !== uU ? uU : `${UU.byteLength} bytes`, {
+           cause: tU
+         })
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L821-L822` → after: `L805-L819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L805-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/268.js#L805-L819) · [Before (L821-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/268.js#L821-L822)

```diff
-     function nU() {
-       return MU
+     function qU(UU) {
+       var uU;
+       if (oU = UU, null !== UU) {
+         null === (uU = UU.xpU) || void 0 === uU || uU.call(UU, iU);
+         for (const [uU, FU] of WU) CU(UU, uU, FU);
+         WU.clear()
+       }
+     }
+ 
+     function CU(UU, uU, FU) {
+       xU.has(uU) && void 0 !== UU.bpU ? UU.bpU(uU, FU) : UU.LpU(uU, FU)
+     }
+ 
+     function vU(UU, uU) {
+       oU ? CU(oU, UU, uU) : WU.set(UU, uU)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L826` → after: `L823-L830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L823-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/268.js#L823-L830) · [Before (L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/268.js#L826)

```diff
-       kU.push(UU), null !== MU && ZU(UU, MU)
+       const uU = xU.get(UU);
+       void 0 === uU || uU.decoding || (uU.decoding = !0, AU(uU.bytes, uU.url, uU.orientation).then((FU => {
+         uU.decoding = !1, xU.get(UU) === uU ? (uU.failures = 0, vU(UU, FU)) : FU.close()
+       }), (FU => {
+         uU.decoding = !1, uU.failures++, 1 === uU.failures && console.warn(`shellImages: decoding image ${UU} again failed; trying again until it decodes`, FU), setTimeout((() => {
+           iU(UU)
+         }), Math.min(gU * 2 ** (uU.failures - 1), pU))
+       })))
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L830-L836` → after: `L834-L835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L834-L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/268.js#L834-L835) · [Before (L830-L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/268.js#L830-L836)

```diff
-       return RU ??= Promise.all([yU.e(90), yU.e(121), yU.e(93), yU.e(176), yU.e(97), yU.e(239), yU.e(280), yU.e(120), yU.e(264), yU.e(138), yU.e(267), yU.e(100), yU.e(332), yU.e(238), yU.e(99), yU.e(54), yU.e(189), yU.e(225), yU.e(227), yU.e(305), yU.e(139), yU.e(112), yU.e(74)]) … [truncated]
-         oU.loadAudio(UU), MU = oU;
-         for (const UU of kU) ZU(UU, oU);
-         return oU
-       })).catch((UU => {
-         throw RU = null, UU
-       })), RU
+       const uU = KU++;
+       return vU(uU, UU), uU
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L839-L843` → after: `L838-L892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L838-L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/268.js#L838-L892) · [Before (L839-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/268.js#L839-L843)

```diff
-       try {
-         const yU = await hU(UU);
-         await yU.loadClientGame(oU)
-       } catch (yU) {
-         throw new qU(yU)
+       let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : tU.K,
+         aU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
+         gU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+       if (gU && "string" === typeof uU && function() {
+           if (null === bU) {
+             let uU = null;
+             try {
+               var UU;
+               uU = null !== (UU = new URLSearchParams(window.location.search).get("labAtlasReuse")) && void 0 !== UU ? UU : window.localStorage.getItem("labAtlasReuse")
+             } catch {}
+             bU = "on" === uU
+           }
+           return bU
+         }()) {
+         const tU = function(UU, uU, FU, tU) {
+           const aU = `${FU} ${UU}`,
+ ... (39 more added lines; see GitHub link above)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L848-L851` → after: `L897-L898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L897-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/268.js#L897-L898) · [Before (L848-L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/268.js#L848-L851)

```diff
-       DU = {
-         running: UU,
-         shell: oU
-       }
+       const FU = eU.get(uU);
+       void 0 !== FU && (!FU.holders.delete(UU) || FU.holders.size > 0) || yU(uU)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L854-L866` → after: `L901-L903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L901-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/268.js#L901-L903) · [Before (L854-L866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/268.js#L854-L866)

```diff
-     function mU() {
-       return VU
-     }
-     async function CU(UU) {
-       const oU = DU;
-       if ((null === oU || void 0 === oU ? void 0 : oU.running) !== UU) throw new Error("the core's session has ended");
-       const yU = await hU(oU.shell.audio).catch((UU => {
-         throw new qU(UU)
-       }));
-       if (null !== VU) return VU;
-       if (DU !== oU || UU.isStopped) throw new Error("the core stopped while the game code loaded");
-       if (VU = yU.startGameHost(UU, oU.shell), null === VU) throw new Error("the core's shared tables didn't read, so the game can't start");
-       return VU
+     function EU(UU) {
+       const uU = eU.get(UU);
+       void 0 !== uU && uU.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${UU} is shared: releaseHeldImage releases it once its last holder does`) : yU(UU)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L869-L870` → after: `L906-L951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L906-L951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/268.js#L906-L951) · [Before (L869-L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/268.js#L869-L870)

```diff
-     function wU() {
-       null !== VU && (null !== MU ? MU.endGameHost(VU) : VU.closeGame()), VU = null, DU = null
+     function yU(UU) {
+       var uU;
+       const FU = eU.get(UU);
+       void 0 !== FU && (eU.delete(UU), LU.get(FU.key) === FU && LU.delete(FU.key)), xU.delete(UU);
+       const tU = WU.get(UU);
+       if (tU) return tU.close(), void WU.delete(UU);
+       null === (uU = oU) || void 0 === uU || uU.qpU(UU)
+     }
+   },
+   44494: (UU, uU, FU) => {
+     UU.exports = FU.p + "static/media/bloxd_wasm_models_bg.d95f50f492cc9c753087.wasm"
+   },
+   44487: (UU, uU, FU) => {
+     UU.exports = FU.p + "static/media/bloxd_wasm_workers_bg.f09d5a15c676a44e9dc7.wasm"
+   },
+   41312: UU => {
+ ... (30 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/269.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/269.js` (84 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70)

#### 1. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L4` → after: `L4-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L4-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/269.js#L4-L39) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/269.js#L4)

```diff
-   56051: (UU, oU, yU) => {
+   39240: (UU, uU, FU) => {
+     FU.d(uU, {
+       d: () => nU,
+       e: () => pU
+     });
+     var tU = FU(5300);
+     let aU = null,
+       gU = null;
+ 
+     function pU() {
+       return gU ??= FU.e(267).then((() => FU(39086))).then((UU => {
+         let {
+           ITEM_SPRITES: uU,
+           ITEM_SPRITES_WITHOUT_FILE: FU,
+           ITEM_FILES_WITHOUT_SPRITE: gU
+         } = UU;
+ ... (20 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L7-L9` → after: `L42-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L42-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/269.js#L42-L44) · [Before (L7-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/269.js#L7-L9)

```diff
-       f: () => kU,
-       g: () => VU,
-       i: () => ZU
+       h: () => yU,
+       l: () => cU,
+       p: () => zU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L11-L13` → after: `L46-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L46-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/269.js#L46-L83) · [Before (L11-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/269.js#L11-L13)

```diff
-     var qU = yU(40080),
-       RU = yU(41710),
-       DU = yU(41707);
+     var tU = FU(39144),
+       aU = FU(8594),
+       gU = FU(8696),
+       pU = FU(39150),
+       nU = FU(39152),
+       NU = FU(39159),
+       dU = FU(9042),
+       AU = FU(9179),
+       oU = FU(39165),
+       WU = FU(9396),
+       KU = FU(8449),
+       xU = FU(9646),
+       LU = FU(39170),
+       eU = FU(39177),
+       bU = FU(9675),
+       qU = FU(39179),
+ ... (22 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L15-L33` → after: `L85-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L85-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/269.js#L85-L101) · [Before (L15-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/269.js#L15-L33)

```diff
-     function VU(UU, oU, yU, qU) {
-       const RU = DU.t;
-       oU.fill(0), UU.gravity.toArray(oU, RU.gravity), UU.colorDead.toArray(oU, RU.colorDead), yU[RU.ramp] = UU.useRampGradients ? 1 : 0;
-       const VU = UU.getColorGradients(),
-         kU = hU(UU, VU, "colour", qU);
-       yU[RU.colorCount] = kU;
-       for (let DU = 0; DU < kU; DU++) {
-         var MU;
-         const UU = VU[PU(VU, DU)];
-         oU[RU.colorPositions + DU] = UU.gradient, UU.color1.toArray(oU, RU.color1 + 4 * DU), (null !== (MU = UU.color2) && void 0 !== MU ? MU : UU.color1).toArray(oU, RU.color2 + 4 * DU)
-       }
-       const ZU = UU.getVelocityGradients(),
-         nU = hU(UU, ZU, "HC", qU);
-       yU[RU.velocityCount] = nU;
-       for (let DU = 0; DU < nU; DU++) KU(oU, RU.HC + 4 * DU, ZU[PU(ZU, DU)]);
-       const TU = UU.useRampGradients ? UU.getColorRemapGradients() : null,
- ... (3 more removed lines; see GitHub link above)
+     function GU(UU) {
+       return `team-${UU.iconName}`
+     }
+     const PU = new Map;
+     for (const [JU, SU] of Object.entries(iU)) {
+       const UU = GU(SU),
+         uU = vU.I[JU];
+       uU && PU.set(uU.toLowerCase(), {
+         icon: UU,
+         mainRGB: "transparent",
+         chatTag: [],
+         nameTag: {
+           iconRGB: "white",
+           iconShadowRGB: "black"
+         },
+         visible: !0
+ ... (1 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L36-L39` → after: `L106-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L106-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/269.js#L106-L109) · [Before (L36-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/269.js#L36-L39)

```diff
-     function kU() {
-       return {
-         key: [],
-         texels: new Uint8Array(4 * DU.l)
+     function yU(UU) {
+       if (UU !== hU) {
+         hU = UU;
+         for (const UU of EU) UU()
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L44-L49` → after: `L113-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L113-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/269.js#L113-L115) · [Before (L44-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/269.js#L44-L49)

```diff
-     function ZU(UU, oU) {
-       return nU(UU, MU), !wU(MU, oU.key) && (oU.key.length = 0, oU.key.push(...MU), oU.key.length > 0 && function(UU, oU) {
-         for (let yU = 0; yU < DU.l; yU++) RU.i.GetCurrentGradient(yU / DU.l, UU, ((UU, oU, yU) => {
-           qU.Color3.LerpToRef(UU.color, oU.color, yU, TU)
-         })), oU[4 * yU] = 255 * TU.r, oU[4 * yU + 1] = 255 * TU.g, oU[4 * yU + 2] = 255 * TU.b, oU[4 * yU + 3] = 255
-       }(UU.getRampGradients(), oU.texels), !0)
+     function cU(UU) {
+       var uU;
+       return "string" === typeof UU && hU && null !== (uU = PU.get(UU.toLowerCase())) && void 0 !== uU ? uU : null
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L52-L57` → after: `L118-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L118-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/269.js#L118-L120) · [Before (L52-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/269.js#L52-L57)

```diff
-     function nU(UU, oU) {
-       oU.length = 0;
-       const yU = UU.useRampGradients ? UU.getRampGradients() : null;
-       if (null !== yU && void 0 !== yU && yU.length) {
-         oU.push(yU.length);
-         for (const UU of yU) oU.push(UU.gradient, UU.color.r, UU.color.g, UU.color.b)
+     function zU(UU) {
+       return EU.add(UU), () => {
+         EU.delete(UU)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L60` → after: `L123-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L123-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/269.js#L123-L129) · [Before (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/269.js#L60)

```diff
-     const TU = new qU.Color3;
+   },
+   39134: (UU, uU, FU) => {
+     FU.d(uU, {
+       c: () => aU,
+       f: () => pU
+     });
+     var tU = FU(9759);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L62-L63` → after: `L131-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L131-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/269.js#L131-L137) · [Before (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/269.js#L62-L63)

```diff
-     function hU(UU, oU, yU, qU) {
-       return oU ? oU.length > DU.c ? (qU(`particleStops:${yU}`, `GPU particles use the first 2 and last ${DU.c-2} of more than ${DU.c} ${yU} gradient stops (${UU.name})`), DU.c) : oU.length : 0
+     function aU(UU) {
+       const [uU, FU, , , tU] = UU.icon;
+       return {
+         width: uU,
+         height: FU,
+         path: "string" === typeof tU ? tU : tU.join(" ")
+       }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L66-L67` → after: `L143-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L143-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/269.js#L143-L145) · [Before (L66-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/269.js#L66-L67)

```diff
-     function PU(UU, oU) {
-       return oU < 2 || UU.length <= DU.c ? oU : UU.length - DU.c + oU
+     function pU(UU) {
+       var uU;
+       return null !== (uU = gU.get(UU)) && void 0 !== uU ? uU : null
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L69-L70` → after: `L147-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L147-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/269.js#L147-L158) · [Before (L69-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/269.js#L69-L70)

```diff
-     const pU = new Float32Array(DU.r),
-       mU = new Uint32Array(pU.buffer);
+   },
+   39209: (UU, uU, FU) => {
+     FU.d(uU, {
+       b: () => AU,
+       e: () => NU,
+       i: () => nU,
+       l: () => dU
+     });
+     var tU = FU(2408);
+     let aU = null,
+       gU = 0;
+     const pU = new Set;
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L72-L73` → after: `L160-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L160-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/269.js#L160-L161) · [Before (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/269.js#L72-L73)

```diff
-     function CU(UU, oU, yU) {
-       return VU(UU, pU, mU, yU), oU && wU(mU, oU) ? null : mU.slice()
+     function nU() {
+       return aU
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L76-L80` → after: `L164-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L164-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/269.js#L164-L165) · [Before (L76-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/269.js#L76-L80)

```diff
-     function wU(UU, oU) {
-       if (UU.length !== oU.length) return !1;
-       for (let yU = 0; yU < UU.length; yU++)
-         if (UU[yU] !== oU[yU]) return !1;
-       return !0
+     function NU() {
+       return gU
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L83-L85` → after: `L168-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L168-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/269.js#L168-L170) · [Before (L83-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/269.js#L83-L85)

```diff
-     function KU(UU, oU, yU) {
-       var qU;
-       UU[oU] = yU.gradient, UU[oU + 1] = yU.factor1, UU[oU + 2] = null !== (qU = yU.factor2) && void 0 !== qU ? qU : yU.factor1
+     function dU(UU) {
+       aU = UU, gU++, (0, tU.e)();
+       for (const uU of pU) uU()
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L87-L111` → after: `L172-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L172-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/269.js#L172-L174) · [Before (L87-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/269.js#L87-L111)

```diff
-   },
-   44520: (UU, oU, yU) => {
-     function qU(UU, oU, yU) {
-       const qU = oU * oU * 4,
-         RU = UU[0].layers,
-         DU = RU * (UU.length - 1) + UU[UU.length - 1].layers,
-         VU = new Uint8Array(DU * qU);
-       UU.forEach(((oU, yU) => {
-         const DU = yU + 1 < UU.length ? Math.min(oU.layers, RU) : oU.layers;
-         VU.set(new Uint8Array(oU.pixels.buffer, oU.pixels.byteOffset, DU * qU), yU * RU * qU)
-       }));
-       const kU = Math.max(1, Math.min(DU, yU || DU));
-       if (kU === DU) return [{
-         pixels: VU,
-         layers: DU
-       }];
- ... (9 more removed lines; see GitHub link above)
+ 
+     function AU(UU) {
+       pU.add(UU)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L114-L115` → after: `L179-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L179-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/269.js#L179-L180) · [Before (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/269.js#L114-L115)

```diff
-       c: () => qU,
-       g: () => DU
+       d: () => pU,
+       e: () => nU
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L117` → after: `L182-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L182-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/269.js#L182-L184) · [Before (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/269.js#L117)

```diff
-     const RU = new WeakMap;
+     var tU = FU(39240);
+     let aU = null,
+       gU = null;
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L119-L133` → after: `L186-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L186-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/269.js#L186-L189) · [Before (L119-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/269.js#L119-L133)

```diff
-     function DU(UU, oU, yU) {
-       var qU, DU;
-       const VU = null !== (qU = RU.get(UU)) && void 0 !== qU ? qU : new Map;
-       RU.set(UU, VU);
-       const kU = null !== (DU = VU.get(oU[0])) && void 0 !== DU ? DU : [];
-       VU.set(oU[0], kU);
-       const MU = kU.find((UU => UU.urls.length === oU.length && UU.urls.every(((UU, yU) => UU === oU[yU]))));
-       if (MU) return MU.built;
-       const ZU = {
-         urls: [...oU],
-         built: yU()
-       };
-       return kU.push(ZU), ZU.built.catch((() => {
-         kU.splice(kU.indexOf(ZU), 1)
-       })), ZU.built
+     function pU() {
+       return aU ??= FU.e(81).then((() => FU(44946))).catch((UU => {
+         throw aU = null, UU
+       })), aU
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L135-L136` → after: `L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/269.js#L191) · [Before (L135-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/269.js#L135-L136)

```diff
-   },
-   56046: (UU, oU, yU) => {
+ 
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L138-L142` → after: `L193-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L193-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/269.js#L193-L198) · [Before (L138-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/269.js#L138-L142)

```diff
-       let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
-       const oU = new Set;
-       return (yU, qU) => {
-         oU.has(yU) || (oU.add(yU), console.warn(UU + qU))
-       }
+       return gU ??= Promise.all([pU(), (0, tU.e)()]).then((UU => {
+         let [uU] = UU;
+         return uU
+       }), (UU => {
+         throw gU = null, UU
+       })), gU
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L148` → after: `L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/269.js#L201) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/269.js#L148)

```diff
-   56084: (UU, oU, yU) => {
+   39137: (UU, uU, FU) => {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L150-L152` → after: `L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/269.js#L203) · [Before (L150-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/269.js#L150-L152)

```diff
-       createLiteRendererAsync: () => Wn,
-       liteBabylonBackend: () => gU,
-       setPipelineFailureHook: () => ko
+       e: () => iU
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L154-L194` → after: `L205-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L205-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/269.js#L205-L225) · [Before (L154-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/269.js#L154-L194)

```diff
-     var qU = yU(40080),
-       RU = yU(40410),
-       DU = yU(40824),
-       VU = yU(40145),
-       kU = yU(40835);
-     class MU extends kU.c {
-       constructor() {
-         for (var UU = arguments.length, oU = new Array(UU), yU = 0; yU < UU; yU++) oU[yU] = arguments[yU];
-         super(...oU), this.color = new qU.Color3(1, 1, 1), this.alpha = 1, this.material = {
-           name: "colorShader",
-           uniqueId: oU[0].iW().getUniqueId(),
-           shaderPath: "color",
-           fillMode: 4,
-           sideOrientation: null,
-           alphaMode: 2,
-           forceDepthWrite: !1,
- ... (25 more removed lines; see GitHub link above)
+     var tU = FU(5989),
+       aU = FU(1518),
+       gU = FU(703),
+       pU = FU(2467),
+       nU = FU(39141),
+       NU = FU(39129);
+     const dU = 10,
+       AU = 3,
+       oU = 3,
+       WU = [{
+         healthFraction: .25,
+         colour: "#ff0000"
+       }, {
+         healthFraction: .5,
+         colour: "#ffaa00"
+       }, {
+ ... (5 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L196-L198` → after: `L227-L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L227-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/269.js#L227-L228) · [Before (L196-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/269.js#L196-L198)

```diff
-     function wU(UU, oU, yU, qU) {
-       let RU = 0;
-       return UU.isVerticesDataPresent("color") && (RU |= TU), "none" !== oU && (RU |= hU), "thin" === oU && (RU |= PU, UU.isVerticesDataPresent("instanceColor") && (RU |= pU)), qU.fogEnabled && UU.applyFog && 0 !== qU.fogMode && (RU |= mU), yU >= 1 && (RU |= CU), RU
+     function LU(UU) {
+       return "object" !== typeof UU || null === UU || Array.isArray(UU) ? void 0 : UU
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L202-L253` → after: `L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/269.js#L233) · [Before (L202-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/269.js#L202-L253)

```diff
-       UU.updateColor4("color", oU.color, oU.alpha)
-     }
-     var FU = yU(40762),
-       eU = yU(40229);
-     var lU = yU(40157),
-       sU = yU(40100),
-       rU = yU(40745),
-       aU = yU(40755),
-       OU = yU(40134),
-       JU = yU(40141),
-       GU = yU(40151);
-     const YU = sU.c.GLSL;
-     class QU {
-       constructor(UU, oU) {
-         this.name = UU, this.kC = oU, this.uniqueId = void 0, this.checkReadyOnlyOnce = !1, this._blockDirtyMechanism = !1, this.disposers = [], this.fW = {
-           addOnce: UU => {
- ... (36 more removed lines; see GitHub link above)
+       return "string" === typeof UU ? (0, NU.t)(UU, uU) : uU
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L258` → after: `L237-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L237-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/269.js#L237-L243) · [Before (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/269.js#L258)

```diff
-       return AU.has(UU)
+       return bU(UU.width, AU)
+     }
+ 
+     function CU(UU, uU) {
+       var FU;
+       const tU = null !== (FU = UU.applyTo) && void 0 !== FU ? FU : "both";
+       return "both" === tU || tU === uU
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L262` → after: `L247-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L247-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/269.js#L247-L248) · [Before (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/269.js#L262)

```diff
-       AU.add(UU)
+       const uU = qU(UU);
+       return "glow" === UU.style ? uU * oU : Math.ceil(uU / 2) + 1
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L264-L352` → after: `L250-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L250-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/269.js#L250-L280) · [Before (L264-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/269.js#L264-L352)

```diff
-     const xU = {
-       create: (UU, oU) => ((0, lU.r)(UU, new QU(UU.name, oU)), JU.e.defines()),
-       write: () => {},
-       addFeature: (UU, oU) => {
-         const yU = UU.mirror;
-         oU.feature === aU.h && oU.state.dirLightCount > 0 && (UU.disableLighting = !0, (0, OU.eb)(UU)), "BLOXD_LIGHTING" in oU.defines && (0, eU.i)(yU), oU.feature === rU.i && ((0, FU.m)(oU.state, YU), function(UU, oU) {
-           const yU = UU.iW().Ep();
-           setTimeout((() => {
-             yU.atlasArrays(oU.sources).then((yU => {
-               (0, FU.e)(UU, oU, yU.map((UU => ({
-                 atlas: UU,
-                 layers: UU.layers
-               }))), yU[0].layerWidth, YU)
-             })).catch((UU => {
-               console.error("Failed to build the atlas's texture arrays", UU)
-             }))
- ... (73 more removed lines; see GitHub link above)
+ 
+     function iU(UU, uU, FU) {
+       var tU, AU;
+       const iU = null !== (tU = LU(UU.info)) && void 0 !== tU ? tU : {},
+         sU = "string" === typeof UU.name ? UU.name : "",
+         GU = iU.subtitle;
+       if (Array.isArray(iU.content) && 0 === iU.content.length && !(Array.isArray(GU) && GU.length > 0)) return null;
+       const PU = "number" === typeof UU.hideNameSeed ? UU.hideNameSeed : null,
+         hU = "" === sU || !0 === UU.mesh ? sU : (0, aU.b)(sU, !FU.canSeeRealPlayerNames, PU);
+       if (!hU && !iU.content) return null;
+       const EU = "string" === typeof UU.colour ? UU.colour : "default",
+         yU = Object.hasOwn(gU.A, EU) ? gU.A[EU] : void 0,
+         cU = iU.content ? (0, NU.h)(iU.content, NU.b.DEFAULT_FONT_SIZE, FU, yU) : [{
+           kind: "text",
+           text: hU,
+           size: NU.b.DEFAULT_FONT_SIZE,
+ ... (15 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L354-L355` → after: `L282-L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L282-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/269.js#L282-L392) · [Before (L354-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/269.js#L354-L355)

```diff
-       render() {
-         this.frameId++, this.animationRatio = .06 * Math.max(1, Math.min(this.engine.getDeltaTime(), 1e3)), this.draw(), this.onAfterRenderObservable.notifyObservers(this)
+       zU.push(...cU);
+       const ZU = JU && "" !== sU ? FU.socialBadge(sU) : null;
+       null !== ZU && zU.push({
+         kind: "rank",
+         rank: pU.j[ZU]
+       }), "number" === typeof UU.Zp && zU.push({
+         kind: "text",
+         text: ` ${UU.Zp}m`,
+         size: NU.b.DEFAULT_FONT_SIZE,
+         colour: "#cef3ff"
+       });
+       const jU = GU ? (0, NU.h)(GU, NU.b.DEFAULT_SUBTITLE_FONT_SIZE, FU) : null,
+         QU = "string" === typeof iU.backgroundColor ? iU.backgroundColor : "#22283b",
+         rU = "string" === typeof iU.subtitleBackgroundColor ? iU.subtitleBackgroundColor : "#1a1e2d",
+         IU = LU(iU.healthbar),
+         kU = LU(iU.border),
+ ... (95 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L358-L361` → after: `L395-L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L395-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/269.js#L395-L410) · [Before (L358-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/269.js#L358-L361)

```diff
- 
-     function tU() {
-       throw new Error("Lite has no WebGL engine, Babylon particles or Babylon picks")
-     }
+   },
+   39129: (UU, uU, FU) => {
+     FU.d(uU, {
+       b: () => nU,
+       e: () => vU,
+       h: () => LU,
+       j: () => GU,
+       l: () => sU,
+       p: () => iU,
+       t: () => oU,
+       u: () => KU
+     });
+     var tU = FU(703),
+       aU = FU(371),
+       gU = FU(2565),
+       pU = FU(39134);
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L363-L372` → after: `L412-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L412-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/269.js#L412-L418) · [Before (L363-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/269.js#L363-L372)

```diff
-       dDU: tU,
-       cZU: (UU, oU) => {
-         const yU = new vU(UU.engine, qU.c.FromArray(oU.clearColor), qU.Color3.FromArray(oU.ambientColor));
-         (0, VU.e)(xU, yU), UU.kC = yU,
-           function(UU, oU) {
-             const yU = Object.assign((0, NU.f)(UU, "camera"), {
-               layerMask: 268435455
-             });
-             UU.model.nodes.setWorldSource(yU.row, UU.model.view.worldMatrix), UU.camera = oU.activeCamera = yU
-           }(UU, yU), (0, RU.i)(UU, ((UU, oU, yU) => (0, DU.h)(UU, oU, yU, kU.c)))
+         DEFAULT_FONT_SIZE: 47,
+         DEFAULT_SUBTITLE_FONT_SIZE: 30,
+         HORIZONTAL_PADDING: 30,
+         VERTICAL_PADDING: 22,
+         TEXT_SHADOW_WIDTH: 2,
+         LINE_SPACING: 8,
+         EFFECT_ICON_SIZE: 70
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L374-L413` → after: `L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/269.js#L420) · [Before (L374-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/269.js#L374-L413)

```diff
-       uZU: () => {},
-       setBabylonFog: () => {},
-       fZU: tU,
-       qnU: () => {},
-       linesFromArrays: (UU, oU, yU) => (0, DU.h)(UU, oU, yU, MU),
-       MC: () => {},
-       ynU: tU
-     };
-     var LU = yU(56155),
-       IU = yU(56169),
-       BU = yU(56181);
-     class jU {
-       constructor(UU) {
-         this.deviceLost = void 0, this.lost = !1, this.refusedFrames = 0, this.refused = void 0;
-         const oU = new Promise((UU => {
-           this.refused = UU
- ... (24 more removed lines; see GitHub link above)
+       NU = 41;
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L416` → after: `L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/269.js#L423) · [Before (L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/269.js#L416)

```diff
-       return Math.max(4, 4 * Math.ceil(UU / 4))
+       return `bolder ${UU}px 'Jetbrains Mono'`
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L419-L426` → after: `L426-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L426-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/269.js#L426-L427) · [Before (L419-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/269.js#L419-L426)

```diff
-     function XU(UU, oU, yU, qU) {
-       const RU = UU.createBuffer({
-         label: qU,
-         size: uU(oU.byteLength),
-         usage: yU,
-         mappedAtCreation: !0
-       });
-       return new Uint8Array(RU.getMappedRange(), 0, oU.byteLength).set(new Uint8Array(oU.buffer, oU.byteOffset, oU.byteLength)), RU.unmap(), RU
+     function AU(UU) {
+       return "object" === typeof UU && null !== UU
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L430` → after: `L431-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L431-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/269.js#L431-L432) · [Before (L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/269.js#L430)

```diff
-       return Math.floor(Math.log2(Math.max(UU, oU))) + 1
+       const FU = "number" === typeof UU ? UU : "string" === typeof UU ? Number(UU.replace("px", "")) : NaN;
+       return Number.isFinite(FU) && FU > 0 ? FU : uU
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L433-L489` → after: `L435-L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L435-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/269.js#L435-L436) · [Before (L433-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/269.js#L433-L489)

```diff
-     function WU(UU, oU, yU, qU, RU, DU) {
-       const VU = UU.createTexture({
-           label: DU,
-           size: {
-             width: yU,
-             height: qU,
-             depthOrArrayLayers: RU
-           },
-           format: "rgba8unorm",
-           mipLevelCount: EU(yU, qU),
-           usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
-         }),
-         kU = (oU, yU, qU, DU) => {
-           UU.queue.writeTexture({
-             texture: VU,
-             mipLevel: yU
- ... (41 more removed lines; see GitHub link above)
+     function WU(UU) {
+       return AU(UU) ? UU : void 0
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L497-L523` → after: `L440-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L440-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/269.js#L440-L441) · [Before (L497-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/269.js#L497-L523)

```diff
-       if (UU.startsWith("data:")) {
-         const oU = UU.search(/[;,]/);
-         return `data:${oU>5?UU.slice(5,oU):""} URL of ${UU.length} characters`
-       }
-       return UU.length > 80 ? `${UU.slice(0,80)}...` : UU
-     }
-     async function fU(UU) {
-       const oU = await fetch(UU);
-       if (!oU.ok) throw new Error(`${iU(UU)}: ${oU.status} ${oU.statusText}`);
-       return createImageBitmap(await oU.blob(), cU)
-     }
-     async function Uo(UU) {
-       const oU = await fU(UU),
-         yU = new OffscreenCanvas(oU.width, oU.height),
-         qU = yU.getContext("2d", {
-           willReadFrequently: !0
- ... (11 more removed lines; see GitHub link above)
+       const uU = "number" === typeof UU ? tU.E[UU] : UU;
+       return "string" === typeof uU && Object.hasOwn(tU.k, uU) ? tU.k[uU] : void 0
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L527-L558` → after: `L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/269.js#L445) · [Before (L527-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/269.js#L527-L558)

```diff
-       return (0, SU.g)(UU, oU.urls, (async () => {
-         const yU = await Promise.all(oU.urls.map((async (UU, yU) => {
-             var qU, RU, DU, VU, kU;
-             return null !== (VU = null !== (RU = null === (DU = oU.pixels) || void 0 === DU ? void 0 : DU[yU]) && void 0 !== RU ? RU : null, kU = oU.layerWidth, qU = null !== VU && void 0 !== VU && VU.byteLength && kU && VU.byteLength % (kU * kU * 4) === 0 ? {
-               pixels: VU,
-               layerWidth: kU,
-               layers: VU.byteLength / (kU * kU * 4)
-             } : null) && void 0 !== qU ? qU : await async function(UU) {
-               const {
-                 pixels: oU,
-                 width: yU
-               } = await Uo(UU);
-               return {
-                 pixels: oU,
-                 layerWidth: yU,
-                 layers: oU.byteLength / (yU * yU * 4)
- ... (16 more removed lines; see GitHub link above)
+       return "string" === typeof UU ? UU : AU(UU) ? "string" === typeof UU.translationKey ? uU.translate(UU.translationKey, UU.params).map((UU => "string" === typeof UU ? UU : UU.icon)).join("") : "string" === typeof UU.entityName ? uU.shownPlayerName(UU.entityName) : "" : void 0 … [truncated]
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L591-L594` → after: `L448-L506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L448-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/269.js#L448-L506) · [Before (L591-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/269.js#L591-L594)

```diff
-     function Ro(UU) {
-       for (const oU of (0, dU.j)(UU))
-         if (!qo.has((0, dU.i)(oU))) return !1;
-       return !0
+     function LU(UU, uU, FU, tU) {
+       if (!Array.isArray(UU)) return [];
+       const gU = [];
+       for (const dU of UU) {
+         var pU, NU;
+         if (AU(dU) && "chatTag" in dU) {
+           gU.push({
+             kind: "rank",
+             rank: dU
+           });
+           continue
+         }
+         if (AU(dU) && "icon" in dU && !("mainRGB" in dU)) {
+           const UU = WU(dU.style);
+           gU.push({
+             kind: "icon",
+ ... (43 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L598-L605` → after: `L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/269.js#L510) · [Before (L598-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/269.js#L598-L605)

```diff
-       const oU = qo.get(UU);
-       if (!oU) return null;
-       const [yU, qU, RU] = oU;
-       return {
-         srcFactor: yo.get(yU),
-         dstFactor: yo.get(qU),
-         operation: RU
-       }
+       return void 0 !== UU && "rank" !== UU.kind
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L609-L610` → after: `L513-L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L513-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/269.js#L513-L516) · [Before (L609-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/269.js#L609-L610)

```diff
-     function ko(UU) {
-       Vo = UU
+     function bU(UU, uU) {
+       const FU = eU(UU),
+         tU = eU(uU);
+       return void 0 === UU && !tU || !FU && void 0 === uU ? 0 : FU !== tU ? .5 * nU.HORIZONTAL_PADDING : 0
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L615` → after: `L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/269.js#L520) · [Before (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/269.js#L615)

```diff
-       return Mo.has(UU)
+       return "rank" === UU.kind ? nU.DEFAULT_FONT_SIZE : UU.size
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L618-L621` → after: `L523-L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L523-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/269.js#L523-L527) · [Before (L618-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/269.js#L618-L621)

```diff
-     function no(UU, oU, yU, qU) {
-       let RU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
-       var DU;
-       Zo(UU) || (null === (DU = Vo) || void 0 === DU || DU(oU, yU, qU, RU))
+     function CU(UU, uU, FU) {
+       return "icon" === UU.kind ? UU.size : "rank" === UU.kind ? UU.rank.icon === tU.r ? gU.c + nU.HORIZONTAL_PADDING : function(UU, uU) {
+         const FU = uU.rankIcon(UU.rank.icon);
+         return FU ? NU * (FU.width / FU.height) : NU
+       }(UU, FU) + nU.HORIZONTAL_PADDING : (FU.glyphsShown(UU.text), uU.font = dU(UU.size), uU.measureText(UU.text).width)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L623-L633` → after: `L529-L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L529-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/269.js#L529-L545) · [Before (L623-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/269.js#L623-L633)

```diff
-     class To {
-       constructor(UU) {
-         this.resources = UU, this.matrixKey = {
-           capacity: 0
-         }, this.attributesKey = {
-           capacity: 0
-         }, this.inputs = Object.create(null);
-         for (let oU = 0; oU < 4; oU++) this.inputs[`world${oU}`] = new po(this.matrixKey, 16 * oU, 64, 4)
-       }
-       release() {
-         this.resources.liveUploads.delete(this), this.resources.bufferDeleted(this.matrixKey), this.resources.bufferDeleted(this.attributesKey)
+ 
+     function vU(UU, uU, FU) {
+       if (0 === UU.length) return {
+         width: 0,
+         height: 0,
+         sizes: []
+       };
+       let tU = 0;
+       for (const pU of UU) tU = Math.max(tU, qU(pU));
+       const aU = [];
+       let gU = bU(void 0, UU[0]);
+       for (let pU = 0; pU < UU.length; pU++) {
+         const tU = gU;
+         gU += CU(UU[pU], uU, FU), gU += bU(UU[pU], UU[pU + 1]), aU.push({
+           x: tU,
+           width: gU - tU
+ ... (1 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L635-L636` → after: `L547-L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L547-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/269.js#L547-L550) · [Before (L635-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/269.js#L635-L636)

```diff
-       bind(UU, oU) {
-         this.resources.liveUploads.add(this), this.resources.vertexBufferCreated(this.matrixKey, UU, !0), oU && this.resources.vertexBufferCreated(this.attributesKey, oU, !0)
+       return {
+         width: gU,
+         height: tU + nU.VERTICAL_PADDING,
+         sizes: aU
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L639-L682` → after: `L553-L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L553-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/269.js#L553-L558) · [Before (L639-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/269.js#L639-L682)

```diff
-     class ho extends To {
-       constructor(UU, oU, yU) {
-         super(UU), this.mesh = oU, this.rowStride = void 0, this.matrices = null, this.attributes = null;
-         const qU = this.inputs;
-         let RU = 0;
-         for (const {
-             size: VU
-           }
-           of yU) RU += VU;
-         for (const {
-             name: VU,
-             offset: kU,
-             size: MU,
-             type: ZU
-           }
-           of yU) qU[VU] = new po(this.attributesKey, 4 * kU, 4 * RU, MU, !0, ZU);
- ... (28 more removed lines; see GitHub link above)
+ 
+     function iU(UU, uU, FU, tU, aU, gU, pU) {
+       uU += bU(void 0, UU[0]);
+       for (let nU = 0; nU < UU.length; nU++) {
+         const NU = sU(UU[nU], uU, FU, tU, aU, gU, pU);
+         uU += 0 === NU ? 0 : NU + bU(UU[nU], UU[nU + 1])
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L762` → after: `L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/269.js#L562) · [Before (L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/269.js#L762)

```diff
-     function Ko(UU, oU, yU) {
+     function sU(UU, uU, FU, aU, AU, oU, WU, KU) {
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L764-L788` → after: `L564-L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L564-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/269.js#L564-L608) · [Before (L764-L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/269.js#L764-L788)

```diff
-       let RU = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
-         DU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : wo;
-       const VU = null !== (qU = oU._colorFormat) && void 0 !== qU ? qU : "bgra8unorm",
-         kU = RU ? 15 : 0;
-       return yU ? {
-         ...UU,
-         targets: [{
-           format: VU,
-           blend: {
-             color: yU,
-             alpha: DU
-           },
-           writeMask: kU
-         }]
-       } : {
-         ...UU,
- ... (9 more removed lines; see GitHub link above)
+       if ("icon" === UU.kind) {
+         const tU = (0, pU.f)(UU.icon);
+         var LU;
+         if (tU) return function(UU, uU, FU, tU, aU, gU) {
+           const pU = tU / Math.max(UU.width, UU.height);
+           PU(gU, new Path2D(UU.path), uU + (tU - UU.width * pU) / 2, FU + (tU - UU.height * pU) / 2, pU, aU, "black")
+         }(tU, uU, FU + nU.VERTICAL_PADDING / 2, UU.size, null !== (LU = UU.colour) && void 0 !== LU ? LU : "white", AU), UU.size;
+         const aU = oU.iconImage(UU.icon);
+         return aU && WU.push({
+           image: aU,
+           x: uU,
+           y: FU + nU.VERTICAL_PADDING / 2,
+           size: UU.size
+         }), UU.size
+       }
+       if ("rank" === UU.kind) {
+ ... (29 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L792-L796` → after: `L612-L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L612-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/269.js#L612-L618) · [Before (L792-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/269.js#L792-L796)

```diff
-       UU._renderables.push(oU)
-     }
- 
-     function eo(UU) {
-       return UU._device
+       for (const {
+           image: FU,
+           x: tU,
+           y: aU,
+           size: gU
+         }
+         of UU) uU.imageSmoothingEnabled = !1, uU.drawImage(FU, tU, aU, gU, gU)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L799-L801` → after: `L621-L625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L621-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/269.js#L621-L625) · [Before (L799-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/269.js#L799-L801)

```diff
-     function so(UU) {
-       var oU, yU;
-       return null !== (oU = null === (yU = UU._frameGraph) || void 0 === yU ? void 0 : yU._tasks) && void 0 !== oU ? oU : []
+     function PU(UU, uU, FU, tU, aU, gU, pU) {
+       const NU = nU.TEXT_SHADOW_WIDTH;
+       for (const nU of [-1, 1])
+         for (const gU of [-1, 1]) hU(UU, uU, FU + NU * nU, tU + NU * gU, aU, pU);
+       hU(UU, uU, FU, tU, aU, gU)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L804-L805` → after: `L628-L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L628-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/269.js#L628-L629) · [Before (L804-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/269.js#L804-L805)

```diff
-     function ro(UU) {
-       return UU._currentEncoder
+     function hU(UU, uU, FU, tU, aU, gU) {
+       UU.save(), UU.translate(FU, tU), UU.scale(aU, aU), UU.fillStyle = gU, UU.fill(uU), UU.restore()
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L809-L917` → after: `L662-L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L662-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/269.js#L662-L665) · [Before (L809-L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/269.js#L809-L917)

```diff
-       return UU.createBindGroupLayout({
-         label: "lite-scene-equivalent",
-         entries: [{
-           binding: 0,
-           visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
-           buffer: {
-             type: "uniform"
-           }
-         }, {
-           binding: 1,
-           visibility: GPUShaderStage.FRAGMENT,
-           buffer: {
-             type: "uniform"
-           }
-         }]
-       })
- ... (93 more removed lines; see GitHub link above)
+       return UU.split(",").map((UU => {
+         const [uU, FU = uU] = UU.slice(2).split("-");
+         return [parseInt(uU, 16), parseInt(FU, 16)]
+       }))
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L920-L948` → after: `L668-L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L668-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/269.js#L668-L671) · [Before (L920-L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/269.js#L920-L948)

```diff
-       A: .15,
-       B: .5,
-       C: .1,
-       D: .2,
-       E: .02,
-       F: .3
-     };
-     const jo = 1 / function(UU) {
-       const {
-         A: oU,
-         B: yU,
-         C: qU,
-         D: RU,
-         E: DU,
-         F: VU
-       } = Bo;
- ... (13 more removed lines; see GitHub link above)
+         latin: CU(bU),
+         rest: CU(qU)
+       },
+       iU = new RegExp(`[${vU.rest.map((UU=>{let[uU,FU]=UU;return`\\u{${uU.toString(16)}}-\\u{${FU.toString(16)}}`})).join("")}]`, "u");
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L951-L1053` → after: `L674-L675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L674-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/269.js#L674-L675) · [Before (L951-L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/269.js#L951-L1053)

```diff
-       return Xo.replace(new RegExp(`\\b(${Eo.join("|")})\\b`, "g"), (oU => Wo(oU, UU)))
-     }
- 
-     function io(UU, oU, yU) {
-       return {
-         position: oU,
-         exposure: `${UU}.exposure`,
-         turbidity: `${UU}.turbidity`,
-         rayleigh: `${UU}.rayleigh`,
-         zenithOffset: `${UU}.zenithOffset`,
-         tint: yU
-       }
-     }
-     const fo = [128, 64],
-       Uy = {
-         texture: "earthSkyLut",
- ... (87 more removed lines; see GitHub link above)
+       return uU => {
+         console.warn(`[bloxd-wasm-client] the text font's ${UU} file did not load`, uU)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L1056-L1143` → after: `L678-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L678-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/269.js#L678-L699) · [Before (L1056-L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/269.js#L1056-L1143)

```diff
-     const Vy = [{
-         name: "fogColour",
-         type: "vec3"
-       }, {
-         name: "sunOpacity",
-         type: "float"
-       }, {
-         name: "skyLightColour",
-         type: "vec3"
-       }, {
-         name: "moonOpacity",
-         type: "float"
-       }, {
-         name: "ambientLightColour",
-         type: "vec3"
-       }, {
- ... (72 more removed lines; see GitHub link above)
+     const GU = ["latin", "rest"];
+     const PU = new Set,
+       hU = new Set;
+     let EU = !1;
+     var yU = FU(39233),
+       cU = FU(10104),
+       zU = FU(9484),
+       JU = FU(9655),
+       SU = FU(9784),
+       ZU = FU(9922),
+       jU = FU(9936),
+       QU = FU(9948),
+       rU = FU(39134);
+     const IU = {
+         youtube: cU.f,
+         "person-military-pointing": zU.f,
+ ... (6 more added lines; see GitHub link above)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L1145` → after: `L701-L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L701-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/269.js#L701-L707) · [Before (L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/269.js#L1145)

```diff
-       Ty = 0,
+       kU = new Map(Object.entries(IU).map((UU => {
+         let [uU, FU] = UU;
+         return [uU, (0, rU.c)(FU)]
+       })));
+     let BU = !1;
+     const MU = new Set;
+     const XU = 397,
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L1147-L1219` → after: `L709-L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L709-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/269.js#L709-L714) · [Before (L1147-L1219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/269.js#L1147-L1219)

```diff
-       Py = 2,
-       py = "bloxdSpSky",
-       my = "bloxdSpScatter",
-       Cy = ["position", "direction", "screenPosition", "luminance", "turbidity", "rayleigh", "yCameraOffset", "tint", "fogColour", "fogAlpha", "sunOpacity", "moonOpacity", "starOpacity", "skyLightColour", "ambientLightColour"];
- 
-     function wy(UU, oU) {
-       const yU = `${No.j}.lit != 0u`,
-         qU = {
-           ...oU,
-           luminance: `${UU}.exposure`,
-           turbidity: `${UU}.turbidity`,
-           rayleigh: `${UU}.rayleigh`,
-           yCameraOffset: `${UU}.zenithOffset.y`,
-           fogColour: `${UU}.fogColour`,
-           sunOpacity: `${UU}.sunOpacity`,
-           moonOpacity: `${UU}.moonOpacity`,
- ... (57 more removed lines; see GitHub link above)
+       fU = {
+         translate: UU => [UU],
+         keyBindingText: UU => UU,
+         socialBadge: () => null,
+         hiddenNames: {},
+         loadsFontRest: !1
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L1221-L1337` → after: `L716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/269.js#L716) · [Before (L1221-L1337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/269.js#L1221-L1337)

```diff
-       kU();
-       for (const MU of UU.split("\n")) {
-         const UU = ry.exec(MU);
-         if (!UU) {
-           DU() && qU.push(VU ? Oy(MU, VU, yU) : MU);
-           continue
-         }
-         const oU = UU[1],
-           ZU = UU[2].trim();
-         if ("ifdef" === oU || "ifndef" === oU || "if" === oU) {
-           const UU = DU(),
-             qU = "if" === oU ? Jy(ZU, yU) : yU.has(ZU) === ("ifdef" === oU);
-           RU.push({
-             active: UU && qU,
-             parentActive: UU,
-             taken: qU
- ... (101 more removed lines; see GitHub link above)
+     let lU = null,
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L1339-L1353` → after: `L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/269.js#L718) · [Before (L1339-L1353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/269.js#L1339-L1353)

```diff
-       zy = 1,
-       vy = 2,
-       ty = 3,
-       gy = 64,
-       Ly = 512,
-       Iy = 4 * xy,
-       By = 1536,
-       jy = Iy + xy * By,
-       Sy = 1073741824,
-       dy = jy + 1;
- 
-     function uy(UU, oU) {
-       const yU = UU % oU;
-       return yU < 0 ? yU + oU : yU
-     }
+       TU = "none";
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L1355-L1365` → after: `L720-L721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L720-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/269.js#L720-L721) · [Before (L1355-L1365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/269.js#L1355-L1365)

```diff
-     function Xy(UU, oU, yU) {
-       return qU = uy(UU, by[0]), RU = uy(oU, by[1]), DU = uy(yU, by[2]), qU + by[0] * (RU + by[1] * DU);
-       var qU, RU, DU
-     }
- 
-     function Ey(UU, oU, yU) {
-       return UU + 8 * (oU + 8 * yU)
-     }
- 
-     function Wy(UU, oU, yU) {
-       return UU + 4 * (oU + 4 * yU)
+     function HU() {
+       return OU
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L1367-L1371` → after: `L723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/269.js#L723) · [Before (L1367-L1371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/269.js#L1367-L1371)

```diff
-     const cy = 65535,
-       iy = 0,
-       fy = 1,
-       Uq = 2,
-       oq = 3;
+     const mU = new Set;
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L1374` → after: `L726-L728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L726-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/269.js#L726-L728) · [Before (L1374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/269.js#L1374)

```diff
-       return Math.ceil(UU * UU / 32)
+       return mU.add(UU), () => {
+         mU.delete(UU)
+       }
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L1390-L1404` → after: `L731-L761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L731-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/269.js#L731-L761) · [Before (L1390-L1404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/269.js#L1390-L1404)

```diff
-     function Cq(UU, oU, yU, qU) {
-       ! function(UU, oU, yU) {
-         const [qU, RU, DU] = [UU[0], UU[1], UU[2]];
-         let VU, kU, MU;
-         Math.abs(RU) < .99 ? (VU = DU, kU = 0, MU = -qU) : (VU = -RU, kU = qU, MU = 0);
-         const ZU = Math.hypot(VU, kU, MU);
-         oU[0] = VU / ZU, oU[1] = kU / ZU, oU[2] = MU / ZU, yU[0] = RU * oU[2] - DU * oU[1], yU[1] = DU * oU[0] - qU * oU[2], yU[2] = qU * oU[1] - RU * oU[0]
-       }(qU, pq, mq);
-       const RU = 1 / 32;
-       for (const [DU, VU] of [
-           [0, pq],
-           [4, mq]
-         ]) {
-         for (let yU = 0; yU < 3; yU++) UU[oU + DU + yU] = VU[yU] * RU;
-         UU[oU + DU + 3] = -(VU[0] * yU[0] + VU[1] * yU[1] + VU[2] * yU[2]) * RU
+     function YU() {
+       OU++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? (PU.clear(), hU.clear(), EU = !1, TU = "all") : "none" === TU && (TU = "notBoards");
+       for (const UU of mU) UU()
+     }(0, WU.p)((() => {
+       YU(!1)
+     })), (0, NU.r)((() => {
+       (function() {
+         const UU = BU;
+         return BU = !1, UU
+       })() && YU(!1)
+     }));
+     const VU = new class {
+       constructor(UU) {
+         this.loaded = UU, this.latin = null, this.landed = new Set, this.rest = null, this.restWanted = !1
+       }
+       load() {
+ ... (15 more added lines; see GitHub link above)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L1406-L1409` → after: `L763-L764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L763-L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/269.js#L763-L764) · [Before (L1406-L1409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/269.js#L1406-L1409)

```diff
-     }
-     class wq {
-       constructor() {
-         this.words = new Uint32Array(hq), this.parts = 0, this.refs = 0, this.floats = new Float32Array(this.words.buffer), this.rects = new Int32Array(16384), this.counts = new Uint32Array(16384), this.inverse = new Float64Array(16), this.view = new Float32Array(8), this.viewAt  … [truncated]
+       land(UU) {
+         this.landed.add(UU), this.loaded(UU)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L1411-L1417` → after: `L766-L767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L766-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/269.js#L766-L767) · [Before (L1411-L1417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/269.js#L1411-L1417)

```diff
-       OT(UU, oU) {
-         this.parts = 0, this.refs = 0, this.view = UU, this.viewAt = oU;
-         const yU = UU[oU + 1] * UU[oU + 6] - UU[oU + 2] * UU[oU + 5],
-           qU = UU[oU + 2] * UU[oU + 4] - UU[oU] * UU[oU + 6],
-           RU = UU[oU] * UU[oU + 5] - UU[oU + 1] * UU[oU + 4],
-           DU = Math.hypot(yU, qU, RU) || 1;
-         this.light[0] = yU / DU, this.light[1] = qU / DU, this.light[2] = RU / DU
+       drawsWithout(UU, uU) {
+         return !this.landed.has(UU) && ("latin" === UU || iU.test(uU) || uU.includes("\\u"))
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L1419-L1488` → after: `L769-L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L769-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/269.js#L769-L771) · [Before (L1419-L1488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/269.js#L1419-L1488)

```diff
-       add(UU, oU) {
-         let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         if (this.parts >= Mq || ! function(UU, oU, yU) {
-             const qU = UU[oU],
-               RU = UU[oU + 1],
-               DU = UU[oU + 2],
-               VU = UU[oU + 3],
-               kU = UU[oU + 4],
-               MU = UU[oU + 5],
-               ZU = UU[oU + 6],
-               nU = UU[oU + 7],
-               TU = UU[oU + 8],
-               hU = UU[oU + 9],
-               PU = UU[oU + 10],
-               pU = UU[oU + 11],
-               mU = UU[oU + 12],
- ... (54 more removed lines; see GitHub link above)
+       loadRest() {
+         var UU;
+         this.restWanted || (this.restWanted = !0, null === (UU = this.rest) || void 0 === UU || UU.load())
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L1490-L1528` → after: `L773-L776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L773-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/269.js#L773-L776) · [Before (L1490-L1528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/269.js#L1490-L1528)

```diff
-       finish() {
-         const UU = kq,
-           {
-             counts: oU,
-             rects: yU,
-             words: qU
-           } = this;
-         oU.fill(0);
-         let RU = 0,
-           DU = 0;
-         for (; DU < this.parts; DU++) {
-           const qU = 4 * DU,
-             VU = (yU[qU + 2] - yU[qU] + 1) * (yU[qU + 3] - yU[qU + 1] + 1);
-           if (RU + VU > 65536) break;
-           RU += VU;
-           for (let RU = yU[qU + 1]; RU <= yU[qU + 3]; RU++)
- ... (23 more removed lines; see GitHub link above)
+       async untilLoadedFor(UU) {
+         await this.load(), this.loadFor(UU), await document.fonts.load(`16px '${eU}'`, UU).catch((uU => {
+           console.warn("[bloxd-wasm-client] the text font did not load for", UU, uU)
+         }))
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L1530-L1578` → after: `L778-L779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L778-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/269.js#L778-L779) · [Before (L1530-L1578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/269.js#L1530-L1578)

```diff
-     }
- 
-     function Kq(UU) {
-       return Math.min(127, Math.max(0, Math.floor((.5 * UU + .5) * kq)))
-     }
- 
-     function Fq(UU, oU, yU, qU, RU) {
-       for (let DU = 0; DU < 4; DU++)
-         for (let VU = 0; VU < 4; VU++) RU[4 * DU + VU] = UU[oU + 4 * DU] * yU[qU + VU] + UU[oU + 4 * DU + 1] * yU[qU + 4 + VU] + UU[oU + 4 * DU + 2] * yU[qU + 8 + VU] + UU[oU + 4 * DU + 3] * yU[qU + 12 + VU]
-     }
- 
-     function eq(UU, oU, yU, qU, RU) {
-       const DU = UU[0] - oU,
-         VU = UU[1] - yU,
-         kU = UU[2] - qU,
-         MU = UU[3] - oU,
- ... (33 more removed lines; see GitHub link above)
+       loadFor(UU) {
+         !this.restWanted && iU.test(UU) && this.loadRest()
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L1580-L1584` → after: `L781-L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L781-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/269.js#L781-L785) · [Before (L1580-L1584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/269.js#L1580-L1584)

```diff
-       return !0
-     }
-     const lq = new Float32Array(1);
-     new Uint32Array(lq.buffer);
-     var sq = yU(41771);
+     }((UU => {
+       YU(function(UU) {
+         return PU.has(UU)
+       }(UU))
+     }));
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L1587-L1588` → after: `L788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/269.js#L788) · [Before (L1587-L1588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/269.js#L1587-L1588)

```diff
-       const [oU, yU, qU] = sq.q;
-       return `struct BloxdSpSunShadow {\n\teyeChunk: vec3i,\n\tstaleCount: u32,\n\tvolumeLo: vec3i,\n\tentityX: vec4f,\n\tentityY: vec4f,\n\tstale: array<vec4i, 4>,\n}\n@group(${UU.group}) @binding(${UU.uniform}) var<uniform> bloxdSpSunShadow: BloxdSpSunShadow;\nfn bloxdSpVolumeT … [truncated]
+       Object.assign(fU, UU), fU.loadsFontRest && VU.loadRest(), YU(!1)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L1592-L1607` → after: `L792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/269.js#L792) · [Before (L1592-L1607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/269.js#L1592-L1607)

```diff
-       let oU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-         yU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-         qU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       const [RU, DU, VU] = by, [kU, MU, ZU] = Hy, nU = Math.log2(Ay), TU = qU ? "var<private> bloxdSpCrossed: bool;\n" : "", hU = qU ? "\t\t\tbloxdSpCrossed = true;\n" : "";
-       return `@group(${UU.group}) @binding(${UU.MP}) var<storage, read> bloxdSpShadowVoxels: array<u32>;\n@group(${UU.group}) @binding(${UU.special}) var<storage, read> bloxdSpShadowSpecial: array<u32>;\n${yU?"var<private> bloxdSpPlaneTolerance: f32;\n":""}${TU}struct BloxdSpBoxE … [truncated]
-     }
-     const Oq = {
-       group: 0,
-       uniform: 0,
-       MP: 1,
-       special: 2,
-       work: 3,
-       volume: 4
-     };
- 
-     function Jq() {
+       if (UU === lU) return;
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L1609-L1644` → after: `L794-L802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L794-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/269.js#L794-L802) · [Before (L1609-L1644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/269.js#L1609-L1644)

```diff
-       return `${rq(UU)}${aq(UU,!1,!1,!0)}struct BloxdSpVolumeBox {\n\tlo: vec3i,\n\tfirst: u32,\n\tsize: vec3u,\n}\nstruct BloxdSpVolumeWork {\n\tlight: vec3f,\n\tboxes: u32,\n\tbox: array<BloxdSpVolumeBox, ${sq.c}>,\n}\n@group(${UU.group}) @binding(${UU.work}) var<uniform> bloxd … [truncated]
-     }
-     const Gq = 2;
-     const Yq = "fn bloxdSpNormalCode(n: vec3f) -> f32 {\n\tlet a = abs(n);\n\tif (a.x >= a.y && a.x >= a.z) {\n\t\treturn select(1.0, 0.0, n.x > 0.0);\n\t}\n\tif (a.y >= a.z) {\n\t\treturn select(3.0, 2.0, n.y > 0.0);\n\t}\n\treturn select(5.0, 4.0, n.z > 0.0);\n}\n";
- 
-     function Qq(UU, oU) {
-       let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "trace";
-       const qU = `var<private> bloxdSpShadowPosition: vec3f;\nfn bloxdSpShadowLight() -> vec4f {\n\t// Towards the sun or moon, as the CPU works it out (sunShadowLight)\n\tlet bloxdSpLight = -${oU.shadowDirection};\n\treturn vec4f(bloxdSpLight, smoothstep(0.0, 0.1, bloxdSpLight.y … [truncated]
-         RU = "trace" === yU || "lit" === yU,
-         DU = "maskEdge" === yU ? "bloxdSpMaskEdge()" : "textureLoad(bloxdSpShadowMask, bloxdSpShadowPixel, 0).r",
-         VU = RU ? `\tlet bloxdSpOrigin = bloxdSpShadowPosition + bloxdSpShadowNormal * 0.25;\n\tlet bloxdSpMarch = bloxdSpShadowMarch(bloxdSpOrigin, bloxdSpLight.xyz, ${oU.renderOffset}, 64, true);\n\tvar bloxdSpLit = bloxdSpMarch.w;\n\tif (bloxdSpLit < 0.0) {\n\t\t// Out of step … [truncated]
-         kU = UU.sunShadow ? `var<private> bloxdSpShadowNormal: vec3f;\nvar<private> bloxdSpShadowEmissive: bool;\nvar<private> bloxdSpShadowFirstPerson: bool;\n${RU?function(){const[UU,oU,yU]=sq.q;return`fn bloxdSpRayFresh(o: vec3f, d: vec3f, offset: vec3i) -> bool {\n\tif (bloxd … [truncated]
-         MU = UU.airShadow ? `fn bloxdAirShadow(bloxdSpT: f32) -> f32 {\n\tlet bloxdSpLight = bloxdSpShadowLight();\n\tlet bloxdSpAt = mix(${oU.eyePosition}, bloxdSpShadowPosition, clamp(bloxdSpT, 0.0, 1.0));\n\treturn bloxdSpLight.w * bloxdSpVolumeAt(bloxdSpAt, ${oU.renderOffset} … [truncated]
-       return `${qU}${kU}${MU}`
-     }
-     const Aq = "bloxdSpOwnTexture";
- ... (20 more removed lines; see GitHub link above)
+       lU = UU,
+         function(UU) {
+           if (EU) return !0;
+           const uU = UU.flatMap((UU => null === UU ? [] : [(0, xU.yc)(UU)]));
+           for (const FU of hU)
+             for (const UU of uU)
+               if (FU.includes(UU)) return !0;
+           return !1
+         }([uU, UU]) && YU()
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L1648-L1652` → after: `L806-L807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L806-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/269.js#L806-L807) · [Before (L1648-L1652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/269.js#L1648-L1652)

```diff
-       return UU.sunShadow || UU.airShadow
-     }
- 
-     function Lq(UU, oU) {
-       return oU && gq(UU)
+       if ("none" === TU || null === UU) return;
+       UU(XU, "all" === TU ? 0 : RU, new Uint8Array(0)) && (TU = "none")
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L1654-L1657` → after: `L809-L810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L809-L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/269.js#L809-L810) · [Before (L1654-L1657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/269.js#L1654-L1657)

```diff
-     const Iq = {
-       group: No.e,
-       ...No.y
-     };
+     const Fu = new Map,
+       tu = new Map;
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L1659-L1676` → after: `L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/269.js#L812) · [Before (L1659-L1676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/269.js#L1659-L1676)

```diff
-     function Bq(UU, oU) {
-       let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "trace";
-       if (!gq(UU)) return "";
-       if (oU) {
-         const oU = Iq,
-           RU = "trace" === yU || "lit" === yU;
-         let DU = "";
-         UU.sunShadow && (DU = RU ? `${aq(oU,!0,"lit"===yU)}${qU=oU,`@group(${qU.group}) @binding(${qU.entities}) var<storage, read> bloxdSpShadowEntities: array<u32>;\n@group(${qU.group}) @binding(${qU.entityGrids}) var<storage, read> bloxdSpShadowEntityGrids: array<u32>;\nfn blo … [truncated]
-           const qU = `@group(${UU}) @binding(${oU}) var bloxdSpShadowMask: texture_2d<f32>;\nvar<private> bloxdSpShadowPixel: vec2i;\n`;
-           return yU ? `${qU}var<private> bloxdSpShadowZ: f32;\nvar<private> bloxdSpShadowDz: vec2f;\n${Yq}fn bloxdSpMaskEdge() -> f32 {\n\tlet code = bloxdSpNormalCode(bloxdSpShadowNormal);\n\tlet tolerance = abs(bloxdSpShadowDz.x) + abs(bloxdSpShadowDz.y) + 1e-7;\n\tlet m = text … [truncated]
-         }(oU.group, No.B, "maskEdge" === yU));
-         const VU = {
-           shadowDirection: `${No.j}.shadowDirection`,
-           renderOffset: `${No.j}.renderOffset`,
-           eyePosition: `${No.j}.eyePosition`
-         };
- ... (2 more removed lines; see GitHub link above)
+     function au(UU, uU, FU) {
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L1678-L1679` → after: `L814-L851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L814-L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/269.js#L814-L851) · [Before (L1678-L1679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/269.js#L1678-L1679)

```diff
-       return `${UU.sunShadow?"fn bloxdShadow() -> f32 {\n\treturn 1.0;\n}\n":""}${UU.airShadow?"fn bloxdAirShadow(bloxdSpT: f32) -> f32 {\n\treturn 1.0;\n}\nfn bloxdAirShadowSteps(bloxdSpOffset: f32, bloxdSpCount: u32) -> f32 {\n\treturn 1.0;\n}\n":""}`
-     }
+       const aU = FU ? `${UU}#${FU.join(",")}` : UU,
+         gU = Fu.get(aU);
+       if (gU) return gU.image;
+       const pU = {
+         image: null !== (tU = tu.get(aU)) && void 0 !== tU ? tU : null
+       };
+       return Fu.set(aU, pU), uU().then((async UU => {
+         if (null === UU) return null;
+         const uU = new Image;
+         uU.crossOrigin = "anonymous", uU.src = UU, await uU.decode();
+         const tU = await createImageBitmap(uU);
+         if (!FU) return tU;
+         try {
+           return function(UU, uU) {
+             let [FU, tU, aU] = uU;
+             const gU = (0, dU.d)(UU.width, UU.height),
+ ... (22 more added lines; see GitHub link above)
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L1681-L1690` → after: `L853-L854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L853-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/269.js#L853-L854) · [Before (L1681-L1690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/269.js#L1681-L1690)

```diff
-     function jq(UU, oU, yU, qU) {
-       let RU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "trace";
-       if (!oU) return "";
-       const DU = (VU = "fragmentInputs.vPositionW", kU = UU.sunShadow ? {
-         normal: yU,
-         flags: qU
-       } : null, `\n\tbloxdSpShadowPosition = ${VU};\n${kU?`\tbloxdSpShadowNormal = normalize(${kU.normal});\n\tbloxdSpShadowEmissive = (${kU.flags} & ${Ho.e.emissive}u) != 0u;\n\tbloxdSpShadowFirstPerson = (${kU.flags} & ${Ho.i}u) != 0u;\n`:""}`);
-       var VU, kU;
-       return UU.sunShadow && ("mask" === RU || "maskEdge" === RU) ? `${DU}${MU="fragmentInputs.position",ZU="maskEdge"===RU,`\n\tbloxdSpShadowPixel = vec2i(${MU}.xy);\n${ZU?`\tbloxdSpShadowZ = ${MU}.z;\n\tbloxdSpShadowDz = vec2f(dpdx(${MU}.z), dpdy(${MU}.z));\n`:""}`}` : DU;
-       var MU, ZU
+     function nu() {
+       (0, yU.e)().catch((() => {}))
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L1698-L1699` → after: `L858-L861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L858-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/269.js#L858-L861) · [Before (L1698-L1699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/269.js#L1698-L1699)

```diff
-       const oU = "vertexOutputs.vPackTexture";
-       return `\t${oU} = ${dq}[min(u32(${UU}), arrayLength(&${dq}) - 1u)];\n${arguments.length>1&&void 0!==arguments[1]&&arguments[1]?`\t${oU} |= select(0u, 0x80000000u, (${oU} & 0xffffu) == u32(${UU}) + 1u);\n`:""}`
+       return gu.has(UU) ? au(`icon:${UU}`, (async () => {
+         var uU, FU;
+         return null !== (uU = null === (FU = (0, KU.i)()) || void 0 === FU ? void 0 : FU.textureUrl(UU)) && void 0 !== uU ? uU : (await (0, yU.d)()).ingameIconUrl(UU)
+       })) : null
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L1701-L8706` → after: `L863-L871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L863-L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/269.js#L863-L871) · [Before (L1701-L8706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/269.js#L1701-L8706)

```diff
- 
-     function Wq(UU) {
-       return void 0 !== UU.uv
-     }
- 
-     function cq(UU) {
-       let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
-       const yU = function(UU) {
-         if (!UU) return "fn bloxdTextureSize(bloxdSpMipLevel: f32) -> vec2u {\n\treturn vec2u(1u);\n}\nfn bloxdTexel(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> vec4f {\n\treturn vec4f(1.0);\n}\n";
-         if (Wq(UU)) return function(UU) {
-           const {
-             texture: oU,
-             cells: yU,
-             layers: qU
-           } = UU, RU = `textureDimensions(${oU}, bloxdSpLevel)`, DU = yU ? `max(vec2u(vec2f(${RU}) / ${yU}), vec2u(1u))` : RU, VU = yU ? `fn bloxdSpOwnTexel(bloxdSpCellIndex: f32, bloxdSpUv: vec2f, bloxdSpLevel: u32) -> vec4f {\n\tlet bloxdSpSize = ${DU};\n\tlet bloxdSpIndex = u3 … [truncated]
-           let kU;
- ... (6990 more removed lines; see GitHub link above)
+     let du = "unasked";
+     const Au = {
+       get canSeeRealPlayerNames() {
+         return AU.featureFlags.canSeeRealPlayerNames
+       },
+       get canSeePlayerWrittenText() {
+         return AU.featureFlags.canSeePlayerWrittenText
+       },
+       get localPlayerDbId() {
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L9205-L9747` → after: `L874-L877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L874-L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/269.js#L874-L877) · [Before (L9205-L9747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/269.js#L9205-L9747)

```diff
-       dimension: "3d",
-       format: "rgba8unorm",
-       usage: GPUTextureUsage.STORAGE_BINDING | GPUTextureUsage.TEXTURE_BINDING
-     }), this.volumeView = this.volume.createView({
-       label: "sun-shadow-volume"
-     }), this.volumeSampler = UU.createSampler({
-       label: "sun-shadow-volume",
-       magFilter: "linear",
-       minFilter: "linear",
-       addressModeU: "repeat",
-       addressModeV: "repeat",
-       addressModeW: "repeat"
-     }), this.work = UU.createBuffer({
-       label: "sun-shadow-volume-work",
-       size: sq.p,
-       usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
- ... (527 more removed lines; see GitHub link above)
+       shownPlayerName: UU => (0, oU.g)(UU, fU.hiddenNames),
+       translate: (UU, uU) => {
+         const FU = "object" === typeof uU && null !== uU ? uU : void 0;
+         return fU.translate(UU, (0, oU.j)(FU, fU.hiddenNames))
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L9749-L9758` → after: `L879-L901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L879-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/269.js#L879-L901) · [Before (L9749-L9758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/269.js#L9749-L9758)

```diff
-       fragment: Ko({
-         module: this.module,
-         entryPoint: "mainFragment",
-         constants: {
-           MULTIPLY_PASS: DU ? 1 : 0
-         }
-       }, RU, Do((0, dU.i)(UU))),
-       primitive: {
-         topology: "triangle-strip",
-         cullMode: "none"
+       keyBindingText: UU => fU.keyBindingText(UU),
+       socialBadge: UU => fU.socialBadge(UU, fU.hiddenNames),
+       iconImage: function(UU) {
+         if (gu.has(UU)) return Nu(UU);
+         if ("unasked" === du && (du = "loading", (0, nU.g)().then((() => {
+             du = "in", YU(!1)
+           }), (UU => {
+             du = "failed", console.warn("[bloxd-wasm-client] the item sprite table did not load, so text item icons stay blank", UU)
+           }))), "in" !== du) return null;
+         const uU = (0, pU.c)(UU),
+           FU = void 0 === uU ? void 0 : (0, gU.itemTypeNameOf)(uU);
+         if ("Gun" === FU) return null;
+         const tU = (0, nU.d)(UU),
+           NU = void 0 !== FU && pu.has(FU);
+         if (NU && void 0 === tU) return null;
+         const dU = void 0 !== uU && "GrayscaleArmour" === (0, gU.itemTypeOf)(uU) || Object.hasOwn(aU.b, UU),
+ ... (7 more added lines; see GitHub link above)
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L9760-L9903` → after: `L903-L910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L903-L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/269.js#L903-L910) · [Before (L9760-L9903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/269.js#L9760-L9903)

```diff
-       depthStencil: RU._depthStencilFormat ? {
-         format: RU._depthStencilFormat,
-         depthCompare: VU,
-         depthWriteEnabled: !1
-       } : void 0,
-       multisample: {
-         count: RU._sampleCount
-       }
-     }).then((oU => {
-       yU.set(UU, oU)
-     }), (oU => {
-       yU.set(UU, !1), console.error("Lite particle pipeline failed", oU), no(kU, "particles", `blend-${UU}`, oU)
-     })), null
-   }
-   allocateFrameIndex() {
-     const UU = this.freeFrameIndices.pop();
- ... (128 more removed lines; see GitHub link above)
+       effectImage: Nu,
+       rankIcon: function(UU) {
+         const uU = kU.get(UU);
+         if (uU) return uU;
+         const FU = (0, NU.d)(UU, (0, NU.i)(UU));
+         if (!FU) return (0, NU.h)("brands") && (0, NU.h)("solid") ? MU.has(UU) || (MU.add(UU), console.warn(`[bloxd-wasm-client] unknown rank icon "${UU}": not in the bundled Font Awesome subset, so its tag draws no icon`)) : BU = !0, null;
+         const tU = (0, rU.c)(FU);
+         return kU.set(UU, tU), tU
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L9905-L9939` → after: `L912-L913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L912-L913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/269.js#L912-L913) · [Before (L9905-L9939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/269.js#L9905-L9939)

```diff
-       loaded: UU => HU(UU) ? RU.textureLoaded(UU) : null,
-       canvasUpdated: (UU, oU, yU) => {
-         HU(UU) && RU.canvasUpdated(UU, oU, yU)
-       }
-     }), this.SyU = DU.SyU, this.modelMeshes = DU.modelMeshes
-   }
-   get gpuDevice() {
-     return this.device
-   }
-   get deviceLost() {
-     return this.refusals.deviceLost
-   }
-   get terrain() {
-     return this.liteTerrain
-   }
-   install(UU) {
- ... (19 more removed lines; see GitHub link above)
+       glyphsShown: UU => {
+         VU.loadFor(UU)
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L9941-L10119` → after: `L915-L919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L915-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/269.js#L915-L919) · [Before (L9941-L10119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/269.js#L9941-L10119)

```diff
-       kU = await fn(this.canvas, this.options, VU, DU),
-       MU = eo(kU),
-       ZU = UT(MU);
-     try {
-       this.resources.rebind(kU, MU), this.particles.rebind(MU), this.SyU.dropSteady();
-       const UU = {
-           resources: this.resources,
-           particles: this.particles,
-           SyU: this.SyU,
-           modelMeshes: this.modelMeshes
-         },
-         oU = await oT(kU, MU, this.options, UU),
-         yU = ZU();
-       if (null !== yU) throw new Error(`WebGPU device lost while Lite was rebuilding (${yU.reason}): ${yU.message}`);
-       const {
-         r: qU,
- ... (163 more removed lines; see GitHub link above)
+       boardDrawn: (UU, uU) => {
+         ! function(UU, uU, FU) {
+           for (const tU of GU) FU.drawsWithout(tU, UU) && PU.add(tU);
+           !uU || EU || hU.has(UU) || (hU.add(UU), hU.size > 64 && (hU.clear(), EU = !0))
+         }(UU, uU, VU)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/270.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/270.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L4-L7` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/270.js#L4) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/270.js#L4-L7)

```diff
-   39029: (UU, oU, yU) => {
-     function qU(UU) {
-       return "fetch" === UU || "timeout" === UU || "integrity" === UU ? "download" : "browser"
-     }
+   56688: (UU, uU, FU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L10-L11` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/270.js#L7) · [Before (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/270.js#L10-L11)

```diff
-       e: () => MU,
-       g: () => nU,
+       f: () => nU,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L13-L44` → after: `L9-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L9-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/270.js#L9-L24) · [Before (L13-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/270.js#L13-L44)

```diff
-       l: () => VU,
-       o: () => ZU,
-       p: () => qU,
-       s: () => DU
-     });
-     const RU = "https://discord.gg/playbloxd";
- 
-     function DU(UU, oU) {
-       return "download" === UU ? {
-         icon: "wifi",
-         title: "wasmScreens:downloadFailedTitle",
-         help: "wasmScreens:downloadFailedHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:tryAgain",
-         cancel: "general:back"
- ... (16 more removed lines; see GitHub link above)
+       k: () => dU
+     });
+     var tU = FU(40512),
+       aU = FU(42080),
+       gU = FU(42078);
+ 
+     function pU(UU, uU, FU, tU) {
+       const aU = gU.w;
+       uU.fill(0), UU.gravity.toArray(uU, aU.gravity), UU.colorDead.toArray(uU, aU.colorDead), FU[aU.ramp] = UU.useRampGradients ? 1 : 0;
+       const pU = UU.getColorGradients(),
+         nU = WU(UU, pU, "colour", tU);
+       FU[aU.colorCount] = nU;
+       for (let gU = 0; gU < nU; gU++) {
+         var NU;
+         const UU = pU[KU(pU, gU)];
+         uU[aU.colorPositions + gU] = UU.gradient, UU.color1.toArray(uU, aU.color1 + 4 * gU), (null !== (NU = UU.color2) && void 0 !== NU ? NU : UU.color1).toArray(uU, aU.color2 + 4 * gU)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L48` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/270.js#L36) · [Before (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/270.js#L48)

```diff
-     function VU(UU, oU) {
+     function nU() {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L50-L51` → after: `L38-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L38-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/270.js#L38-L252) · [Before (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/270.js#L50-L51)

```diff
-         ...DU(UU, oU),
-         help: oU ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${UU}StillHelp`
+         key: [],
+         texels: new Uint8Array(4 * gU.k)
+       }
+     }
+     const NU = [];
+ 
+     function dU(UU, uU) {
+       return AU(UU, NU), !bU(NU, uU.key) && (uU.key.length = 0, uU.key.push(...NU), uU.key.length > 0 && function(UU, uU) {
+         for (let FU = 0; FU < gU.k; FU++) aU.m.GetCurrentGradient(FU / gU.k, UU, ((UU, uU, FU) => {
+           tU.Color3.LerpToRef(UU.color, uU.color, FU, oU)
+         })), uU[4 * FU] = 255 * oU.r, uU[4 * FU + 1] = 255 * oU.g, uU[4 * FU + 2] = 255 * oU.b, uU[4 * FU + 3] = 255
+       }(UU.getRampGradients(), uU.texels), !0)
+     }
+ 
+     function AU(UU, uU) {
+       uU.length = 0;
+ ... (199 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L56-L63` → after: `L258-L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L258-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/270.js#L258-L522) · [Before (L56-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/270.js#L56-L63)

```diff
-       return {
-         icon: "face-dizzy",
-         title: `wasmUnsupported:${UU}Title`,
-         help: "wasmScreens:noContextHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:tryAgain",
-         cancel: "general:back"
+       return JU.has(UU)
+     }
+ 
+     function ZU(UU) {
+       JU.add(UU)
+     }
+     const jU = {
+       create: (UU, uU) => ((0, iU.n)(UU, new zU(UU.name, uU)), EU.d.defines()),
+       write: () => {},
+       addFeature: (UU, uU) => {
+         const FU = UU.mirror;
+         uU.feature === PU.f && uU.state.dirLightCount > 0 && (UU.disableLighting = !0, (0, hU.hb)(UU)), "BLOXD_LIGHTING" in uU.defines && (0, vU.f)(FU), uU.feature === GU.j && ((0, CU.n)(uU.state, cU), function(UU, uU) {
+           const FU = UU.vY().uL();
+           setTimeout((() => {
+             FU.atlasArrays(uU.sources).then((FU => {
+               (0, CU.e)(UU, uU, FU.map((UU => ({
+ ... (249 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L69-L73` → after: `L602-L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L602-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/270.js#L602-L782) · [Before (L69-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/270.js#L69-L73)

```diff
-         icon: "face-dizzy",
-         title: "wasmScreens:crashTitle",
-         help: oU ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
-         helpValues: {
-           code: UU.code
+         srcFactor: Fu.get(FU),
+         dstFactor: Fu.get(tU),
+         operation: aU
+       }
+     }
+     let pu = null;
+ 
+     function nu(UU) {
+       pu = UU
+     }
+     const Nu = new WeakSet;
+ 
+     function du(UU) {
+       return Nu.has(UU)
+     }
+ 
+ ... (165 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L75-L77` → after: `L784-L787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L784-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/270.js#L784-L787) · [Before (L75-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/270.js#L75-L77)

```diff
-         discordLink: oU,
-         confirm: "general:reload",
-         cancel: "general:back"
+         targets: [{
+           format: pU,
+           writeMask: nU
+         }]
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L81` → after: `L791-L954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L791-L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/270.js#L791-L954) · [Before (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/270.js#L81)

```diff
-     function ZU() {
+     function Cu(UU, uU) {
+       UU._renderables.push(uU)
+     }
+ 
+     function vu(UU) {
+       return UU._device
+     }
+ 
+     function iu(UU) {
+       var uU, FU;
+       return null !== (uU = null === (FU = UU._frameGraph) || void 0 === FU ? void 0 : FU._tasks) && void 0 !== uU ? uU : []
+     }
+ 
+     function su(UU) {
+       return UU._currentEncoder
+     }
+ ... (148 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L83-L89` → after: `L956-L961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L956-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/270.js#L956-L961) · [Before (L83-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/270.js#L83-L89)

```diff
-         icon: "face-dizzy",
-         title: "wasmScreens:turnstilePageTitle",
-         help: "wasmScreens:turnstilePageHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:ok",
-         cancel: null
+         position: uU,
+         exposure: `${UU}.exposure`,
+         turbidity: `${UU}.turbidity`,
+         rayleigh: `${UU}.rayleigh`,
+         zenithOffset: `${UU}.zenithOffset`,
+         tint: FU
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L95-L99` → after: `L1050-L1269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1050-L1269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/270.js#L1050-L1269) · [Before (L95-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/270.js#L95-L99)

```diff
-         icon: "wifi",
-         title: "wasmScreens:disconnectedTitle",
-         help: yU ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
-         helpValues: {
-           reason: UU.reason
+         slots: FU,
+         floats: Math.max(4, 4 * Math.ceil(tU / 4)),
+         wgsl: `${gU.join("\n")}\nstruct ${UU} {\n${aU.join("\n")}\n}\n`,
+         stridedArrays: pU
+       }
+     }
+     const aF = [{
+         name: "fogColour",
+         type: "vec3"
+       }, {
+         name: "sunOpacity",
+         type: "float"
+       }, {
+         name: "skyLightColour",
+         type: "vec3"
+       }, {
+ ... (204 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L101-L103` → after: `L1271-L1488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1271-L1488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/270.js#L1271-L1488) · [Before (L101-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/270.js#L101-L103)

```diff
-         discordLink: null === UU.name,
-         confirm: oU ? "general:reconnect" : UU.requiresRefresh ? "general:reload" : "general:ok",
-         cancel: null
+         NU = () => {
+           const UU = pU();
+           if ("!" === UU) return !NU();
+           if ("(" === UU) {
+             const UU = AU();
+             return pU(), UU
+           }
+           if ("defined" === UU) {
+             const UU = "(" === gU();
+             UU && pU();
+             const FU = pU();
+             return UU && pU(), uU.has(FU)
+           }
+           const FU = gU();
+           if ("==" === FU || "!=" === FU || ">" === FU || "<" === FU || ">=" === FU || "<=" === FU) {
+             pU();
+ ... (202 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/271.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/271.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136)

#### 1. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L4-L6` → after: `L4-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L4-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/271.js#L4-L16) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/271.js#L4-L6)

```diff
-   39047: (UU, oU, yU) => {
-     yU.r(oU), yU.d(oU, {
-       CreateCustomLobby: () => QU
+   39446: (UU, uU, FU) => {
+     function tU(UU) {
+       return "fetch" === UU || "timeout" === UU || "integrity" === UU ? "download" : "browser"
+     }
+     FU.d(uU, {
+       b: () => aU,
+       d: () => NU,
+       e: () => AU,
+       g: () => nU,
+       k: () => pU,
+       n: () => dU,
+       q: () => tU,
+       t: () => gU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L8-L34` → after: `L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/271.js#L18) · [Before (L8-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/271.js#L8-L34)

```diff
-     yU(39050);
-     var qU = yU(5995),
-       RU = yU(68),
-       DU = yU(2028),
-       VU = yU(1350),
-       kU = yU.n(VU),
-       MU = yU(4961),
-       ZU = yU(1377),
-       nU = yU(1449),
-       TU = yU(5962),
-       hU = yU(1799),
-       PU = yU(39056),
-       pU = yU(1440),
-       mU = yU(1683),
-       CU = yU(1870),
-       wU = yU(21),
- ... (11 more removed lines; see GitHub link above)
+     const aU = "https://discord.gg/playbloxd";
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L36-L81` → after: `L20-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L20-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/271.js#L20-L46) · [Before (L36-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/271.js#L36-L81)

```diff
-     function QU(UU) {
-       var oU, yU, VU, QU;
-       let {
-         gameNameWithVariation: AU,
-         close: HU,
-         initialDefaultGamemode: bU
-       } = UU;
-       const {
-         t: xU
-       } = (0, pU.J)(), NU = (0, CU.useNavigatePreserveSearch)(), [zU, vU] = (0, RU.useState)("Enter"), [tU, gU] = (0, RU.useState)(""), LU = RU.useRef(null), IU = null === (oU = lU.c[AU]) || void 0 === oU ? void 0 : oU.showWorldsInsteadOfCustomLobbies, BU = IU ? 1 : null === (yU  … [truncated]
-       bU || (bU = "classic_creative" === AU || "classic_creativeFlat" === AU ? "creative" : "classic" === AU ? "peaceful" : "survival");
-       const dU = {
-         baseOptions: {
-           gameNameWithVariation: IU ? "classic" : AU,
-           name: "",
-           visibility: "unlisted"
- ... (30 more removed lines; see GitHub link above)
+     function gU(UU, uU) {
+       return "download" === UU ? {
+         icon: "wifi",
+         title: "wasmScreens:downloadFailedTitle",
+         help: "wasmScreens:downloadFailedHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+         cancel: "general:back"
+       } : "memory" === UU || "noContext" === UU || "graphicsLost" === UU ? {
+         icon: "face-dizzy",
+         title: `wasmUnsupported:${UU}Title`,
+         help: `wasmUnsupported:${UU}Help${uU?"App":""}`,
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+ ... (11 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L83-L90` → after: `L48-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L48-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/271.js#L48-L51) · [Before (L83-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/271.js#L83-L90)

```diff
-       function cU(UU, oU) {
-         XU({
-           ...uU,
-           baseOptions: {
-             ...uU.baseOptions,
-             [UU]: oU
-           }
-         })
+     function pU(UU, uU) {
+       return {
+         ...gU(UU, uU),
+         help: uU ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${UU}StillHelp`
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L557-L595` → after: `L56-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L56-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/271.js#L56-L64) · [Before (L557-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/271.js#L557-L595)

```diff
-       let {
-         ownedSchematics: oU,
-         currentWorldSchematicId: yU,
-         onClose: RU
-       } = UU;
-       const {
-         t: VU
-       } = (0, DU.J)(), [kU, TU] = (0, qU.useState)(null);
-       return (0, ZU.jsxs)("div", {
-         className: "SchematicListWindow",
-         children: [null === kU && (0, ZU.jsxs)(ZU.Fragment, {
-           children: [(0, ZU.jsx)("h1", {
-             className: "SchematicPopupTitle",
-             children: VU("worldBuilder:schematicList")
-           }), (0, ZU.jsx)("h2", {
-             className: "SchematicPopupSubtitle",
- ... (23 more removed lines; see GitHub link above)
+       return {
+         icon: "face-dizzy",
+         title: `wasmUnsupported:${UU}Title`,
+         help: "wasmScreens:noContextHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+         cancel: "general:back"
+       }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L598-L663` → after: `L67-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L67-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/271.js#L67-L78) · [Before (L598-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/271.js#L598-L663)

```diff
-     function hU(UU) {
-       let {
-         ownedSchematics: oU,
-         currentWorldSchematicId: yU,
-         onClose: qU
-       } = UU;
-       RU.NotificationProvider.showCustomPopup({
-         body: UU => (0, ZU.jsx)(TU, {
-           ownedSchematics: oU,
-           currentWorldSchematicId: yU,
-           onClose: UU
-         }),
-         middleScreenPopupClassName: "SchematicPopup",
-         onClose: qU,
-         unlockPointerKey: "schematicListPopup"
-       })
- ... (50 more removed lines; see GitHub link above)
+     function NU(UU, uU) {
+       return {
+         icon: "face-dizzy",
+         title: "wasmScreens:crashTitle",
+         help: uU ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
+         helpValues: {
+           code: UU.code
+         },
+         discordLink: uU,
+         confirm: "general:reload",
+         cancel: "general:back"
+       }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L666-L702` → after: `L81-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L81-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/271.js#L81-L90) · [Before (L666-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/271.js#L666-L702)

```diff
-     function nU(UU) {
-       let {
-         mapTypes: oU,
-         value: yU,
-         onChange: qU,
-         showAll: ZU,
-         disabled: nU = !1,
-         children: TU
-       } = UU;
-       const {
-         t: hU
-       } = (0, kU.J)();
-       return (0, MU.jsxs)("div", {
-         className: RU()("BloxdForm MapTypeForm", {
-           BasicOptions: !ZU
-         }),
- ... (21 more removed lines; see GitHub link above)
+     function dU() {
+       return {
+         icon: "face-dizzy",
+         title: "wasmScreens:turnstilePageTitle",
+         help: "wasmScreens:turnstilePageHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:ok",
+         cancel: null
+       }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L704-L705` → after: `L92-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L92-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/271.js#L92-L106) · [Before (L704-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/271.js#L704-L705)

```diff
-   },
-   39050: () => {}
+ 
+     function AU(UU, uU, FU) {
+       return {
+         icon: "wifi",
+         title: "wasmScreens:disconnectedTitle",
+         help: FU ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
+         helpValues: {
+           reason: UU.reason
+         },
+         discordLink: null === UU.name,
+         confirm: uU ? "general:reconnect" : UU.requiresRefresh ? "general:reload" : "general:ok",
+         cancel: null
+       }
+     }
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/272.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/272.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb)

#### 1. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L4` → after: `L4-L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L4-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/272.js#L4-L478) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/272.js#L4)

```diff
-   39056: (UU, oU, yU) => {
+   39460: (UU, uU, FU) => {
+     FU.r(uU), FU.d(uU, {
+       CreateCustomLobby: () => zU
+     });
+     FU(39465);
+     var tU = FU(6136),
+       aU = FU(55),
+       gU = FU(2075),
+       pU = FU(1331),
+       nU = FU.n(pU),
+       NU = FU(5100),
+       dU = FU(1345),
+       AU = FU(1437),
+       oU = FU(6102),
+       WU = FU(1796),
+       KU = FU(39473),
+ ... (459 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L6-L7` → after: `L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/272.js#L480) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/272.js#L6-L7)

```diff
-       d: () => nU,
-       e: () => hU
+       d: () => NU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L9-L14` → after: `L482-L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L482-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/272.js#L482-L516) · [Before (L9-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/272.js#L9-L14)

```diff
-     var qU = yU(68),
-       RU = yU(1687),
-       DU = yU(1440),
-       VU = yU(1812),
-       kU = yU(5395),
-       MU = yU(6397),
+     var tU = FU(1331),
+       aU = FU.n(tU),
+       gU = FU(55),
+       pU = FU(6094),
+       nU = FU(1548);
+ 
+     function NU(UU) {
+       let {
+         locked: uU,
+         children: FU
+       } = UU;
+       const tU = (0, gU.useRef)(null),
+         NU = (0, pU.f)(tU, "y");
+       return (0, nU.jsx)("div", {
+         ref: tU,
+         className: aU()("CreateCustomLobbyBody", {
+ ... (19 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L27` → after: `L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/272.js#L529) · [Before (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/272.js#L27)

```diff
-       } = (0, DU.J)();
+       } = (0, gU.C)();
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L30` → after: `L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/272.js#L532) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/272.js#L30)

```diff
-         children: [oU && (0, ZU.jsx)(VU.b, {}), !oU && 0 === yU.length && (0, ZU.jsx)("div", {
+         children: [uU && (0, dU.jsx)(pU.d, {}), !uU && 0 === FU.length && (0, dU.jsx)("div", {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L33` → after: `L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/272.js#L535) · [Before (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/272.js#L33)

```diff
-         }), !oU && yU.map((UU => (0, ZU.jsx)(kU.d, {
+         }), !uU && FU.map((UU => (0, dU.jsx)(nU.f, {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L62` → after: `L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/272.js#L564) · [Before (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/272.js#L62)

```diff
-       } = (0, DU.J)(), [kU, TU] = (0, qU.useState)(null);
+       } = (0, gU.C)(), [nU, oU] = (0, tU.useState)(null);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L83` → after: `L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/272.js#L585) · [Before (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/272.js#L83)

```diff
-         }), null !== kU && (0, ZU.jsx)(MU.k, {
+         }), null !== nU && (0, dU.jsx)(NU.g, {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L114-L116` → after: `L616-L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L616-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/272.js#L616-L619) · [Before (L114-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/272.js#L114-L116)

```diff
-   55942: (UU, oU, yU) => {
-     yU.r(oU), yU.d(oU, {
-       runClientGameMessage: () => QU
+   39480: (UU, uU, FU) => {
+     FU.d(uU, {
+       d: () => dU,
+       e: () => AU
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L118-L123` → after: `L621-L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L621-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/272.js#L621-L622) · [Before (L118-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/272.js#L118-L123)

```diff
-     var qU = yU(2861),
-       RU = yU(2895),
-       DU = yU(1667),
-       VU = yU(39056),
-       kU = yU(6440),
-       MU = yU(1350),
+     FU(55);
+     var tU = FU(1331),
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L125-L130` → after: `L624-L626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L624-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/272.js#L624-L626) · [Before (L125-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/272.js#L125-L130)

```diff
-       nU = yU(68),
-       TU = yU(1687),
-       hU = yU(1799),
-       PU = yU(411),
-       pU = yU(1440),
-       mU = yU(1721),
+       gU = FU(6136),
+       pU = FU(371),
+       nU = FU(1424),
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L135` → after: `L631-L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L631-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/272.js#L631-L634) · [Before (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/272.js#L135)

```diff
-         onFilePicked: oU
+         value: uU,
+         onChange: FU,
+         showAll: tU,
+         disabled: dU = !1
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L139-L148` → after: `L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/272.js#L638) · [Before (L139-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/272.js#L139-L148)

```diff
-       } = (0, pU.J)(), [qU, RU] = (0, nU.useState)(null), {
-         getRootProps: DU,
-         getInputProps: VU,
-         isDragActive: MU
-       } = (0, kU.e)({
-         onDrop: UU => {
-           UU.length > 0 && RU(UU[0])
-         },
-         useFsAccessApi: !1
-       }), TU = qU && qU.size > 1024 * PU.Jd;
+       } = (0, nU.C)();
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L150-L192` → after: `L640-L661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L640-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/272.js#L640-L661) · [Before (L150-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/272.js#L150-L192)

```diff
-         className: "SchematicUploadContainer",
-         children: [(0, CU.jsxs)("div", {
-           ...DU({
-             className: ZU()("SchematicUpload", {
-               ActiveDrag: MU
-             })
-           }),
-           children: [(0, CU.jsx)("input", {
-             ...VU({
-               accept: ".bloxdschem"
-             })
-           }), !MU && qU ? (0, CU.jsxs)(CU.Fragment, {
-             children: [(0, CU.jsx)("div", {
-               className: ZU()("SchematicUploadIcon", "Active", {
-                 TooBig: TU
-               }),
- ... (27 more removed lines; see GitHub link above)
+         className: aU()("BloxdForm GamemodeForm", {
+           BasicOptions: !tU
+         }),
+         children: [(0, NU.jsx)("div", {
+           className: "SectionTitle",
+           children: AU("classic:defaultGamemode")
+         }), (0, NU.jsx)("div", {
+           className: "SectionBody",
+           children: gU.G.map((UU => tU || (0, gU.A)(UU) ? (0, NU.jsx)("button", {
+             type: "button",
+             className: aU()("WorldGamemode", {
+               Selected: uU === UU
+             }),
+             disabled: dU,
+             onClick: () => {
+               FU(UU)
+ ... (6 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L199-L202` → after: `L668-L673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L668-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/272.js#L668-L673) · [Before (L199-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/272.js#L199-L202)

```diff
-         ownedSchematics: oU,
-         onClose: yU,
-         onChosenPreset: qU,
-         onChosenFile: RU
+         mapTypes: uU,
+         value: FU,
+         onChange: tU,
+         showAll: dU,
+         disabled: AU = !1,
+         children: oU
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L206-L213` → after: `L677-L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L677-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/272.js#L677-L684) · [Before (L206-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/272.js#L206-L213)

```diff
-       } = (0, pU.J)();
-       return (0, CU.jsxs)(CU.Fragment, {
-         children: [(0, CU.jsx)("h1", {
-           className: "SchematicPopupTitle",
-           children: DU("worldBuilder:loadSchematic")
-         }), (0, CU.jsx)("h2", {
-           className: "SchematicPopupSubtitle",
-           children: DU("worldBuilder:chooseOneOfYourSchematics")
+       } = (0, nU.C)();
+       return (0, NU.jsxs)("div", {
+         className: aU()("BloxdForm MapTypeForm", {
+           BasicOptions: !dU
+         }),
+         children: [(0, NU.jsx)("div", {
+           className: "SectionTitle",
+           children: WU("customLobby:mapType")
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L215-L219` → after: `L686-L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L686-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/272.js#L686-L694) · [Before (L215-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/272.js#L215-L219)

```diff
-           className: "SchematicPopupSchematicListContainer",
-           children: (0, CU.jsx)(VU.d, {
-             schematics: oU,
-             onSchematicPicked: UU => {
-               qU(UU.schematicId), yU()
+           className: "SectionBody",
+           children: uU.map((UU => dU || (0, gU.D)(UU) ? (0, NU.jsx)("button", {
+             type: "button",
+             className: aU()("MapType", {
+               Selected: FU === UU
+             }),
+             disabled: AU,
+             onClick: () => {
+               tU(UU)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L221-L237` → after: `L696-L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L696-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/272.js#L696-L701) · [Before (L221-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/272.js#L221-L237)

```diff
-             loading: !1,
-             disableAutoExport: !0
-           })
-         }), (0, CU.jsx)("h2", {
-           className: "SchematicPopupSubtitle",
-           children: DU("worldBuilder:uploadNewSchematic")
-         }), (0, CU.jsx)(wU, {
-           onFilePicked: async UU => {
-             try {
-               await RU(UU)
-             } catch (oU) {
-               console.warn("Schematic upload failed", oU)
-             } finally {
-               yU()
-             }
-           }
- ... (1 more removed lines; see GitHub link above)
+             style: {
+               "--background-image": `url(${pU.n[UU]})`
+             },
+             children: pU.l[UU]
+           }, UU) : null))
+         }), oU]
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L240-L545` → after: `L704-L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L704-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/272.js#L704-L705) · [Before (L240-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/272.js#L240-L545)

```diff
-     var FU = yU(6397),
-       eU = yU(2028),
-       lU = yU(5675),
-       sU = yU(1477);
- 
-     function rU(UU) {
-       var oU;
-       let {
-         ownedSchematics: yU,
-         onClose: qU,
-         onChosenEdit: RU,
-         onChosenNew: DU,
-         onChosenDownload: kU
-       } = UU;
-       const {
-         t: MU
- ... (290 more removed lines; see GitHub link above)
+   },
+   39465: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/273.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/273.js` (38 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/273.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/273.js#L2)

```diff
- export const ids = [64, 273];
+ export const ids = [273];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L4-L8212` → after: `L4-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/273.js#L4-L15) · [Before (L4-L8212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/273.js#L4-L8212)

```diff
-   41525: (UU, oU, yU) => {
-     var qU = {
-       "./combat_1.png": 41532,
-       "./dungeon_crumbling_crypt.png": 41538,
-       "./dungeon_frozen_hollow.png": 41544,
-       "./dungeon_wildwood_grove.png": 41553,
-       "./dungeons.png": 41560,
-       "./farming_1.png": 41569,
-       "./fishing_1.png": 41575,
-       "./hub.png": 41582,
-       "./island.png": 41591,
-       "./mining_1.png": 41594,
-       "./mining_1_bridge.png": 41598,
-       "./mining_1_gallery.png": 41607,
-       "./mining_1_hollow.png": 41613,
-       "./mining_1_village.png": 41616
- ... (8193 more removed lines; see GitHub link above)
+   39473: (UU, uU, FU) => {
+     FU.d(uU, {
+       c: () => AU,
+       g: () => WU
+     });
+     var tU = FU(55),
+       aU = FU(1667),
+       gU = FU(1424),
+       pU = FU(1811),
+       nU = FU(5537),
+       NU = FU(6542),
+       dU = FU(1548);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L8216-L8218` → after: `L19-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L19-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/273.js#L19-L23) · [Before (L8216-L8218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/273.js#L8216-L8218)

```diff
-         page: oU,
-         letGoShown: yU,
-         hiddenWaters: qU
+         loading: uU,
+         schematics: FU,
+         onSchematicPicked: tU,
+         selectedSchematicIdList: aU = [],
+         disableAutoExport: NU
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L8222-L8366` → after: `L27-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L27-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/273.js#L27-L50) · [Before (L8222-L8366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/273.js#L8222-L8366)

```diff
-       } = (0, TR.J)();
-       return oU.awake ? (0, PR.jsx)("ul", {
-         className: "SkyblockReachLogGrid",
-         children: oU.fish.map((UU => (0, PR.jsx)(sV, {
-           fish: UU,
-           letGoShown: yU
-         }, UU.itemName)))
-       }) : (0, PR.jsxs)(PR.Fragment, {
-         children: [(0, PR.jsx)("p", {
-           className: "SkyblockReachLogAsleep",
-           children: RU("skyblockGame:reachLogAsleep")
-         }), (0, PR.jsx)(pV, {
-           view: qU,
-           island: oU.id
-         })]
-       })
- ... (129 more removed lines; see GitHub link above)
+       } = (0, gU.C)();
+       return (0, dU.jsxs)("div", {
+         className: "SchematicList",
+         children: [uU && (0, dU.jsx)(pU.d, {}), !uU && 0 === FU.length && (0, dU.jsx)("div", {
+           className: "NoSchematicsText",
+           children: AU("worldBuilder:noSavedSchematic")
+         }), !uU && FU.map((UU => (0, dU.jsx)(nU.f, {
+           source: {
+             type: "schematic",
+             schematic: UU
+           },
+           gameWidth: "25%",
+           useLongRatio: !0,
+           onClick: () => {
+             tU(UU)
+           },
+ ... (8 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L8372` → after: `L56-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/273.js#L56-L58) · [Before (L8372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/273.js#L8372)

```diff
-         controller: oU
+         ownedSchematics: uU,
+         currentWorldSchematicId: FU,
+         onClose: aU
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L8376-L8544` → after: `L62-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L62-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/273.js#L62-L71) · [Before (L8376-L8544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/273.js#L8376-L8544)

```diff
-       } = (0, TR.J)(), qU = (0, hR.l)(Sq, oU.getSnapshot()), RU = aR();
-       if (!qU.enabled) return null;
-       const DU = !qU.loading && 0 === qU.conversations.length;
-       return (0, PR.jsx)(lR.e, {
-         show: qU.open,
-         close: oU.dismiss,
-         togglePointerLock: !1,
-         className: "SkyblockSkillsOverlay",
-         children: (0, PR.jsxs)("section", {
-           className: "SkyblockSkillsPanel SkyblockDialoguePanel",
-           role: "dialog",
-           "aria-modal": "true",
-           "aria-labelledby": "skyblockDialogueTitle",
-           tabIndex: -1,
-           ref: RU,
-           onKeyDown: rR,
- ... (153 more removed lines; see GitHub link above)
+       } = (0, gU.C)(), [nU, oU] = (0, tU.useState)(null);
+       return (0, dU.jsxs)("div", {
+         className: "SchematicListWindow",
+         children: [null === nU && (0, dU.jsxs)(dU.Fragment, {
+           children: [(0, dU.jsx)("h1", {
+             className: "SchematicPopupTitle",
+             children: pU("worldBuilder:schematicList")
+           }), (0, dU.jsx)("h2", {
+             className: "SchematicPopupSubtitle",
+             children: pU("worldBuilder:clickSchematicForOptions")
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L8546-L8556` → after: `L73-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L73-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/273.js#L73-L80) · [Before (L8546-L8556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/273.js#L8546-L8556)

```diff
-             className: "SkyblockQuestWaypointTextClip",
-             children: (0, PR.jsxs)("div", {
-               className: "SkyblockQuestWaypointText",
-               children: [(0, PR.jsx)("span", {
-                 className: "SkyblockQuestWaypointLabel"
-               }), (0, PR.jsx)("span", {
-                 className: "SkyblockQuestWaypointDistance"
-               }), (0, PR.jsx)("span", {
-                 className: "SkyblockQuestWaypointHint",
-                 hidden: !0
-               })]
+             className: "SchematicPopupSchematicListContainer",
+             children: (0, dU.jsx)(AU, {
+               loading: !1,
+               schematics: uU,
+               onSchematicPicked: UU => {
+                 oU(UU)
+               },
+               disableAutoExport: !1
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L8559-L8593` → after: `L83-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L83-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/273.js#L83-L87) · [Before (L8559-L8593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/273.js#L8559-L8593)

```diff
-         })
-       })),
-       AV = {
-         started: "!",
-         quest: "\u2605",
-         step: "\u2713",
-         skillLevel: "\u25b2",
-         landmark: "\u25c6",
-         npcNote: "\u2709\ufe0e"
-       };
- 
-     function HV(UU) {
-       return "next" === UU.phase ? "\u2192" : AV[UU.kind]
-     }
-     const bV = (0, aU.memo)((function(UU) {
-       let {
- ... (19 more removed lines; see GitHub link above)
+         }), null !== nU && (0, dU.jsx)(NU.g, {
+           schematic: nU,
+           inSourceWorld: nU.schematicId === FU,
+           onSchematicUpdate: UU => {
+             oU(UU)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L8595-L8671` → after: `L89-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L89-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/273.js#L89-L90) · [Before (L8595-L8671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/273.js#L8595-L8671)

```diff
-           children: [(0, PR.jsxs)("div", {
-             className: "SkyblockQuestNotificationSymbols" + (qU.iconItem ? " WithIcon" : ""),
-             "aria-hidden": "true",
-             children: [(0, PR.jsx)("span", {
-               className: "SkyblockQuestNotificationMark",
-               children: HV(qU)
-             }), qU.iconItem && (0, PR.jsx)("span", {
-               className: "SkyblockQuestNotificationIcon",
-               children: (0, PR.jsx)(MR.d, {
-                 itemName: qU.iconItem,
-                 amount: 0
-               })
-             })]
-           }), (0, PR.jsxs)("div", {
-             className: "SkyblockQuestNotificationText",
-             children: [(0, PR.jsx)("span", {
- ... (61 more removed lines; see GitHub link above)
+           onClose: () => {
+             oU(null), aU()
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L8849` → after: `L98-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L98-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/273.js#L98-L100) · [Before (L8849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/273.js#L8849)

```diff
-         view: oU
+         ownedSchematics: uU,
+         currentWorldSchematicId: FU,
+         onClose: tU
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L8851-L8886` → after: `L102-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L102-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/273.js#L102-L106) · [Before (L8851-L8886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/273.js#L8851-L8886)

```diff
-       const {
-         t: yU
-       } = (0, TR.J)(), qU = (0, aU.useRef)(null), RU = (0, aU.useRef)(null), [DU, VU] = (0, aU.useState)(null);
-       (0, aU.useLayoutEffect)((() => {
-         var UU;
-         const oU = null === (UU = qU.current) || void 0 === UU ? void 0 : UU.getBoundingClientRect();
-         if (oU) {
-           var yU, DU;
-           const UU = Array.from(null !== (yU = null === (DU = RU.current) || void 0 === DU ? void 0 : DU.children) && void 0 !== yU ? yU : [], (UU => vV(UU.getBoundingClientRect())));
-           VU({
-             origin: vV(oU),
-             target: zV(),
-             itemOrigins: UU,
-             itemTarget: tV()
-           })
-         }
- ... (20 more removed lines; see GitHub link above)
+       aU.NotificationProvider.showCustomPopup({
+         body: UU => (0, dU.jsx)(oU, {
+           ownedSchematics: uU,
+           currentWorldSchematicId: FU,
+           onClose: UU
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L8888-L9036` → after: `L108-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L108-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/273.js#L108-L110) · [Before (L8888-L9036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/273.js#L8888-L9036)

```diff
-         style: {
-           "--daily-duration": `${oU.durationMs}ms`
-         },
-         role: "status",
-         "aria-live": "polite",
-         children: [(0, PR.jsx)("div", {
-           className: "SkyblockDailyRewardGlow",
-           "aria-hidden": "true"
-         }), (0, PR.jsxs)("div", {
-           className: "SkyblockDailyRewardCard",
-           children: [(0, PR.jsxs)("div", {
-             className: "SkyblockDailyRewardHeading",
-             children: [(0, PR.jsx)("span", {
-               className: "SkyblockDailyRewardTitle",
-               children: yU("skyblockGame:dailyRewardTitle")
-             }), (0, PR.jsx)("span", {
- ... (133 more removed lines; see GitHub link above)
+         middleScreenPopupClassName: "SchematicPopup",
+         onClose: tU,
+         unlockPointerKey: "schematicListPopup"
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L9042` → after: `L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/273.js#L135) · [Before (L9042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/273.js#L9042)

```diff
-         view: oU
+         onFilePicked: uU
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L9046-L9076` → after: `L139-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L139-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/273.js#L139-L154) · [Before (L9046-L9076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/273.js#L9046-L9076)

```diff
-       } = (0, TR.J)();
-       return (0, PR.jsx)("div", {
-         className: "SkyblockMailbox",
-         style: {
-           "--mail-duration": `${oU.durationMs}ms`,
-           "--flag-up": "300ms",
-           "--door-open": "500ms",
-           "--more-land": `${XV(oU.letters.length)+300}ms`
-         },
-         role: "status",
-         "aria-live": "polite",
-         children: (0, PR.jsxs)("div", {
-           className: "SkyblockMailboxCard",
-           children: [(0, PR.jsxs)("div", {
-             className: "SkyblockMailboxHeading",
-             children: [(0, PR.jsx)(WV, {
- ... (15 more removed lines; see GitHub link above)
+       } = (0, xU.C)(), [tU, aU] = (0, AU.useState)(null), {
+         getRootProps: gU,
+         getInputProps: pU,
+         isDragActive: NU
+       } = (0, nU.e)({
+         onDrop: UU => {
+           UU.length > 0 && aU(UU[0])
+         },
+         useFsAccessApi: !1
+       }), oU = tU && tU.size > 1024 * KU.md;
+       return (0, eU.jsxs)("div", {
+         className: "SchematicUploadContainer",
+         children: [(0, eU.jsxs)("div", {
+           ...gU({
+             className: dU()("SchematicUpload", {
+               ActiveDrag: NU
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L9211-L9235` → after: `L157-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L157-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/273.js#L157-L159) · [Before (L9211-L9235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/273.js#L9211-L9235)

```diff
-           "aria-label": yU("skyblockGame:glowMeterLabel", {
-             fill: String(qU.fill),
-             capacity: String(qU.capacity)
-           }),
-           children: [qU.burst && (0, PR.jsx)("div", {
-             className: "SkyblockGlowMeterBurst"
-           }, `burst:${qU.burstToken}`), (0, PR.jsxs)("div", {
-             className: "SkyblockGlowMeterVial",
-             children: [(0, PR.jsx)("div", {
-               className: "SkyblockGlowMeterLiquid",
-               style: {
-                 transform: `scaleX(${qU.ratio})`
-               }
-             }), qU.gained && (0, PR.jsx)("div", {
-               className: "SkyblockGlowMeterGlint"
-             }, `gain:${qU.gainToken}`), qU.full && Array.from({
- ... (9 more removed lines; see GitHub link above)
+           children: [(0, eU.jsx)("input", {
+             ...pU({
+               accept: ".bloxdschem"
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L9237-L9407` → after: `L161-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L161-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/273.js#L161-L170) · [Before (L9237-L9407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/273.js#L9237-L9407)

```diff
-           }, UU))), qU.ready && (0, PR.jsx)("div", {
-             className: "SkyblockGlowMeterReady SmallTextBold",
-             children: (0, PR.jsx)("span", {
-               children: yU("skyblockGame:glowMeterReady")
-             })
-           }, `ready:${qU.fullToken}`)]
-         })
-       })
-     }
- 
-     function Rk(UU) {
-       let {
-         controller: oU
-       } = UU;
-       const {
-         t: yU
- ... (155 more removed lines; see GitHub link above)
+           }), !NU && tU ? (0, eU.jsxs)(eU.Fragment, {
+             children: [(0, eU.jsx)("div", {
+               className: dU()("SchematicUploadIcon", "Active", {
+                 TooBig: oU
+               }),
+               children: (0, eU.jsx)(LU.c, {
+                 name: "file-lines"
+               })
+             }), (0, eU.jsx)("div", {
+               className: "SchematicUploadInstructions Active",
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L9409-L9411` → after: `L172-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L172-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/273.js#L172-L173) · [Before (L9409-L9411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/273.js#L9409-L9411)

```diff
-             }, UU.island)))
-           }), (0, PR.jsxs)("div", {
-             className: "SkyblockTideChartsBody",
+             })]
+           }) : (0, eU.jsxs)(eU.Fragment, {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L9413-L9419` → after: `L175-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L175-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/273.js#L175-L177) · [Before (L9413-L9419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/273.js#L9413-L9419)

```diff
-               className: "SkyblockTideChartsMap",
-               role: "img",
-               "aria-label": DU.gridLabel,
-               children: (0, PR.jsx)(Dk, {
-                 chart: DU,
-                 showHere: !0,
-                 className: "Large"
+               className: "SchematicUploadIcon",
+               children: (0, eU.jsx)(LU.c, {
+                 name: "up-from-bracket"
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L9421-L9459` → after: `L179-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L179-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/273.js#L179-L181) · [Before (L9421-L9459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/273.js#L9421-L9459)

```diff
-             }), (0, PR.jsxs)("div", {
-               className: "SkyblockTideChartsInfo",
-               children: [(0, PR.jsx)("h3", {
-                 children: DU.islandName
-               }), (0, PR.jsx)("p", {
-                 className: "SkyblockTideChartsLit",
-                 children: DU.litText
-               }), null === DU.pictureName ? (0, PR.jsx)("p", {
-                 className: "SkyblockTideChartsPicture",
-                 children: qU("skyblockGame:tideChartsPictureHidden")
-               }) : (0, PR.jsx)("p", {
-                 className: "SkyblockTideChartsPicture Revealed",
-                 children: qU("skyblockGame:tideChartsPictureRevealed", {
-                   picture: DU.pictureName
-                 })
-               }, DU.pictureName), (0, PR.jsxs)("ul", {
- ... (23 more removed lines; see GitHub link above)
+             }), (0, eU.jsx)("div", {
+               className: "SchematicUploadInstructions",
+               children: FU("worldBuilder:dragAFileHere")
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L9462-L9463` → after: `L184-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L184-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/273.js#L184-L194) · [Before (L9462-L9463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/273.js#L9462-L9463)

```diff
-         })
-       }) : null
+         }), (0, eU.jsx)(WU.r, {
+           disabled: oU || !tU,
+           className: "SchematicUploadButton",
+           onClick: () => {
+             !oU && tU && uU(tU)
+           },
+           children: oU ? FU("worldBuilder:fileTooBig", {
+             maxSizeKb: KU.md
+           }) : FU("worldBuilder:upload")
+         })]
+       })
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L9469` → after: `L199-L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L199-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/273.js#L199-L202) · [Before (L9469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/273.js#L9469)

```diff
-         controller: yU
+         ownedSchematics: uU,
+         onClose: FU,
+         onChosenPreset: tU,
+         onChosenFile: aU
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L9472-L9480` → after: `L205-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L205-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/273.js#L205-L206) · [Before (L9472-L9480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/273.js#L9472-L9480)

```diff
-         selectedLanguage: qU
-       } = (0, TR.J)(), RU = qU.code;
-       (0, aU.useEffect)((() => {
-         yU.setTranslator(((UU, oU) => (0, TR.B)(RU, UU, oU)), RU, ((UU, oU) => (0, TR.u)(RU, UU, oU)))
-       }), [yU, RU]);
-       const DU = (0, hR.l)(nU, yU.map.getSnapshot()),
-         {
-           openInGameMenuName: VU
-         } = (0, DR.q)(["openInGameMenuName"]);
+         t: gU
+       } = (0, xU.C)();
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L9482-L9496` → after: `L208-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L208-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/273.js#L208-L222) · [Before (L9482-L9496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/273.js#L9482-L9496)

```diff
-         children: [(0, PR.jsx)(bV, {
-           controller: yU.quests,
-           display: yU.navigation.display
-         }), DU.enabled && !VU && (0, PR.jsx)(bR, {
-           controller: yU.navigation
-         }), (0, PR.jsx)(pR, {
-           controller: yU,
-           minimap: DU.enabled && (null === (oU = DU.presentation) || void 0 === oU ? void 0 : oU.minimap) && (0, PR.jsx)(HR, {
-             view: DU.presentation.minimap,
-             navigation: yU.navigation,
-             controller: yU.map
-           }),
-           children: (0, PR.jsx)(BR, {
-             controller: yU.quests,
-             surface: "hud"
+         children: [(0, eU.jsx)("h1", {
+           className: "SchematicPopupTitle",
+           children: gU("worldBuilder:loadSchematic")
+         }), (0, eU.jsx)("h2", {
+           className: "SchematicPopupSubtitle",
+           children: gU("worldBuilder:chooseOneOfYourSchematics")
+         }), (0, eU.jsx)("div", {
+           className: "SchematicPopupSchematicListContainer",
+           children: (0, eU.jsx)(pU.c, {
+             schematics: uU,
+             onSchematicPicked: UU => {
+               tU(UU.schematicId), FU()
+             },
+             loading: !1,
+             disableAutoExport: !0
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L9499-L9524` → after: `L228-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L228-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/273.js#L228-L236) · [Before (L9499-L9524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/273.js#L9499-L9524)

```diff
-           controller: yU.navigation
-         }), (0, PR.jsx)(NV, {
-           controller: yU.portalTransit
-         }), (0, PR.jsx)(dV, {
-           controller: yU.dailyReward
-         }), (0, PR.jsx)(fV, {
-           controller: yU.mailbox
-         }), (0, PR.jsx)(Uk, {
-           controller: yU.magmaward
-         }), (0, PR.jsx)(yk, {
-           controller: yU.glowtide
-         }), (0, PR.jsx)(dD, {
-           controller: yU.passage
-         }), (0, PR.jsx)(Vk, {
-           controller: yU.tideCharts
-         }), (0, PR.jsx)(qk, {
- ... (10 more removed lines; see GitHub link above)
+           onFilePicked: async UU => {
+             try {
+               await aU(UU)
+             } catch (uU) {
+               console.warn("Schematic upload failed", uU)
+             } finally {
+               FU()
+             }
+           }
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L9531` → after: `L248-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L248-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/273.js#L248-L252) · [Before (L9531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/273.js#L9531)

```diff
-         controller: oU
+         ownedSchematics: FU,
+         onClose: tU,
+         onChosenEdit: aU,
+         onChosenNew: gU,
+         onChosenDownload: nU
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L9534-L9569` → after: `L258-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L258-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/273.js#L258-L303) · [Before (L9534-L9569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/273.js#L9534-L9569)

```diff
-         children: [(0, PR.jsx)(AR, {
-           controller: oU.map,
-           navigation: oU.navigation
-         }), (0, PR.jsx)(xR, {
-           controller: oU.skills,
-           surface: "menu"
-         }), (0, PR.jsx)(BR, {
-           controller: oU.quests,
-           surface: "menu"
-         }), (0, PR.jsx)(sD, {
-           controller: oU.dungeons
-         }), (0, PR.jsx)(OD, {
-           controller: oU.collections
-         }), (0, PR.jsx)(YD, {
-           controller: oU.questGraph
-         }), (0, PR.jsx)(xD, {
- ... (20 more removed lines; see GitHub link above)
+         children: [(0, eU.jsx)("h1", {
+           className: "SchematicPopupTitle",
+           children: NU("worldBuilder:saveSchematic")
+         }), "choose" === dU && (0, eU.jsxs)(eU.Fragment, {
+           children: [(0, eU.jsx)("h2", {
+             className: "SchematicPopupSubtitle",
+             children: NU("worldBuilder:overwriteOneOfYourSchematics")
+           }), (0, eU.jsx)("div", {
+             className: "SchematicPopupSchematicListContainer",
+             children: (0, eU.jsx)(pU.c, {
+               schematics: FU,
+               onSchematicPicked: UU => {
+                 LU(UU.schematicId), qU("existing"), oU("save")
+               },
+               loading: !1,
+               disableAutoExport: !1
+ ... (30 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L9576-L9834` → after: `L308-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L308-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/273.js#L308-L318) · [Before (L9576-L9834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/273.js#L9576-L9834)

```diff
-     function hk(UU, oU) {
-       const yU = [{
-         sound: "rpgKnifeSlice1",
-         beat: ty,
-         lead: 260,
-         volume: .5,
-         rate: 1
-       }, {
-         sound: "sweep6",
-         beat: ty,
-         lead: 140,
-         volume: .35,
-         rate: .85
-       }, {
-         sound: "rpgMetalPot1",
-         beat: ty,
- ... (243 more removed lines; see GitHub link above)
+     function PU(UU) {
+       let {
+         type: uU,
+         prepopName: FU,
+         ownedSchematics: tU,
+         onSubmit: aU,
+         onBack: gU
+       } = UU;
+       const {
+         t: pU
+       } = (0, xU.C)(), [nU, NU] = (0, AU.useState)(""), [oU, KU] = (0, AU.useState)(""), [LU, bU] = (0, AU.useState)(null), [qU, CU] = (0, AU.useState)(!0), GU = UU => {
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L9836-L9852` → after: `L320-L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L320-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/273.js#L320-L389) · [Before (L9836-L9852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/273.js#L9836-L9852)

```diff
-         null === (UU = this.loop) || void 0 === UU || UU.stop(), this.loop = null
-       }
-       findNearest(UU) {
-         let oU = -1,
-           yU = 1 / 0;
-         for (let qU = 0; qU < this.lava.length; qU += 3) {
-           const RU = this.lava[qU] - UU[0],
-             DU = this.lava[qU + 1] - UU[1],
-             VU = this.lava[qU + 2] - UU[2],
-             kU = RU * RU + DU * DU + VU * VU;
-           kU < yU && (yU = kU, oU = qU)
-         }
-         return oU < 0 ? null : {
-           position: [this.lava[oU], this.lava[oU + 1], this.lava[oU + 2]],
-           distance: Math.sqrt(yU)
-         }
- ... (1 more removed lines; see GitHub link above)
+         UU = null !== (aU = UU) && void 0 !== aU ? aU : nU;
+         const gU = (0, sU.Bb)(UU, "new" === uU || "existing" === uU && UU !== FU);
+         return gU ? (bU(pU(gU.translationKey, gU.params)), !1) : "new" === uU && tU.find((uU => uU.name === UU)) ? (bU(pU("worldBuilder:schematicAlreadyExists")), !1) : (bU(null), !0)
+       };
+       return (0, eU.jsxs)("div", {
+         className: "SaveSchematicWindow",
+         children: [(0, eU.jsx)("h2", {
+           className: "SchematicPopupSubtitle",
+           children: pU("general:name")
+         }), (0, eU.jsx)(vU.c, {
+           className: dU()("SaveSchematicName", {
+             Error: LU
+           }),
+           forcedText: FU,
+           onValueChange: UU => {
+             NU(UU), GU(UU)
+ ... (54 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L9854-L9902` → after: `L391-L414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L391-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/273.js#L391-L414) · [Before (L9854-L9902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/273.js#L9854-L9902)

```diff
-     var Ok = yU(2318),
-       Jk = yU(41654);
-     const Gk = {
-       "Grey Portal": "Gray"
-     };
-     for (const Nk of hU.qd) Gk[`${Nk} Portal`] = Nk;
-     const Yk = Object.keys(Gk),
-       Qk = Object.fromEntries(Yk.map((UU => [UU, (0, hU.gb)(hU.O[`${(0,hU.Pe)(Gk[UU])}Team`])])));
-     Object.fromEntries(Yk.map((UU => [UU, hU.O[`${(0,hU.Pe)(Gk[UU])}UiText`]])));
-     class Ak {
-       constructor(UU, oU) {
-         this.presentation = UU, this.portal = oU, this.unlocked = void 0
-       }
-       HT(UU) {
-         const oU = !1 === this.unlocked && UU;
-         this.unlocked = UU, this.NT();
- ... (33 more removed lines; see GitHub link above)
+     var hU = FU(1437),
+       EU = FU(2155),
+       yU = FU(40131),
+       cU = FU(1345);
+ 
+     function zU(UU, uU) {
+       if ("devDownloadJson" !== UU) ! function(UU, uU) {
+         const FU = hU.clientSideServerUrls.getHttpUrlFromWebSocketUrl((0, gU.c)().websocketUrl);
+         let nU = !1;
+         const NU = async (UU, uU) => {
+           if (nU) return;
+           nU = !0;
+           const {
+             gameNameWithVariation: tU,
+             lobbyName: pU
+           } = (0, gU.c)(), NU = {
+ ... (8 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L9904-L10051` → after: `L416-L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L416-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/273.js#L416-L453) · [Before (L9904-L10051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/273.js#L9904-L10051)

```diff
-         }
-       }
-       NT() {
-         var UU;
-         const oU = this.unlocked ? this.portal.unlockedBlock : null !== (UU = this.portal.lockedBlock) && void 0 !== UU ? UU : "Light Gray Portal",
-           {
-             min: yU,
-             max: qU
-           } = this.portal;
-         for (let RU = yU[0]; RU <= qU[0]; RU++)
-           for (let UU = yU[1]; UU <= qU[1]; UU++)
-             for (let DU = yU[2]; DU <= qU[2]; DU++) this.presentation.hasChunk(RU, UU, DU) && this.presentation.JF(RU, UU, DU) !== oU && this.presentation.ow(RU, UU, DU, oU)
-       }
-     }
-     var Hk = yU(41511);
-     yU(41491);
- ... (132 more removed lines; see GitHub link above)
+         };
+         if ("Plugin|WorldBuilder|SaveSchematic" === UU) ! function(UU) {
+           let {
+             ownedSchematics: uU,
+             onChosenDownload: FU,
+             onChosenEdit: tU,
+             onChosenNew: aU,
+             onClose: gU
+           } = UU;
+           oU.NotificationProvider.showCustomPopup({
+             body: UU => (0, eU.jsx)(GU, {
+               ownedSchematics: uU,
+               onChosenDownload: FU,
+               onChosenEdit: tU,
+               onChosenNew: aU,
+               onClose: UU
+ ... (22 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L10053-L10058` → after: `L455-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L455-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/273.js#L455-L456) · [Before (L10053-L10058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/273.js#L10053-L10058)

```diff
-           requestQuestArrive: (UU, oU) => {
-             AU.sendMessageToServer(bU, {
-               devQuestsAction: "arrive",
-               devQuestsQuestId: UU,
-               devQuestsCompletes: oU
-             })
+           onClose: () => {
+             NU("cancel", {})
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L10060-L10069` → after: `L458-L463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L458-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/273.js#L458-L463) · [Before (L10060-L10069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/273.js#L10060-L10069)

```diff
-           requestForge: UU => {
-             let {
-               blade: oU,
-               guard: yU,
-               handle: qU
-             } = UU;
-             AU.sendMessageToServer("skyblockForgeSword", {
-               forgeBlade: oU,
-               forgeGuard: yU,
-               forgeHandle: qU
+           onChosenEdit: (UU, uU, FU, tU) => {
+             NU("save-to-profile", {
+               schematicId: UU,
+               name: uU,
+               description: FU,
+               includeLobbyCode: tU
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L10072-L10078` → after: `L466-L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L466-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/273.js#L466-L471) · [Before (L10072-L10078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/273.js#L10072-L10078)

```diff
-           requestDialogue: () => {
-             AU.sendMessageToServer("skyblockQuestDialogue", null)
-           },
-           requestSmuggle: (UU, oU) => {
-             AU.sendMessageToServer("skyblockSmugglerBuy", {
-               smugglerDay: UU,
-               smugglerSlot: oU
+           onChosenNew: (UU, uU, FU) => {
+             NU("save-to-profile", {
+               schematicId: null,
+               name: UU,
+               description: uU,
+               includeLobbyCode: FU
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L10081-L10083` → after: `L509-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L509-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/273.js#L509-L511) · [Before (L10081-L10083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/273.js#L10081-L10083)

```diff
-           requestKeepersChairAim: UU => {
-             AU.sendMessageToServer("skyblockKeepersChairAim", {
-               keepersChairAimIsland: UU
+           onChosenPreset: UU => {
+             NU("load-from-profile", {
+               schematicId: UU
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L10086-L10093` → after: `L514-L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L514-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/273.js#L514-L515) · [Before (L10086-L10093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/273.js#L10086-L10093)

```diff
-           requestReachLogOpen: () => {
-             AU.sendMessageToServer("skyblockReachLogOpen", null)
-           },
-           requestLampLight: UU => {
-             AU.sendMessageToServer("skyblockLampLightCommand", UU)
-           },
-           requestTravel: UU => {
-             AU.sendMessageToServer("skyblockMapTravel", UU)
+           onClose: () => {
+             NU("cancel", {})
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L10096-L10200` → after: `L518-L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L518-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/273.js#L518-L520) · [Before (L10096-L10200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/273.js#L10096-L10200)

```diff
-         let kU, MU, ZU, TU, PU, pU, FU, eU, lU, sU, OU, GU, QU, AU, HU = null;
-         const xU = bk[null !== yU && void 0 !== yU ? yU : ""],
-           tU = (UU, oU) => {
-             null !== xU && void 0 !== xU && xU.raises(oU) && AU.setNametagOffset(UU, xU.rise)
-           },
-           IU = new wk({
-             getLocalHookPosition: () => {
-               const UU = BU.getLocalHook();
-               return null !== UU && AU.checkValid(UU) ? AU.SF(UU) : null
-             },
-             playParticles: UU => {
-               AU.playParticleEffect(UU)
-             },
-             vibrate: UU => {
-               XU.c.play("fishBite", UU)
-             },
- ... (89 more removed lines; see GitHub link above)
+         else if ("Plugin|WorldBuilder|ListSchematics" === UU)(0, pU.g)({
+           ownedSchematics: Array.isArray(uU) ? uU : uU.schematics,
+           currentWorldSchematicId: Array.isArray(uU) ? null : uU.currentWorldSchematicId,
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L10202-L10414` → after: `L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/273.js#L522) · [Before (L10202-L10414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/273.js#L10202-L10414)

```diff
-             var UU, oU, yU, qU, RU, DU, nU, hU, pU, mU, CU, wU, KU, rU, aU;
-             cU && uU.m.unsubscribe(cU), null === (UU = QU) || void 0 === UU || UU(), EU.dispose(), null === (oU = HU) || void 0 === oU || oU.dispose(), BU.dispose(), VU.dispose(), null === (yU = kU) || void 0 === yU || yU(), null === (qU = MU) || void 0 === qU || qU(), null === ( … [truncated]
-           },
-           onPlayerChangeBlock: (UU, oU, qU, RU, kU, MU) => {
-             if (UU === DU && "Air" === MU) {
-               const UU = AU.getClientOption(DU, "creative");
-               VU.skills.predictBlock([oU, qU, RU], kU, UU);
-               const MU = function(UU, oU) {
-                   if ("hub" === oU || "farming_1" === oU || "mining_1" === oU) return !gU.has(UU) || "hub" !== oU && "mining_1" !== oU ? Object.hasOwn(vU, UU) ? vU[UU] : void 0 : zU
-                 }(kU, yU),
-                 ZU = ("hub" === yU || "mining_1" === yU) && (hU.Sd.some((UU => UU === kU)) || Object.hasOwn(LU, kU) || "mining_1" === yU && "Block of Coal" === kU);
-               UU || void 0 === MU && !ZU || AU.ow(oU, qU, RU, null !== MU && void 0 !== MU ? MU : zU)
-             }
-           },
-           onPlayerAttackEntity: (UU, oU) => {
-             if (UU !== DU || "Player" !== AU.getEntityType(oU)) return;
- ... (197 more removed lines; see GitHub link above)
+             NU("cancel", {})
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L10416-L10455` → after: `L524-L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L524-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/273.js#L524-L542) · [Before (L10416-L10455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/273.js#L10416-L10455)

```diff
-         }
-       }
-   },
-   41471: (UU, oU, yU) => {
-     yU.d(oU, {
-       b: () => DU,
-       f: () => RU
-     });
-     var qU = yU(411);
-     const RU = (0, qU._b)([0, 0, -1]),
-       DU = [{
-         name: "S",
-         bearing: (0, qU._b)([0, 0, 1])
-       }, {
-         name: "E",
-         bearing: (0, qU._b)([-1, 0, 0])
- ... (24 more removed lines; see GitHub link above)
+         });
+         else if ("Plugin|WorldBuilder|ExportWorld" === UU) {
+           var dU;
+           const UU = null !== (dU = uU.schematic) && void 0 !== dU ? dU : uU;
+           (0, CU.j)({
+             schematic: UU,
+             inSourceWorld: UU.schematicId === uU.currentWorldSchematicId,
+             presetGameCategory: (0, yU.i)(),
+             onClose: () => {
+               NU("cancel", {})
+             }
+           })
+         } else console.error(`Unknown plugin message type ${UU}`)
+       }(UU, uU);
+       else {
+         const UU = JSON.stringify(uU.data, null, 2);
+ ... (3 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/274.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/274.js` (26 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/274.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/274.js#L2)

```diff
- export const ids = [274];
+ export const ids = [66, 274];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L4` → after: `L4-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L4-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/274.js#L4-L135) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/274.js#L4)

```diff
-   39082: (UU, oU, yU) => {
+   41923: (UU, uU, FU) => {
+     var tU = {
+       "./combat_1.png": 41926,
+       "./dungeon_crumbling_crypt.png": 41933,
+       "./dungeon_frozen_hollow.png": 41937,
+       "./dungeon_wildwood_grove.png": 41939,
+       "./dungeons.png": 41945,
+       "./farming_1.png": 41952,
+       "./fishing_1.png": 41955,
+       "./hub.png": 41959,
+       "./island.png": 41964,
+       "./mining_1.png": 41968,
+       "./mining_1_bridge.png": 41971,
+       "./mining_1_gallery.png": 41976,
+       "./mining_1_hollow.png": 41984,
+       "./mining_1_village.png": 41993
+ ... (116 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L8-L21` → after: `L139-L8956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L139-L8956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/274.js#L139-L8956) · [Before (L8-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/274.js#L8-L21)

```diff
-     var qU = yU(1350),
-       RU = yU.n(qU),
-       DU = yU(1877),
-       VU = yU(1347),
-       kU = yU(996),
-       MU = yU(1440),
-       ZU = yU(1799),
-       nU = yU(1870),
-       TU = yU(5463),
-       hU = yU(1721),
-       PU = yU(5395),
-       pU = yU(4024),
-       mU = yU(1548);
-     const CU = 2;
+     var tU = FU(41801);
+     const aU = "island";
+     var gU = FU(41868);
+ 
+     function pU(UU, uU, FU) {
+       const tU = "local" === uU,
+         pU = UU.background,
+         NU = uU => pU ? (0, gU.d)(uU[0] - UU.mapOrigin[0], uU[2] - UU.mapOrigin[2], pU.bounds) : [50, 50],
+         dU = (UU.insideDungeon ? [] : UU.landmarks).map((UU => {
+           var uU, tU;
+           return {
+             id: UU.id,
+             name: FU(UU.visited && UU.nameKey ? null !== (uU = UU.mapLabelKey) && void 0 !== uU ? uU : UU.nameKey : "skyblockGame:mapUnknown"),
+             icon: UU.visited && null !== (tU = UU.icon) && void 0 !== tU ? tU : "unknown",
+             visited: UU.visited,
+             current: !1,
+ ... (8802 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L24-L29` → after: `L8959-L8965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R8959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L8959-L8965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/274.js#L8959-L8965) · [Before (L24-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/274.js#L24-L29)

```diff
-       return "firstPartyGame" === UU.type ? {
-         type: "game",
-         gameNameWithVariation: UU.gameNameWithVariation
-       } : {
-         type: "preview",
-         preview: UU.preview
+       return 650 + 220 * UU
+     }
+ 
+     function mp(UU) {
+       return {
+         "--letter-delay": `${Hp(UU)}ms`,
+         "--letter-land": `${Hp(UU)+300}ms`
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L35-L37` → after: `L8971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R8971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L8971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/274.js#L8971) · [Before (L35-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/274.js#L35-L37)

```diff
-         game: oU,
-         disabled: yU,
-         showPlaceholder: qU
+         letterCount: uU
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L39-L48` → after: `L8973-L8996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R8973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L8973-L8996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/274.js#L8973-L8996) · [Before (L39-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/274.js#L39-L48)

```diff
-       return null !== oU ? (0, mU.jsx)(PU.d, {
-         source: wU(oU),
-         gameWidth: "100%",
-         useLongRatio: !0,
-         disabled: yU,
-         entrySource: "customGamePlace"
-       }) : qU ? (0, mU.jsx)(PU.b, {
-         gameWidth: "100%",
-         useLongRatio: !0
-       }) : null
+       return (0, Wa.jsxs)("div", {
+         className: "SkyblockMailboxArt",
+         "aria-hidden": "true",
+         children: [(0, Wa.jsx)("img", {
+           className: "SkyblockMailboxFrame",
+           src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAPUlEQVR4nGNgGBTgPxbMgKHoU7Y/Cr7hqI9VMVji8yqV//8veYHxPC0l7ApBEugYp/UgXBNljteN6BrIBwC4hzWhsgbVSgAAAABJRU5ErkJggg==",
+           alt: ""
+         }), (0, Wa.jsx)("img", {
+           className: "SkyblockMailboxFrame SkyblockMailboxFrameFlag",
+           src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAATElEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEU/H/T9n+YIUgGoRvOOpjVQyWACkE0SA8T0sJu0KQBDrGaT0I10SZ43UjugbyAQAsw0ABFINz6QAAAABJRU5ErkJggg==",
+           alt: ""
+         }), (0, Wa.jsx)("img", {
+           className: "SkyblockMailboxFrame SkyblockMailboxFrameOpen",
+           src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAW0lEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEjBlQFH3K9gcrBNEgHGyt9P//rwMYiv/fcNQHKwTRIPzh8SEwxlA4T0sJBYNMBJmM1XoQrokyx+tGdA3kAwD3jUzPjfodhAAAAABJRU5ErkJggg==",
+           alt: ""
+         }), Array.from({
+ ... (8 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L52` → after: `L9000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R9000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L9000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/274.js#L9000) · [Before (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/274.js#L52)

```diff
-       var oU;
+       var uU, FU, tU;
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L54-L60` → after: `L9002-L9003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R9002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L9002-L9003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/274.js#L9002-L9003) · [Before (L54-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/274.js#L54-L60)

```diff
-         category: yU,
-         title: qU,
-         tintColour: RU,
-         layout: DU,
-         gameCount: VU,
-         games: kU,
-         landscape: MU = !1
+         letter: aU,
+         index: gU
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L63-L79` → after: `L9006-L9016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R9006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L9006-L9016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/274.js#L9006-L9016) · [Before (L63-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/274.js#L63-L79)

```diff
-         followsLeader: ZU
-       } = (0, pU.f)(), TU = null !== (oU = null === kU || void 0 === kU ? void 0 : kU.slice(0, VU)) && void 0 !== oU ? oU : [], PU = {
-         "--custom-game-place-tint": RU
-       }, wU = DU.bigTiles ? "calc(var(--custom-game-place-tile-width) * 2 + var(--custom-game-place-inner-gap))" : "var(--custom-game-place-tile-width)", FU = DU.bigTiles ? 1 : CU;
-       return (0, mU.jsxs)("div", {
-         className: "CustomGamePlacePanel AnimFadeIn",
-         style: PU,
-         children: [(0, mU.jsx)("h2", {
-           className: "CustomGamePlacePanelHeading",
-           children: (0, mU.jsxs)(nU.LinkPreserveSearch, {
-             to: `/custom-games/${encodeURIComponent(yU)}`,
-             className: "CustomGamePlacePanelTitle SmallTextBold",
-             children: [(0, mU.jsx)("span", {
-               children: qU
-             }), (0, mU.jsx)(hU.c, {
-               name: "arrow-up"
- ... (1 more removed lines; see GitHub link above)
+         t: pU
+       } = (0, Aa.C)(), nU = null !== (uU = null === (FU = aU.items[0]) || void 0 === FU ? void 0 : FU.itemName) && void 0 !== uU ? uU : Tp;
+       return (0, Wa.jsxs)("li", {
+         className: "SkyblockMailboxLetter",
+         style: mp(gU),
+         children: [(0, Wa.jsx)("div", {
+           className: "SkyblockMailboxStamp",
+           "aria-hidden": "true",
+           children: (0, Wa.jsx)(na.e, {
+             itemName: nU,
+             amount: 0
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L82-L96` → after: `L9019-L9035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R9019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L9019-L9035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/274.js#L9019-L9035) · [Before (L82-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/274.js#L82-L96)

```diff
-           className: "CustomGamePlacePanelGames",
-           style: {
-             gridTemplateColumns: `repeat(${MU?DU.columnCount:FU}, ${MU?wU:"minmax(0, 1fr)"})`,
-             rowGap: MU && DU.bigTiles ? "calc(var(--custom-game-place-inner-gap) * 5 / 3)" : void 0
-           },
-           children: Array.from({
-             length: VU
-           }, ((UU, oU) => {
-             var yU;
-             return (0, mU.jsx)(KU, {
-               game: null !== (yU = TU[oU]) && void 0 !== yU ? yU : null,
-               disabled: ZU,
-               showPlaceholder: !kU
-             }, oU)
-           }))
+           className: "SkyblockMailboxReason",
+           children: pU(aU.reasonKey, null !== (tU = aU.reasonParams) && void 0 !== tU ? tU : void 0)
+         }), (0, Wa.jsxs)("div", {
+           className: "SkyblockMailboxContents",
+           children: [aU.coins > 0 && (0, Wa.jsxs)("span", {
+             className: "SkyblockMailboxGift SkyblockMailboxCoins",
+             children: [(0, Wa.jsx)(na.e, {
+               itemName: Tp,
+               amount: 0
+             }), "+", (0, da.g)(aU.coins)]
+           }), aU.items.map(((UU, uU) => (0, Wa.jsxs)("span", {
+             className: "SkyblockMailboxGift",
+             children: [(0, Wa.jsx)(na.e, {
+               itemName: UU.itemName,
+               amount: 0
+             }), UU.label, " \xd7", UU.amount]
+ ... (1 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L100-L104` → after: `L9039-L9058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R9039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L9039-L9058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/274.js#L9039-L9058) · [Before (L100-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/274.js#L100-L104)

```diff
-     const eU = {
-       parkourPlace: UU => (0, mU.jsxs)("div", {
-         className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape AnimFadeIn",
-         children: [(0, mU.jsxs)("div", {
-           className: "CustomGamePlaceUpper",
+ 
+     function Vp(UU) {
+       let {
+         view: uU
+       } = UU;
+       const {
+         t: FU
+       } = (0, Aa.C)();
+       return (0, Wa.jsx)("div", {
+         className: "SkyblockMailbox",
+         style: {
+           "--mail-duration": `${uU.durationMs}ms`,
+           "--flag-up": "300ms",
+           "--door-open": "500ms",
+           "--more-land": `${Hp(uU.letters.length)+300}ms`
+         },
+ ... (4 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L106-L118` → after: `L9060-L9110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R9060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L9060-L9110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/274.js#L9060-L9110) · [Before (L106-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/274.js#L106-L118)

```diff
-             className: "CustomGamePlaceMain",
-             children: [(0, mU.jsxs)("div", {
-               className: "CustomGamePlaceRow",
-               children: [UU(0), UU(2)]
-             }), UU(1)]
-           }), UU(4)]
-         }), (0, mU.jsxs)("div", {
-           className: "CustomGamePlaceRow",
-           children: [UU(3), UU(5)]
-         })]
-       }),
-       holidayPlace: UU => (0, mU.jsx)("div", {
-         className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape HolidayPlaceMosaic AnimFadeIn",
+             className: "SkyblockMailboxHeading",
+             children: [(0, Wa.jsx)(wp, {
+               letterCount: uU.letters.length
+             }), (0, Wa.jsx)("span", {
+               className: "SkyblockMailboxTitle",
+               children: FU("skyblockGame:mailboxTitle")
+             })]
+           }), (0, Wa.jsx)("ol", {
+             className: "SkyblockMailboxLetters",
+             children: uU.letters.map(((UU, uU) => (0, Wa.jsx)(Yp, {
+               letter: UU,
+               index: uU
+             }, uU)))
+           }), uU.more > 0 && (0, Wa.jsx)("div", {
+             className: "SkyblockMailboxMore",
+             children: FU("skyblockGame:mailboxMore", {
+ ... (35 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L120-L121` → after: `L9112-L9155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R9112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L9112-L9155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/274.js#L9112-L9155) · [Before (L120-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/274.js#L120-L121)

```diff
-           className: "CustomGamePlaceRow",
-           children: [UU(0), UU(1)]
+           className: ta()("SkyblockMagmawardHud", `SkyblockMagmawardHud-${tU.fuelState}`, {
+             "SkyblockMagmawardHud-partial": !tU.fullSet,
+             "SkyblockMagmawardHud-armed": tU.fullSet && "empty" !== tU.fuelState
+           }),
+           children: [null !== tU.flare && (0, Wa.jsx)("div", {
+             className: `SkyblockMagmawardFlare SkyblockMagmawardFlare-${tU.flare}`
+           }, `flare:${tU.flareToken}`), (0, Wa.jsx)("div", {
+             className: ta()("SkyblockMagmawardPieces", {
+               SkyblockMagmawardPiecesComplete: tU.setLit
+             }),
+             children: tU.pieces.map(((UU, uU) => (0, Wa.jsx)("div", {
+               className: ta()("SkyblockMagmawardPiece", {
+                 SkyblockMagmawardPieceWorn: UU.worn,
+                 SkyblockMagmawardPieceJustWorn: UU.justWorn
+               }),
+               children: (0, Wa.jsx)(na.e, {
+ ... (28 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L124` → after: `L9158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R9158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L9158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/274.js#L9158) · [Before (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/274.js#L124)

```diff
-     };
+     }
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L128-L129` → after: `L9162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R9162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L9162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/274.js#L9162) · [Before (L128-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/274.js#L128-L129)

```diff
-         place: oU,
-         categories: yU
+         controller: uU
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L131-L137` → after: `L9164-L9195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R9164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L9164-L9195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/274.js#L9164-L9195) · [Before (L131-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/274.js#L131-L137)

```diff
-       return eU[oU]((UU => {
-         const oU = yU[UU];
-         return (0, mU.jsx)(FU, {
-           ...oU,
-           landscape: !0
-         }, oU.id)
-       }))
+       const {
+         t: FU,
+         selectedLanguage: tU
+       } = (0, Aa.C)(), aU = (0, oa.h)(it, uU.getSnapshot());
+       return null === aU ? null : (0, Wa.jsx)(ga.g, {
+         placement: "statBars",
+         children: (0, Wa.jsxs)("div", {
+           className: ta()("SkyblockGlowtideChip", {
+             SkyblockGlowtideChipInRange: aU.inRange
+           }),
+           style: {
+             "--glowtide-colour": aU.colour
+           },
+           "aria-label": FU("skyblockGame:glowtideChipLabel"),
+           children: [(0, Wa.jsx)("div", {
+             className: "SkyblockGlowtideChipOrb"
+ ... (16 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L139-L141` → after: `L9197-L9582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R9197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L9197-L9582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/274.js#L9197-L9582) · [Before (L139-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/274.js#L139-L141)

```diff
-     const sU = {
-       parkourPlace: [{
-         columnCount: 2
+ 
+     function Fn(UU) {
+       let {
+         controller: uU
+       } = UU;
+       const {
+         t: FU
+       } = (0, Aa.C)(), tU = (0, oa.h)(Gt, uU.getSnapshot());
+       return null === tU ? null : (0, Wa.jsx)(ga.g, {
+         placement: "statBars",
+         children: (0, Wa.jsxs)("div", {
+           className: ta()("SkyblockGlowMeter", {
+             SkyblockGlowMeterFull: tU.full
+           }),
+           "aria-label": FU("skyblockGame:glowMeterLabel", {
+             fill: String(tU.fill),
+ ... (370 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L143` → after: `L9584-L9588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R9584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L9584-L9588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/274.js#L9584-L9588) · [Before (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/274.js#L143)

```diff
-         columnCount: 6
+         sound: "sweep6",
+         beat: rF,
+         lead: 140,
+         volume: .35,
+         rate: .85
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L145` → after: `L9590-L9594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R9590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L9590-L9594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/274.js#L9590-L9594) · [Before (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/274.js#L145)

```diff
-         columnCount: 4
+         sound: "rpgMetalPot1",
+         beat: rF,
+         lead: 100,
+         volume: 1,
+         rate: .78 + .04 * Math.random()
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L147` → after: `L9596-L9600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R9596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L9596-L9600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/274.js#L9596-L9600) · [Before (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/274.js#L147)

```diff
-         columnCount: 3
+         sound: "hit1",
+         beat: rF,
+         lead: 0,
+         volume: .8,
+         rate: .7
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L149` → after: `L9602-L9606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R9602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L9602-L9606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/274.js#L9602-L9606) · [Before (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/274.js#L149)

```diff
-         columnCount: 1
+         sound: "lowDrum1",
+         beat: rF,
+         lead: 60,
+         volume: .6,
+         rate: 1
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L151-L155` → after: `L9608-L9612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R9608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L9608-L9612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/274.js#L9608-L9612) · [Before (L151-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/274.js#L151-L155)

```diff
-         columnCount: 4
-       }],
-       holidayPlace: [{
-         columnCount: 1,
-         bigTiles: !0
+         sound: "zapAccent1",
+         beat: 360,
+         lead: 60,
+         volume: .3,
+         rate: 1.3
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L157-L176` → after: `L9614-L9669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R9614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L9614-L9669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/274.js#L9614-L9669) · [Before (L157-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/274.js#L157-L176)

```diff
-         columnCount: 5
-       }]
-     };
-     var rU = yU(1361);
- 
-     function aU() {
-       var UU;
-       const {
-         t: oU
-       } = (0, MU.J)(), yU = (0, DU.x)(), qU = (0, rU.e)(), hU = (0, TU.b)({
-         refresh: !0
-       }), PU = yU.customGamePlace;
-       if (!(0, VU.p)(PU)) return (0, mU.jsx)(nU.NavigatePreserveSearch, {
-         to: "/"
-       });
-       const pU = kU.c[PU],
- ... (4 more removed lines; see GitHub link above)
+         sound: "firecracker",
+         hK: !0,
+         beat: 420,
+         lead: 160,
+         volume: .25,
+         rate: 1.4,
+         cutAfter: 500
+       }, {
+         sound: "fireBurn",
+         beat: An + 150,
+         lead: 400,
+         volume: .6,
+         rate: 1.2
+       }, {
+         sound: "bigDrumSwish",
+         hK: !0,
+ ... (40 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L179-L185` → after: `L9770-L9802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R9770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L9770-L9802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/274.js#L9770-L9802) · [Before (L179-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/274.js#L179-L185)

```diff
-             id: UU.id,
-             category: UU.category,
-             title: oU(UU.displayTranslationKey),
-             tintColour: UU.tintColour,
-             layout: KU[yU],
-             gameCount: UU.maxGames,
-             games: null !== (qU = null === wU || void 0 === wU ? void 0 : wU[UU.id]) && void 0 !== qU ? qU : null
+             texture: "glint",
+             pos1: [FU - .3, tU, aU - .3],
+             pos2: [FU + .3, tU + .2, aU + .3],
+             dir1: [-.6, pU, -.6],
+             dir2: [.6, 1.4 * pU, .6],
+             minLifeTime: .5,
+             maxLifeTime: .9,
+             minEmitPower: 1,
+             maxEmitPower: 1.6,
+             minSize: .12,
+             maxSize: .3,
+             manualEmitCount: gU,
+             gravity: [0, -4, 0],
+             velocityGradients: [{
+               timeFraction: 0,
+               factor: 1,
+ ... (17 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L187-L195` → after: `L9804-L10093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R9804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L9804-L10093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/274.js#L9804-L10093) · [Before (L187-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/274.js#L187-L195)

```diff
-         }));
-       return (0, mU.jsxs)("div", {
-         className: RU()("CustomGamePlaceContainer", "AnimFadeIn", {
-           HolidayPlace: "holidayPlace" === PU
-         }),
-         children: [(0, mU.jsx)("div", {
-           className: "BackgroundImage",
-           style: {
-             backgroundImage: `url(/textures/games/${PU}/${pU.largePicture}.png)`
+         }(UU.tier, uU)))
+       }
+     }
+     var qn = FU(1498),
+       Cn = FU(2406),
+       vn = FU(34),
+       sn = FU(42016),
+       Gn = FU(221);
+     const Pn = Gn.e.Eb * Gn.e.playerEyeToHeightRatio;
+     class hn {
+       constructor(UU) {
+         this.host = UU, this.lava = [], this.loop = null, this.nextUpdateAt = 0
+       }
+       ro(UU) {
+         this.lava = UU, this.nextUpdateAt = 0
+       }
+ ... (274 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L197-L215` → after: `L10095-L10448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R10095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L10095-L10448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/274.js#L10095-L10448) · [Before (L197-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/274.js#L197-L215)

```diff
-         }), (0, mU.jsx)("h1", {
-           className: "VisuallyHidden",
-           children: oU(pU.title)
-         }), (0, mU.jsx)("div", {
-           className: "CustomGamePlaceHeaderContainer",
-           children: (0, mU.jsx)(ZU.c, {
-             onClick: () => (0, nU.navigatePreserveSearch)("/"),
-             children: oU("homePage:backToGames")
-           })
-         }), !qU && (0, mU.jsx)(lU, {
-           place: PU,
-           categories: eU
-         }), qU && (0, mU.jsx)("div", {
-           className: RU()("CustomGamePlaceMosaic", "CustomGamePlaceMosaicPortrait"),
-           children: eU.map((UU => (0, mU.jsx)(FU, {
-             ...UU
- ... (3 more removed lines; see GitHub link above)
+         });
+         let nU, NU, dU, oU, KU, xU, CU, vU, iU, sU, hU, yU, zU, JU, SU = null;
+         const jU = jn[null !== FU && void 0 !== FU ? FU : ""],
+           kU = (UU, uU) => {
+             null !== jU && void 0 !== jU && jU.raises(uU) && JU.setNametagOffset(UU, jU.rise)
+           },
+           XU = new bn({
+             getLocalHookPosition: () => {
+               const UU = RU.getLocalHook();
+               return null !== UU && JU.checkValid(UU) ? JU.mC(UU) : null
+             },
+             playParticles: UU => {
+               JU.playParticleEffect(UU)
+             },
+             vibrate: UU => {
+               HU.g.play("fishBite", UU)
+ ... (338 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/275.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/275.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896)

#### 1. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/275.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/275.js#L4-L6)

```diff
-   39105: (UU, oU, yU) => {
-     yU.d(oU, {
-       b: () => rU
+   39499: (UU, uU, FU) => {
+     FU.r(uU), FU.d(uU, {
+       default: () => PU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L8-L9` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/275.js#L8) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/275.js#L8-L9)

```diff
-     var qU = yU(68),
-       RU = yU(1350),
+     var tU = FU(1331),
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L11-L26` → after: `L10-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L10-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/275.js#L10-L29) · [Before (L11-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/275.js#L11-L26)

```diff
-       VU = yU(39118),
-       kU = yU(39131),
-       MU = yU(39140),
-       ZU = yU(39110);
-     const nU = new Map;
- 
-     function TU(UU) {
-       const oU = `${UU.palette.join(",")}|${UU.pixels}`;
-       let yU = nU.get(oU);
-       if (void 0 === yU) {
-         const qU = document.createElement("canvas");
-         qU.width = ZU.i, qU.height = ZU.i;
-         const RU = qU.getContext("2d");
-         (0, VU.e)(UU).forEach(((UU, oU) => {
-           null !== UU && (RU.fillStyle = UU, RU.fillRect(oU % ZU.i, Math.floor(oU / ZU.i), 1, 1))
-         })), yU = qU.toDataURL(), nU.set(oU, yU)
+       gU = FU(1872),
+       pU = FU(1327),
+       nU = FU(990),
+       NU = FU(1424),
+       dU = FU(1796),
+       AU = FU(1862),
+       oU = FU(5601),
+       WU = FU(1712),
+       KU = FU(5537),
+       xU = FU(4143),
+       LU = FU(1548);
+     const eU = 2;
+ 
+     function bU(UU) {
+       return "firstPartyGame" === UU.type ? {
+         type: "game",
+ ... (4 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L28-L95` → after: `L31-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L31-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/275.js#L31-L51) · [Before (L28-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/275.js#L28-L95)

```diff
-       return yU
-     }
-     var hU = yU(39127);
-     const PU = new Map(hU.b.map((UU => {
-         let {
-           set: oU,
-           loadIcons: yU
-         } = UU;
-         return [oU.scope, yU]
-       }))),
-       pU = new Map;
- 
-     function mU(UU) {
-       return PU.has(UU)
-     }
- 
- ... (52 more removed lines; see GitHub link above)
+     }
+ 
+     function qU(UU) {
+       let {
+         game: uU,
+         disabled: FU,
+         showPlaceholder: tU
+       } = UU;
+       return null !== uU ? (0, LU.jsx)(KU.f, {
+         source: bU(uU),
+         gameWidth: "100%",
+         useLongRatio: !0,
+         disabled: FU,
+         entrySource: "customGamePlace"
+       }) : tU ? (0, LU.jsx)(KU.d, {
+         gameWidth: "100%",
+ ... (5 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L98-L103` → after: `L54-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L54-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/275.js#L54-L60) · [Before (L98-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/275.js#L98-L103)

```diff
-         scope: yU,
-         id: qU,
-         locked: RU,
-         hidden: VU = !1,
-         silhouette: ZU = !1,
-         className: nU
+         category: FU,
+         title: tU,
+         tintColour: aU,
+         layout: gU,
+         gameCount: pU,
+         games: nU,
+         landscape: NU = !1
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L105-L136` → after: `L62-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L62-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/275.js#L62-L79) · [Before (L105-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/275.js#L105-L136)

```diff
-       const hU = sU(VU ? null : yU),
-         PU = null !== (oU = hU && Object.hasOwn(hU, qU) ? hU[qU] : null) && void 0 !== oU ? oU : eU,
-         pU = function(UU) {
-           return "svg" in UU
-         }(PU),
-         mU = VU ? null : function(UU, oU) {
-           var yU, qU;
-           return null !== (yU = null === (qU = kU.g.getDefinition((0, MU.f)(UU, oU))) || void 0 === qU ? void 0 : qU.category) && void 0 !== yU ? yU : null
-         }(yU, qU);
-       return (0, FU.jsxs)("span", {
-         className: DU()("AchievementIcon", mU && `AchievementTile-${mU}`, nU, {
-           AchievementIconLocked: RU && !ZU,
-           AchievementIconSilhouette: RU && ZU
-         }),
-         "aria-hidden": "true",
-         children: [(0, FU.jsxs)("span", {
- ... (16 more removed lines; see GitHub link above)
+       const {
+         followsLeader: dU
+       } = (0, xU.e)(), oU = null !== (uU = null === nU || void 0 === nU ? void 0 : nU.slice(0, pU)) && void 0 !== uU ? uU : [], KU = {
+         "--custom-game-place-tint": aU
+       }, bU = gU.bigTiles ? "calc(var(--custom-game-place-tile-width) * 2 + var(--custom-game-place-inner-gap))" : "var(--custom-game-place-tile-width)", CU = gU.bigTiles ? 1 : eU;
+       return (0, LU.jsxs)("div", {
+         className: "CustomGamePlacePanel AnimFadeIn",
+         style: KU,
+         children: [(0, LU.jsx)("h2", {
+           className: "CustomGamePlacePanelHeading",
+           children: (0, LU.jsxs)(AU.LinkPreserveSearch, {
+             to: `/custom-games/${encodeURIComponent(FU)}`,
+             className: "CustomGamePlacePanelTitle SmallTextBold",
+             children: [(0, LU.jsx)("span", {
+               children: tU
+             }), (0, LU.jsx)(WU.c, {
+ ... (2 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L140-L252` → after: `L99-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L99-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/275.js#L99-L121) · [Before (L140-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/275.js#L140-L252)

```diff
-     }))
-   },
-   39149: (UU, oU, yU) => {
-     yU.d(oU, {
-       C: () => hU,
-       G: () => nU,
-       J: () => KU,
-       d: () => wU,
-       h: () => mU,
-       k: () => PU,
-       o: () => CU,
-       q: () => VU,
-       s: () => pU,
-       t: () => kU,
-       x: () => MU,
-       z: () => TU
- ... (97 more removed lines; see GitHub link above)
+     }
+     const vU = {
+       parkourPlace: UU => (0, LU.jsxs)("div", {
+         className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape AnimFadeIn",
+         children: [(0, LU.jsxs)("div", {
+           className: "CustomGamePlaceUpper",
+           children: [(0, LU.jsxs)("div", {
+             className: "CustomGamePlaceMain",
+             children: [(0, LU.jsxs)("div", {
+               className: "CustomGamePlaceRow",
+               children: [UU(0), UU(2)]
+             }), UU(1)]
+           }), UU(4)]
+         }), (0, LU.jsxs)("div", {
+           className: "CustomGamePlaceRow",
+           children: [UU(3), UU(5)]
+ ... (7 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L255-L261` → after: `L124-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L124-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/275.js#L124-L214) · [Before (L255-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/275.js#L255-L261)

```diff
-     }
- 
-     function wU(UU, oU) {
-       return new Date(1e3 * oU).toLocaleDateString(UU, {
-         day: "numeric",
-         month: "short",
-         year: "numeric"
+     };
+ 
+     function iU(UU) {
+       let {
+         place: uU,
+         categories: FU
+       } = UU;
+       return vU[uU]((UU => {
+         const uU = FU[UU];
+         return (0, LU.jsx)(CU, {
+           ...uU,
+           landscape: !0
+         }, uU.id)
+       }))
+     }
+     const sU = {
+ ... (75 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/276.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/276.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651)

#### 1. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/276.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/276.js#L4)

```diff
-   39127: (UU, oU, yU) => {
+   39533: (UU, uU, FU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L6-L8` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/276.js#L6) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/276.js#L6-L8)

```diff
-       b: () => kU,
-       c: () => ZU,
-       g: () => MU
+       c: () => yU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L10-L55` → after: `L8-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L8-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/276.js#L8-L95) · [Before (L10-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/276.js#L10-L55)

```diff
-     var qU = yU(39110);
- 
-     function RU(UU) {
-       return Number.isInteger(UU) && UU > 0 && UU <= qU.q
-     }
- 
-     function DU(UU, oU, yU, DU) {
-       const VU = (0, qU.lb)(oU);
-       return void 0 === oU.reward || DU && RU(oU.reward) || VU.push(`reward must be an integer 1-${qU.q}, in a set with a reward`), (0, qU.fb)(UU) || VU.push(`id must match ${qU.l} and not be a prototype key`), oU.progress && (Object.hasOwn(yU, oU.progress.counter) || VU.push(`pr … [truncated]
-     }
-     const VU = function(UU) {
-         var oU, yU, VU, kU, MU;
-         const ZU = null !== (oU = UU.counters) && void 0 !== oU ? oU : {},
-           nU = function(UU) {
-             const oU = [],
-               yU = UU.scope === qU.cb;
- ... (30 more removed lines; see GitHub link above)
+     var tU = FU(55),
+       aU = FU(1331),
+       gU = FU.n(aU),
+       pU = FU(39548),
+       nU = FU(39564),
+       NU = FU(39566),
+       dU = FU(39540);
+     const AU = new Map;
+ 
+     function oU(UU) {
+       const uU = `${UU.palette.join(",")}|${UU.pixels}`;
+       let FU = AU.get(uU);
+       if (void 0 === FU) {
+         const tU = document.createElement("canvas");
+         tU.width = dU.g, tU.height = dU.g;
+         const aU = tU.getContext("2d");
+ ... (72 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L57-L446` → after: `L97-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L97-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/276.js#L97-L155) · [Before (L57-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/276.js#L57-L446)

```diff
-         if (nU.length > 0) {
-           const oU = `Invalid achievement set "${UU.scope}":\n${nU.join("\n")}`;
-           0, console.error(oU)
-         }
-         return {
-           scope: UU.scope,
-           games: UU.games,
-           earnIn: null !== (VU = UU.earnIn) && void 0 !== VU ? VU : "publicLobbies",
-           seedVersion: null !== (kU = UU.seedVersion) && void 0 !== kU ? kU : null,
-           killsPerVictim: null !== (MU = UU.killsPerVictim) && void 0 !== MU ? MU : 3,
-           reward: hU,
-           launchedAt: UU.launchedAt,
-           counters: ZU,
-           achievements: PU
-         }
-       }({
- ... (374 more removed lines; see GitHub link above)
+       }), [UU]), null === UU ? null : (null === FU || void 0 === FU ? void 0 : FU.scope) === UU ? FU.art : null !== (uU = sU.get(UU)) && void 0 !== uU ? uU : null
+     }
+     const PU = 128;
+     let hU = 0;
+ 
+     function EU(UU) {
+       let {
+         src: uU,
+         silhouette: FU
+       } = UU;
+       const [aU] = (0, tU.useState)((() => hU++)), gU = `AchievementArtOutline${aU}${FU?"Silhouette":""}`;
+       return (0, vU.jsxs)("svg", {
+         className: "AchievementIconArt AchievementIconVector",
+         viewBox: "-8 -8 144 144",
+         children: [(0, vU.jsxs)("filter", {
+           id: gU,
+ ... (43 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L448-L451` → after: `L157-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L157-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/276.js#L157-L197) · [Before (L448-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/276.js#L448-L451)

```diff
-       let qU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
-       const RU = null === (yU = kU.find((oU => oU.set.scope === UU))) || void 0 === yU ? void 0 : yU.set;
-       return void 0 !== RU && Object.hasOwn("achievement" === qU ? RU.achievements : RU.counters, oU)
-     }
+       let {
+         scope: FU,
+         id: tU,
+         locked: aU,
+         hidden: pU = !1,
+         lockBadge: dU = !0,
+         className: AU
+       } = UU;
+       const WU = GU(pU ? null : FU),
+         KU = null !== (uU = WU && Object.hasOwn(WU, tU) ? WU[tU] : null) && void 0 !== uU ? uU : iU,
+         xU = pU ? null : function(UU, uU) {
+           var FU, tU;
+           return null !== (FU = null === (tU = nU.h.getDefinition((0, NU.f)(UU, uU))) || void 0 === tU ? void 0 : tU.category) && void 0 !== FU ? FU : null
+         }(FU, tU);
+       return (0, vU.jsxs)("span", {
+         className: gU()("AchievementIcon", xU && `AchievementTile-${xU}`, AU, {
+ ... (25 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L453` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/276.js#L199) · [Before (L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/276.js#L453)

```diff
-   39140: (UU, oU, yU) => {
+   39573: (UU, uU, FU) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L455` → after: `L201-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L201-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/276.js#L201-L204) · [Before (L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/276.js#L455)

```diff
-       c: () => VU,
+       B: () => oU,
+       E: () => dU,
+       G: () => CU,
+       e: () => qU,
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L458` → after: `L207-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L207-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/276.js#L207-L213) · [Before (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/276.js#L458)

```diff
-       k: () => MU
+       i: () => eU,
+       k: () => bU,
+       l: () => pU,
+       n: () => xU,
+       q: () => KU,
+       u: () => nU,
+       y: () => AU
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L460-L479` → after: `L215-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L215-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/276.js#L215-L327) · [Before (L460-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/276.js#L460-L479)

```diff
-     var qU = yU(39110);
-     const RU = /^custom_[A-Za-z0-9_-]{21}$/;
- 
-     function DU(UU, oU) {
-       return `${UU}/${oU}`
-     }
-     const VU = DU(qU.cb, qU.o);
- 
-     function kU(UU) {
-       return RU.test(UU)
-     }
- 
-     function MU(UU) {
-       const oU = UU.indexOf("/"),
-         yU = UU.slice(0, oU),
-         RU = UU.slice(oU + 1);
- ... (4 more removed lines; see GitHub link above)
+     var tU = FU(1916),
+       aU = FU(39566),
+       gU = FU(39540);
+ 
+     function pU(UU, uU) {
+       return UU(`achievements:set_${uU}`)
+     }
+ 
+     function nU(UU, uU, FU, tU) {
+       const nU = tU.filter((UU => {
+         var uU;
+         return (null === (uU = (0, aU.i)(UU)) || void 0 === uU ? void 0 : uU.scope) === FU
+       })).length;
+       if (FU === gU.ab) return 1 === nU ? UU("achievements:toastBackfillAccountOne") : UU("achievements:toastBackfillAccountMany", {
+         count: nU.toLocaleString(uU)
+       });
+ ... (97 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L482` → after: `L330-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L330-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/276.js#L330-L334) · [Before (L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/276.js#L482)

```diff
-   39184: (UU, oU, yU) => {
+   39516: (UU, uU, FU) => {
+     const tU = JSON.parse('{"achievements":{"tab":"Achievements","accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}} coin","reward_coins_ … [truncated]
+     (0, FU(1424).d)(tU)
+   },
+   39548: (UU, uU, FU) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L484-L486` → after: `L336-L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L336-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/276.js#L336-L337) · [Before (L484-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/276.js#L484-L486)

```diff
-       e: () => RU,
-       g: () => pU,
-       i: () => TU
+       d: () => dU,
+       e: () => NU
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L488-L513` → after: `L339-L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L339-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/276.js#L339-L373) · [Before (L488-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/276.js#L488-L513)

```diff
-     var qU = yU(36526);
-     const RU = !1,
-       DU = 12e3,
-       VU = 101,
-       kU = qU.d,
-       MU = (() => {
-         const UU = (DU / 1e3) ** (1 / (VU - 2)),
-           oU = 1e3 / kU,
-           yU = [0, 0];
-         for (let qU = 2; qU <= VU; qU++) yU.push(yU[qU - 1] + Math.round(oU * UU ** (qU - 2)) * kU);
-         return yU
-       })();
- 
-     function ZU(UU) {
-       return UU < VU ? MU[UU + 1] - MU[UU] : DU
-     }
- ... (10 more removed lines; see GitHub link above)
+     var tU = FU(39540);
+     const aU = ".",
+       gU = "#000000",
+       pU = tU.g - 2;
+ 
+     function nU(UU, uU, FU) {
+       const aU = (uU, FU) => uU >= 0 && uU < tU.g && FU >= 0 && FU < tU.g && UU(uU * tU.g + FU);
+       return aU(uU - 1, FU) || aU(uU + 1, FU) || aU(uU, FU - 1) || aU(uU, FU + 1)
+     }
+ 
+     function NU(UU) {
+       if (UU.grid.length !== pU || UU.grid.some((UU => UU.length !== pU))) throw new Error(`Item-style achievement icons are ${pU}\xd7${pU}`);
+       const uU = [gU],
+         FU = new Map;
+       for (const tU in UU.palette) {
+         const aU = UU.palette[tU].toLowerCase();
+ ... (19 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L515-L517` → after: `L375-L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L375-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/276.js#L375-L376) · [Before (L515-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/276.js#L515-L517)

```diff
-         level: oU,
-         xpIntoLevel: UU - nU(oU),
-         xpForNextLevel: ZU(oU)
+         palette: uU,
+         pixels: AU
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L520-L657` → after: `L379-L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L379-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/276.js#L379-L382) · [Before (L520-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/276.js#L520-L657)

```diff
-     const hU = [
-         ["plain", 1],
-         ["bronze", 10],
-         ["silver", 20],
-         ["gold", 30],
-         ["diamond", 40],
-         ["emerald", 60],
-         ["amethyst", 80],
-         ["ruby", 100]
-       ],
-       PU = {
-         plain: "#959eab",
-         bronze: "#e3965a",
-         silver: "#aac6ea",
-         gold: "#f5d142",
-         diamond: "#66e6f5",
- ... (122 more removed lines; see GitHub link above)
+ 
+     function dU(UU) {
+       const uU = [];
+       for (const FU of UU.pixels) uU.push(FU === aU ? null : UU.palette[parseInt(FU, 36)]);
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L659-L782` → after: `L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/276.js#L384) · [Before (L659-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/276.js#L659-L782)

```diff
-     })).sort(((UU, oU) => Number(oU.games === RU.x) - Number(UU.games === RU.x) || (UU.scope < oU.scope ? -1 : UU.scope > oU.scope ? 1 : 0))))
-   },
-   39110: (UU, oU, yU) => {
-     yU.d(oU, {
-       A: () => PU,
-       D: () => eU,
-       E: () => GU,
-       I: () => aU,
-       M: () => QU,
-       P: () => JU,
-       S: () => AU,
-       V: () => HU,
-       Z: () => OU,
-       _: () => YU,
-       cb: () => TU,
-       e: () => ZU,
- ... (108 more removed lines; see GitHub link above)
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/277.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/277.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592)

#### 1. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L4` → after: `L4-L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L4-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/277.js#L4-L607) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/277.js#L4)

```diff
-   39118: (UU, oU, yU) => {
+   39557: (UU, uU, FU) => {
+     FU.d(uU, {
+       b: () => nU,
+       c: () => dU,
+       e: () => NU
+     });
+     var tU = FU(39540);
+ 
+     function aU(UU) {
+       return Number.isInteger(UU) && UU > 0 && UU <= tU.q
+     }
+ 
+     function gU(UU, uU, FU, gU) {
+       const pU = (0, tU.eb)(uU);
+       return void 0 === uU.reward || gU && aU(uU.reward) || pU.push(`reward must be an integer 1-${tU.q}, in a set with a reward`), (0, tU.bb)(UU) || pU.push(`id must match ${tU.j} and not be a prototype key`), uU.progress && (Object.hasOwn(FU, uU.progress.counter) || pU.push(`pr … [truncated]
+     }
+ ... (588 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L7` → after: `L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/277.js#L610) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/277.js#L7)

```diff
-       g: () => MU
+       h: () => nU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L9-L43` → after: `L612-L758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L612-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/277.js#L612-L758) · [Before (L9-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/277.js#L9-L43)

```diff
-     var qU = yU(39110);
-     const RU = ".",
-       DU = "#000000",
-       VU = qU.i - 2;
- 
-     function kU(UU, oU, yU) {
-       const RU = (oU, yU) => oU >= 0 && oU < qU.i && yU >= 0 && yU < qU.i && UU(oU * qU.i + yU);
-       return RU(oU - 1, yU) || RU(oU + 1, yU) || RU(oU, yU - 1) || RU(oU, yU + 1)
-     }
- 
-     function MU(UU) {
-       if (UU.grid.length !== VU || UU.grid.some((UU => UU.length !== VU))) throw new Error(`Item-style achievement icons are ${VU}\xd7${VU}`);
-       const oU = [DU],
-         yU = new Map;
-       for (const qU in UU.palette) {
-         const RU = UU.palette[qU].toLowerCase();
- ... (19 more removed lines; see GitHub link above)
+     var tU = FU(39566),
+       aU = FU(39540),
+       gU = FU(39557);
+     class pU {
+       constructor(UU) {
+         this.sets = UU, this.globalSet = void 0, this.setByScope = new Map, this.setsByGame = new Map;
+         const uU = UU.filter((UU => UU.games === aU.x));
+         if (1 !== uU.length) throw new Error(`Expected one global achievement set, got ${uU.length}`);
+         this.globalSet = uU[0];
+         for (const FU of UU) this.add(FU);
+         for (const FU of this.setsByGame.values()) FU.sort(((UU, uU) => UU.games.length - uU.games.length))
+       }
+       add(UU) {
+         if (this.setByScope.has(UU.scope) || (0, tU.h)(UU.scope)) throw new Error(`Achievement set scope ${UU.scope} is taken by another set or reads as a custom game's`);
+         if (this.setByScope.set(UU.scope, UU), UU.games !== aU.x)
+           for (const FU of UU.games) {
+ ... (131 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L45-L47` → after: `L760-L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L760-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/277.js#L760-L782) · [Before (L45-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/277.js#L45-L47)

```diff
-         palette: oU,
-         pixels: nU
-       }
+         currency: UU.reward.currency,
+         amount: null !== (FU = tU.reward) && void 0 !== FU ? FU : UU.reward.byDifficulty[hU(tU)]
+       }
+     }
+ 
+     function cU(UU, uU) {
+       var FU;
+       return null !== (FU = UU.counters[uU].kind) && void 0 !== FU ? FU : "sum"
+     }
+ 
+     function zU(UU) {
+       return Object.keys(UU.achievements).filter((uU => !UU.achievements[uU].retired))
+     }
+ 
+     function JU(UU, uU) {
+       return Object.keys(UU.achievements).filter((FU => {
+ ... (7 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L52` → after: `L787-L793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L787-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/277.js#L787-L793) · [Before (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/277.js#L52)

```diff
-       for (const yU of UU.pixels) oU.push(yU === RU ? null : UU.palette[parseInt(yU, 36)]);
+       for (const FU in UU.counters) {
+         const tU = SU(UU, FU);
+         tU.length >= 2 && uU.push({
+           counter: FU,
+           ids: tU
+         })
+       }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L56-L58` → after: `L797-L799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L797-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/277.js#L797-L799) · [Before (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/277.js#L56-L58)

```diff
-   54057: (UU, oU, yU) => {
-     yU.r(oU), yU.d(oU, {
-       globalAchievementIcons: () => PU
+   39591: (UU, uU, FU) => {
+     FU.d(uU, {
+       b: () => gU
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L60-L360` → after: `L801-L803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L801-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/277.js#L801-L803) · [Before (L60-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/277.js#L60-L360)

```diff
-     var qU = yU(39118);
-     const RU = {
-         light: "#eef1f4",
-         mid: "#b9c2cc",
-         dark: "#7a8594"
-       },
-       DU = {
-         light: "#c4f6ff",
-         mid: "#52d3ea",
-         dark: "#2b7fb5"
-       },
-       VU = {
-         light: "#fff3a6",
-         mid: "#f2c230",
-         dark: "#b47a16"
-       };
- ... (285 more removed lines; see GitHub link above)
+     var tU = FU(39566),
+       aU = FU(39540);
+     const gU = ["create_party", "add_friend", "publish_game", "own_world", "youtube_visit", "discord_visit"].map((UU => (0, tU.f)(aU.ab, UU)))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/278.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/278.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/278.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/278.js#L4)

```diff
-   44350: (UU, oU, yU) => {
+   39548: (UU, uU, FU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/278.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/278.js#L6)

```diff
-       c: () => MU,
+       d: () => dU,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L9-L38` → after: `L9-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L9-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/278.js#L9-L53) · [Before (L9-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/278.js#L9-L38)

```diff
-     var qU = yU(39110),
-       RU = yU(1440),
-       DU = yU(39149),
-       VU = yU(1548);
- 
-     function kU(UU) {
-       return `AchievementDifficulty-${UU}`
-     }
- 
-     function MU(UU) {
-       let {
-         difficulty: oU,
-         labelShown: yU = !0
-       } = UU;
-       const {
-         t: MU
- ... (14 more removed lines; see GitHub link above)
+     var tU = FU(39540);
+     const aU = ".",
+       gU = "#000000",
+       pU = tU.g - 2;
+ 
+     function nU(UU, uU, FU) {
+       const aU = (uU, FU) => uU >= 0 && uU < tU.g && FU >= 0 && FU < tU.g && UU(uU * tU.g + FU);
+       return aU(uU - 1, FU) || aU(uU + 1, FU) || aU(uU, FU - 1) || aU(uU, FU + 1)
+     }
+ 
+     function NU(UU) {
+       if (UU.grid.length !== pU || UU.grid.some((UU => UU.length !== pU))) throw new Error(`Item-style achievement icons are ${pU}\xd7${pU}`);
+       const uU = [gU],
+         FU = new Map;
+       for (const tU in UU.palette) {
+         const aU = UU.palette[tU].toLowerCase();
+ ... (29 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L41-L43` → after: `L56-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/278.js#L56-L58) · [Before (L41-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/278.js#L41-L43)

```diff
-   44363: (UU, oU, yU) => {
-     yU.d(oU, {
-       e: () => kU
+   54473: (UU, uU, FU) => {
+     FU.r(uU), FU.d(uU, {
+       globalAchievementIcons: () => KU
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L45-L511` → after: `L60-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L60-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/278.js#L60-L361) · [Before (L45-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/278.js#L45-L511)

```diff
-     var qU = yU(1350),
-       RU = yU.n(qU),
-       DU = yU(1440),
-       VU = yU(1548);
- 
-     function kU(UU) {
-       let {
-         value: oU,
-         target: yU,
-         compact: qU = !1
-       } = UU;
-       const {
-         t: kU,
-         selectedLanguage: MU
-       } = (0, DU.J)(), ZU = kU("achievements:progress", {
-         value: oU.toLocaleString(MU.code),
- ... (451 more removed lines; see GitHub link above)
+     var tU = FU(39548);
+     const aU = {
+         light: "#eef1f4",
+         mid: "#b9c2cc",
+         dark: "#7a8594"
+       },
+       gU = {
+         light: "#c4f6ff",
+         mid: "#52d3ea",
+         dark: "#2b7fb5"
+       },
+       pU = {
+         light: "#fff3a6",
+         mid: "#f2c230",
+         dark: "#b47a16"
+       };
+ ... (286 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/279.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/279.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef)

#### 1. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L4-L12` → after: `L4-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/279.js#L4-L11) · [Before (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/279.js#L4-L12)

```diff
-   39218: (UU, oU, yU) => {
-     yU.d(oU, {
-       showInterestPopup: () => MU
-     });
-     yU(6021);
-     var qU = yU(68),
-       RU = yU(1687),
-       DU = yU(6023),
-       VU = yU(5617),
+   44756: (UU, uU, FU) => {
+     FU.d(uU, {
+       d: () => NU,
+       g: () => nU
+     });
+     var tU = FU(39540),
+       aU = FU(1424),
+       gU = FU(39573),
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L16-L39` → after: `L169-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L169-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/279.js#L169-L480) · [Before (L16-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/279.js#L16-L39)

```diff
-       const UU = {
-         saved: !1
-       };
-       return RU.NotificationProvider.showCustomPopup({
-         body: oU => (0, kU.jsx)(ZU, {
-           onSave: yU => {
-             UU.saved = !0, (0, VU.o)(yU), oU()
-           },
-           onSkip: oU
-         }),
-         middleScreenPopupClassName: "InterestPopup",
-         disableExitButton: !0,
-         ignoreBackgroundPress: !0,
-         onClose: () => {
-           UU.saved || (0, VU.p)("popup")
-         }
- ... (8 more removed lines; see GitHub link above)
+       const [UU, uU] = (0, tU.useState)((() => aU.achievementClientState.getSnapshot()));
+       return (0, tU.useEffect)((() => (uU(aU.achievementClientState.getSnapshot()), aU.achievementClientState.subscribe((() => {
+         uU(aU.achievementClientState.getSnapshot())
+       })))), []), UU
+     }
+     const AU = new class {
+       constructor(UU) {
+         let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
+         this.fetchRarities = UU, this.now = uU, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
+       }
+       get() {
+         return this.rarities
+       }
+       subscribe(UU) {
+         return this.listeners.add(UU), () => {
+           this.listeners.delete(UU)
+ ... (296 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L41-L48` → after: `L482-L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L482-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/279.js#L482-L545) · [Before (L41-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/279.js#L41-L48)

```diff
-         (0, VU.l)()
-       }), []), (0, kU.jsx)(DU.c, {
-         onSave: oU,
-         onSkip: yU,
-         padDefaultFocus: !0
-       })
-     }
-   }
+         const UU = () => {
+           LU((UU => UU + 1))
+         };
+         return WU.add(UU), () => {
+           WU.delete(UU)
+         }
+       }), []), (0, tU.useEffect)((() => {
+         if (null === NU || FU) return;
+         let UU = !0;
+         return oU((UU => UU.key === NU && UU.userContext === uU && "loaded" === UU.state.status ? UU : {
+           key: NU,
+           userContext: uU,
+           state: {
+             status: "loading"
+           }
+         })), eU(uU, {
+ ... (48 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/280.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/280.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/280.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/280.js#L4)

```diff
-   39243: (UU, oU, yU) => {
+   39635: (UU, uU, FU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L6-L14` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/280.js#L6) · [Before (L6-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/280.js#L6-L14)

```diff
-       c: () => Mo,
-       e: () => Fo,
-       h: () => Po,
-       l: () => no,
-       p: () => po,
-       r: () => ho,
-       u: () => eo,
-       v: () => To,
-       w: () => Co
+       showInterestPopup: () => NU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L16-L193` → after: `L8-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L8-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/280.js#L8-L32) · [Before (L16-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/280.js#L16-L193)

```diff
-     const qU = JSON.parse('{"sounds":{"lavaFlow":{"src":["/sounds/generatedSounds/ambient/lavaFlow.ba535035cf.ogg","/sounds/generatedSounds/ambient/lavaFlow.40571c16d7.m4a"],"ms":34000}}}'),
-       RU = JSON.parse('{"sounds":{"carCrash":{"src":["/sounds/generatedSounds/cars/carCrash.e9cf35a412.ogg","/sounds/generatedSounds/cars/carCrash.378aeb32a4.m4a"],"ms":539.7732426303855},"carDoorClose":{"src":["/sounds/generatedSounds/cars/carDoorClose.792cfcf48d.ogg","/sounds/g … [truncated]
-       DU = JSON.parse('{"sounds":{"crowdAmbience":{"src":["/sounds/generatedSounds/crowd/crowdAmbience.c8437e74dd.ogg","/sounds/generatedSounds/crowd/crowdAmbience.ea6c2e684d.m4a"],"ms":54935.51020408163},"crowdCheer":{"src":["/sounds/generatedSounds/crowd/crowdCheer.d4ed8b2c1c.o … [truncated]
-       VU = JSON.parse('{"sounds":{"cryptWhoosh":{"src":["/sounds/generatedSounds/customGame_horror/cryptWhoosh.844ce087ed.ogg","/sounds/generatedSounds/customGame_horror/cryptWhoosh.c75574f860.m4a"],"ms":1700},"doorKnock":{"src":["/sounds/generatedSounds/customGame_horror/doorKno … [truncated]
-       kU = JSON.parse('{"sounds":{"cloth1":{"src":["/sounds/generatedSounds/dig/cloth1.05a08dc4fb.ogg","/sounds/generatedSounds/dig/cloth1.f8fe54888d.m4a"],"ms":1671.8367346938776},"cloth2":{"src":["/sounds/generatedSounds/dig/cloth2.7829e18f4b.ogg","/sounds/generatedSounds/dig/c … [truncated]
-       MU = JSON.parse('{"sounds":{"extinguisherSpray":{"src":["/sounds/generatedSounds/fire/extinguisherSpray.a0ff717082.ogg","/sounds/generatedSounds/fire/extinguisherSpray.0d3a5c7316.m4a"],"ms":2598.7301587301586},"fireAlarmBell":{"src":["/sounds/generatedSounds/fire/fireAlarmB … [truncated]
-       ZU = JSON.parse('{"sounds":{"caughtFish":{"src":["/sounds/generatedSounds/fishing/caughtFish.6e9d3bcd83.ogg","/sounds/generatedSounds/fishing/caughtFish.720027e64c.m4a"],"ms":1976.7573696145125},"reel":{"src":["/sounds/generatedSounds/fishing/reel.0d8a9b6ef7.ogg","/sounds/g … [truncated]
-       nU = JSON.parse('{"sounds":{"game_start_countdown_01":{"src":["/sounds/generatedSounds/gameStart/game_start_countdown_01.cf3394eef0.ogg","/sounds/generatedSounds/gameStart/game_start_countdown_01.3008ea2146.m4a"],"ms":1000.7709750566893},"game_start_countdown_02":{"src":["/ … [truncated]
-       TU = JSON.parse('{"sounds":{"bullet_shell_bounce_general_07":{"src":["/sounds/generatedSounds/gunMisc/bullet_shell_bounce_general_07.1dee1c5e3e.ogg","/sounds/generatedSounds/gunMisc/bullet_shell_bounce_general_07.36191552b5.m4a"],"ms":823.0612244897959},"bullet_shell_bounce … [truncated]
-       hU = JSON.parse('{"sounds":{"pistol_cock_01":{"src":["/sounds/generatedSounds/gunPistol/pistol_cock_01.6bb1557b84.ogg","/sounds/generatedSounds/gunPistol/pistol_cock_01.213b7dc7b8.m4a"],"ms":510},"pistol_cock_02":{"src":["/sounds/generatedSounds/gunPistol/pistol_cock_02.61a … [truncated]
-       PU = JSON.parse('{"sounds":{"rifle_cock_01":{"src":["/sounds/generatedSounds/gunRifle/rifle_cock_01.7f2d42f56d.ogg","/sounds/generatedSounds/gunRifle/rifle_cock_01.7facd07e84.m4a"],"ms":705.3061224489796},"rifle_cock_02":{"src":["/sounds/generatedSounds/gunRifle/rifle_cock_ … [truncated]
-       pU = JSON.parse('{"sounds":{"semiAuto_cock_01":{"src":["/sounds/generatedSounds/gunSemiAutomatic/semiAuto_cock_01.1bf3b423df.ogg","/sounds/generatedSounds/gunSemiAutomatic/semiAuto_cock_01.c1262696d3.m4a"],"ms":500},"semiAuto_cock_02":{"src":["/sounds/generatedSounds/gunSem … [truncated]
-       mU = JSON.parse('{"sounds":{"shotgun_cock_01":{"src":["/sounds/generatedSounds/gunShotgun/shotgun_cock_01.c54ea385b9.ogg","/sounds/generatedSounds/gunShotgun/shotgun_cock_01.ee18a51143.m4a"],"ms":914.2857142857142},"shotgun_cock_02":{"src":["/sounds/generatedSounds/gunShotg … [truncated]
-       CU = JSON.parse('{"sounds":{"submachine_cock_01":{"src":["/sounds/generatedSounds/gunSubmachineGun/submachine_cock_01.32e98c51f0.ogg","/sounds/generatedSounds/gunSubmachineGun/submachine_cock_01.afcbd0a497.m4a"],"ms":500},"submachine_cock_02":{"src":["/sounds/generatedSound … [truncated]
-       wU = JSON.parse('{"sounds":{"waterDive":{"src":["/sounds/generatedSounds/liquid/waterDive.e96062c1cb.ogg","/sounds/generatedSounds/liquid/waterDive.c1d5b0de6c.m4a"],"ms":1950.4761904761904},"waterEnter1":{"src":["/sounds/generatedSounds/liquid/waterEnter1.a1b530ff00.ogg","/ … [truncated]
-       KU = JSON.parse('{"sounds":{"bearRoar1":{"src":["/sounds/generatedSounds/mobBear/bearRoar1.63c50e53db.ogg","/sounds/generatedSounds/mobBear/bearRoar1.035fff53ae.m4a"],"ms":1011.1791383219954},"bearRoar2":{"src":["/sounds/generatedSounds/mobBear/bearRoar2.78b4410ea2.ogg","/s … [truncated]
- ... (162 more removed lines; see GitHub link above)
+     FU(6152);
+     var tU = FU(55),
+       aU = FU(1667),
+       gU = FU(6157),
+       pU = FU(5783),
+       nU = FU(1548);
+ 
+     function NU() {
+       const UU = {
+         saved: !1
+       };
+       return aU.NotificationProvider.showCustomPopup({
+         body: uU => (0, nU.jsx)(dU, {
+           onSave: FU => {
+             UU.saved = !0, (0, pU.t)(FU), uU()
+           },
+ ... (9 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L197-L218` → after: `L36-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L36-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/280.js#L36-L46) · [Before (L197-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/280.js#L197-L218)

```diff
-       return wo.get(UU)
-     }
-   },
-   39252: (UU, oU, yU) => {
-     yU.d(oU, {
-       b: () => qU,
-       c: () => DU
-     });
-     const qU = "__default",
-       RU = ["end", "stop", "playerror"];
- 
-     function DU(UU, oU) {
-       const yU = () => {
-         if (function(UU) {
-             return "loaded" === UU.state() && !UU.playing() && !UU._playLock
-           }(UU)) {
- ... (6 more removed lines; see GitHub link above)
+       let {
+         onSave: uU,
+         onSkip: FU
+       } = UU;
+       return (0, tU.useEffect)((() => {
+         (0, pU.p)()
+       }), []), (0, nU.jsx)(gU.e, {
+         onSave: uU,
+         onSkip: FU,
+         padDefaultFocus: !0
+       })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/281.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/281.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/281.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/281.js#L4)

```diff
-   39363: (UU, oU, yU) => {
+   39651: (UU, uU, FU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L6` → after: `L6-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L6-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/281.js#L6-L14) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/281.js#L6)

```diff
-       settleGuestBackupConflict: () => PU
+       e: () => Nu,
+       f: () => Cu,
+       i: () => Ku,
+       m: () => Au,
+       n: () => xu,
+       q: () => Wu,
+       r: () => vu,
+       t: () => ou,
+       u: () => eu
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L8-L39` → after: `L16-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L16-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/281.js#L16-L138) · [Before (L8-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/281.js#L8-L39)

```diff
-     var qU = yU(1429),
-       RU = yU(2276),
-       DU = yU(1573),
-       VU = yU(2217),
-       kU = yU(21),
-       MU = yU(2665),
-       ZU = yU(1449),
-       nU = yU(919),
-       TU = yU(1377),
-       hU = yU(2682);
-     async function PU() {
-       try {
-         await VU.b;
-         const oU = await TU.userContextManager.getCurrentUserContext(),
-           yU = nU.e.heldConflict();
-         if (null === yU) return;
- ... (16 more removed lines; see GitHub link above)
+     const tU = JSON.parse('{"sounds":{"lavaFlow":{"src":["/sounds/generatedSounds/ambient/lavaFlow.ba535035cf.ogg","/sounds/generatedSounds/ambient/lavaFlow.40571c16d7.m4a"],"ms":34000}}}'),
+       aU = JSON.parse('{"sounds":{"carCrash":{"src":["/sounds/generatedSounds/cars/carCrash.e9cf35a412.ogg","/sounds/generatedSounds/cars/carCrash.378aeb32a4.m4a"],"ms":539.7732426303855},"carDoorClose":{"src":["/sounds/generatedSounds/cars/carDoorClose.792cfcf48d.ogg","/sounds/g … [truncated]
+       gU = JSON.parse('{"sounds":{"crowdAmbience":{"src":["/sounds/generatedSounds/crowd/crowdAmbience.c8437e74dd.ogg","/sounds/generatedSounds/crowd/crowdAmbience.ea6c2e684d.m4a"],"ms":54935.51020408163},"crowdCheer":{"src":["/sounds/generatedSounds/crowd/crowdCheer.d4ed8b2c1c.o … [truncated]
+       pU = JSON.parse('{"sounds":{"cryptWhoosh":{"src":["/sounds/generatedSounds/customGame_horror/cryptWhoosh.844ce087ed.ogg","/sounds/generatedSounds/customGame_horror/cryptWhoosh.c75574f860.m4a"],"ms":1700},"doorKnock":{"src":["/sounds/generatedSounds/customGame_horror/doorKno … [truncated]
+       nU = JSON.parse('{"sounds":{"cloth1":{"src":["/sounds/generatedSounds/dig/cloth1.05a08dc4fb.ogg","/sounds/generatedSounds/dig/cloth1.f8fe54888d.m4a"],"ms":1671.8367346938776},"cloth2":{"src":["/sounds/generatedSounds/dig/cloth2.7829e18f4b.ogg","/sounds/generatedSounds/dig/c … [truncated]
+       NU = JSON.parse('{"sounds":{"extinguisherSpray":{"src":["/sounds/generatedSounds/fire/extinguisherSpray.a0ff717082.ogg","/sounds/generatedSounds/fire/extinguisherSpray.0d3a5c7316.m4a"],"ms":2598.7301587301586},"fireAlarmBell":{"src":["/sounds/generatedSounds/fire/fireAlarmB … [truncated]
+       dU = JSON.parse('{"sounds":{"caughtFish":{"src":["/sounds/generatedSounds/fishing/caughtFish.6e9d3bcd83.ogg","/sounds/generatedSounds/fishing/caughtFish.720027e64c.m4a"],"ms":1976.7573696145125},"reel":{"src":["/sounds/generatedSounds/fishing/reel.0d8a9b6ef7.ogg","/sounds/g … [truncated]
+       AU = JSON.parse('{"sounds":{"game_start_countdown_01":{"src":["/sounds/generatedSounds/gameStart/game_start_countdown_01.cf3394eef0.ogg","/sounds/generatedSounds/gameStart/game_start_countdown_01.3008ea2146.m4a"],"ms":1000.7709750566893},"game_start_countdown_02":{"src":["/ … [truncated]
+       oU = JSON.parse('{"sounds":{"bullet_shell_bounce_general_07":{"src":["/sounds/generatedSounds/gunMisc/bullet_shell_bounce_general_07.1dee1c5e3e.ogg","/sounds/generatedSounds/gunMisc/bullet_shell_bounce_general_07.36191552b5.m4a"],"ms":823.0612244897959},"bullet_shell_bounce … [truncated]
+       WU = JSON.parse('{"sounds":{"pistol_cock_01":{"src":["/sounds/generatedSounds/gunPistol/pistol_cock_01.6bb1557b84.ogg","/sounds/generatedSounds/gunPistol/pistol_cock_01.213b7dc7b8.m4a"],"ms":510},"pistol_cock_02":{"src":["/sounds/generatedSounds/gunPistol/pistol_cock_02.61a … [truncated]
+       KU = JSON.parse('{"sounds":{"rifle_cock_01":{"src":["/sounds/generatedSounds/gunRifle/rifle_cock_01.7f2d42f56d.ogg","/sounds/generatedSounds/gunRifle/rifle_cock_01.7facd07e84.m4a"],"ms":705.3061224489796},"rifle_cock_02":{"src":["/sounds/generatedSounds/gunRifle/rifle_cock_ … [truncated]
+       xU = JSON.parse('{"sounds":{"semiAuto_cock_01":{"src":["/sounds/generatedSounds/gunSemiAutomatic/semiAuto_cock_01.1bf3b423df.ogg","/sounds/generatedSounds/gunSemiAutomatic/semiAuto_cock_01.c1262696d3.m4a"],"ms":500},"semiAuto_cock_02":{"src":["/sounds/generatedSounds/gunSem … [truncated]
+       LU = JSON.parse('{"sounds":{"shotgun_cock_01":{"src":["/sounds/generatedSounds/gunShotgun/shotgun_cock_01.c54ea385b9.ogg","/sounds/generatedSounds/gunShotgun/shotgun_cock_01.ee18a51143.m4a"],"ms":914.2857142857142},"shotgun_cock_02":{"src":["/sounds/generatedSounds/gunShotg … [truncated]
+       eU = JSON.parse('{"sounds":{"submachine_cock_01":{"src":["/sounds/generatedSounds/gunSubmachineGun/submachine_cock_01.32e98c51f0.ogg","/sounds/generatedSounds/gunSubmachineGun/submachine_cock_01.afcbd0a497.m4a"],"ms":500},"submachine_cock_02":{"src":["/sounds/generatedSound … [truncated]
+       bU = JSON.parse('{"sounds":{"waterDive":{"src":["/sounds/generatedSounds/liquid/waterDive.e96062c1cb.ogg","/sounds/generatedSounds/liquid/waterDive.c1d5b0de6c.m4a"],"ms":1950.4761904761904},"waterEnter1":{"src":["/sounds/generatedSounds/liquid/waterEnter1.a1b530ff00.ogg","/ … [truncated]
+       qU = JSON.parse('{"sounds":{"bearRoar1":{"src":["/sounds/generatedSounds/mobBear/bearRoar1.63c50e53db.ogg","/sounds/generatedSounds/mobBear/bearRoar1.035fff53ae.m4a"],"ms":1011.1791383219954},"bearRoar2":{"src":["/sounds/generatedSounds/mobBear/bearRoar2.78b4410ea2.ogg","/s … [truncated]
+ ... (107 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L41-L56` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/281.js#L140) · [Before (L41-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/281.js#L41-L56)

```diff
-           if (!pU(await TU.userContextManager.getCurrentUserContext(), UU)) return void mU("AZ", UU);
-           const {
-             backup: qU
-           } = UU;
-           mU("yielded", UU);
-           const {
-             gameAccountReleased: RU
-           } = oU, DU = await (0, hU.i)(qU, {
-             leftKeepsGameAccount: !RU,
-             gameAccountReleased: RU
-           });
-           if (DU !== qU.accountId) return void console.error(`The app's guest backup gave the device ${qU.accountId}, but it signed in as ${DU}`);
-           (0, MU.g)(await TU.userContextManager.getCurrentUserContext(), "welcomeBack")
-         }(yU, qU)
-       } catch (UU) {
-         console.error("Failed to settle the app's guest backup's conflict:", UU)
+         })
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L61-L65` → after: `L166-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L166-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/281.js#L166-L171) · [Before (L61-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/281.js#L61-L65)

```diff
-       let {
-         whamm: yU,
-         type: DU
-       } = UU;
-       return yU === oU.pageAccountId && null !== DU && (DU === qU.e.ANONYMOUS || (0, RU.b)(DU)) && !(0, kU.h)(kU.e.get("gameState"))
+       return xu(UU).includes(uU)
+     }
+ 
+     function xu(UU) {
+       if (!(UU in pu)) throw new Error(`Invalid sound group ${UU}`);
+       return Object.keys(pu[UU].sounds)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L69-L79` → after: `L209-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L209-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/281.js#L209-L218) · [Before (L69-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/281.js#L69-L79)

```diff
-       let {
-         unread: yU,
-         pageAccountId: qU,
-         backup: RU
-       } = oU;
-       (0, DU.logClientLineFromEveryPage)("guest_backup_conflict", {
-         outcome: UU,
-         unread: yU ? "1" : "0",
-         page: qU,
-         backup: RU.accountId
-       })
+       const FU = () => {
+         if (function(UU) {
+             return "loaded" === UU.state() && !UU.playing() && !UU._playLock
+           }(UU)) {
+           for (const uU of aU) UU.off(uU, FU);
+           UU.unload(), null === uU || void 0 === uU || uU()
+         }
+       };
+       for (const tU of aU) UU.on(tU, FU);
+       FU()
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/282.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/282.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70)

#### 1. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/282.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/282.js#L4-L6)

```diff
-   44431: (UU, oU, yU) => {
-     yU.r(oU), yU.d(oU, {
-       LobbyManageView: () => Fo
+   39762: (UU, uU, FU) => {
+     FU.d(uU, {
+       settleGuestBackupConflict: () => KU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L8-L399` → after: `L8-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L8-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/282.js#L8-L22) · [Before (L8-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/282.js#L8-L399)

```diff
-     var qU = yU(68),
-       RU = yU(1833),
-       DU = yU(39891),
-       VU = yU(3783),
-       kU = yU(3788),
-       MU = yU(3761),
-       ZU = yU(39500);
- 
-     function nU() {
-       const [UU, oU] = (0, qU.useState)(new Map);
-       return {
-         get: oU => UU.get(oU),
-         hold: (0, qU.useCallback)(((UU, yU, qU) => {
-           oU((oU => new Map(oU).set(UU, yU))), qU.then((() => {
-             oU((oU => {
-               const yU = new Map(oU);
- ... (376 more removed lines; see GitHub link above)
+     var tU = FU(1409),
+       aU = FU(2325),
+       gU = FU(1583),
+       pU = FU(2264),
+       nU = FU(22),
+       NU = FU(2697),
+       dU = FU(1437),
+       AU = FU(884),
+       oU = FU(1345),
+       WU = FU(2718);
+     async function KU() {
+       try {
+         await pU.b;
+         const uU = await oU.userContextManager.getCurrentUserContext(),
+           FU = AU.c.heldConflict();
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L401-L577` → after: `L24-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L24-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/282.js#L24-L34) · [Before (L401-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/282.js#L401-L577)

```diff
-         const yU = null === (UU = hU.current) || void 0 === UU ? void 0 : UU.querySelector(`[data-lobby-manage-row="${CSS.escape(kU.name)}"]`);
-         null === yU || void 0 === yU || yU.scrollIntoView({
-           block: "center"
-         }), null === yU || void 0 === yU || null === (oU = yU.querySelector(".ProfilePreview")) || void 0 === oU || oU.focus({
-           preventScroll: !0
-         }), MU(kU.seq)
-       }), [null === kU || void 0 === kU ? void 0 : kU.seq]);
-       const GU = UU => (oU, yU) => (0, HU.jsx)(tU, {
-         name: oU,
-         place: (0, lU.e)(mU, oU),
-         openedIn: UU,
-         isYou: oU === wU,
-         manage: VU,
-         hiddenNames: TU,
-         zIndex: yU
-       }, oU);
- ... (161 more removed lines; see GitHub link above)
+         if (!xU(uU, FU)) return void LU("ld", FU);
+         let tU;
+         try {
+           tU = await (0, oU.postJsonWithMetricsCookiesAndJsonResponse)(`${dU.clientSideServerUrls.indexUrl}/index/guest-backup/yield`, {
+             token: FU.backup.token,
+             unread: FU.unread
+           }, {
+             retries: 2
+           }, uU.getMetricsCookies())
+         } catch (UU) {
+           return console.error("Couldn't ask whether the page's guest gives way to the app's guest backup's:", UU), void LU("ld", FU)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L579-L938` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/282.js#L36-L37) · [Before (L579-L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/282.js#L579-L938)

```diff
-       }(sU, lU, OU), QU = (UU, oU) => {
-         var yU, qU;
-         const DU = UU.toLowerCase(),
-           VU = eU.get(DU),
-           ZU = RU.here.find((UU => UU.name.toLowerCase() === DU)),
-           PU = RU.refused.find((UU => UU.name.toLowerCase() === DU)),
-           pU = null !== (yU = null === nU || void 0 === nU ? void 0 : nU(UU)) && void 0 !== yU ? yU : null;
-         let mU = null;
-         pU ? mU = (0, HU.jsx)(bU, {
-           status: pU
-         }) : PU ? mU = YU(TU, hU.code, "lobbyManage:triedToJoinAgo", PU.at, Date.now()) : VU && ZU ? mU = TU("lobbyManage:friendHere") : VU ? mU = "online" === VU.place ? TU("lobbyManage:friendOnline") : TU("lobbyManage:friend") : ZU && (mU = TU("lobbyManage:hereStatus"));
-         let CU = null !== (qU = null === VU || void 0 === VU ? void 0 : VU.friend) && void 0 !== qU ? qU : (0, aU.f)(UU, null);
-         return !VU && null !== ZU && void 0 !== ZU && ZU.id && (CU = (0, rU.e)(ZU.id, ZU.name).playerSocialPreview), (0, HU.jsx)(XU.c, {
-           playerSocialPreview: CU,
-           isFriend: void 0 !== VU,
-           hideFriendBadge: !0,
- ... (344 more removed lines; see GitHub link above)
+         await async function(UU, uU) {
+           if ("reason" in uU) {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L940-L1229` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/282.js#L39) · [Before (L940-L1229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/282.js#L940-L1229)

```diff
-             return null !== (oU = kU.get(UU.toLowerCase())) && void 0 !== oU ? oU : (0, dU.o)(MU, UU)
-           },
-           YF: (UU, oU) => {
-             (0, RU.reportAnalyticsClick)(oU ? {
-               id: "lobby_manage.whitelist_add",
-               value: "NT"
-             } : {
-               id: "lobby_manage.whitelist_remove"
-             });
-             const qU = UU.toLowerCase();
-             kU.hold(qU, oU, yU.send(oU ? {
-               type: "whitelistAdd",
-               names: [UU]
-             } : {
-               type: "whitelistRemove",
-               name: UU
- ... (274 more removed lines; see GitHub link above)
+             return "hasProgress" === uU.reason && (null === (FU = AU.c.heldConflict()) || void 0 === FU ? void 0 : FU.pageAccountId) !== UU.pageAccountId ? void LU("ld", UU) : (await AU.c.settle(), void LU("hasProgress" === uU.reason ? "oo" : uU.reason, UU))
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1231-L1250` → after: `L41-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L41-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/282.js#L41-L43) · [Before (L1231-L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/282.js#L1231-L1250)

```diff
-         }, `rule:${UU.key}`, void 0 === qU ? DU("lobbyManage:setJustNow") : void 0)
-       }), [oU, DU]), lU = UU => {
-         const yU = `rule:${UU.key}`;
-         return (0, HU.jsx)(ko, {
-           rule: UU,
-           value: ZU(UU),
-           status: oU.statusOf(yU),
-           pending: oU.isPending(yU),
-           hiddenNames: VU,
-           Hx: KU,
-           onAction: eU
-         }, UU.key)
-       };
-       return (0, HU.jsx)("div", {
-         className: "LobbyManagePage LobbyManageRules",
-         children: TU.map((UU => {
- ... (4 more removed lines; see GitHub link above)
+           if (!xU(await oU.userContextManager.getCurrentUserContext(), UU)) return void LU("ld", UU);
+           const {
+             backup: tU
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1252-L1742` → after: `L45-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L45-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/282.js#L45-L56) · [Before (L1252-L1742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/282.js#L1252-L1742)

```diff
-           const VU = RU.filter((UU => {
-             let {
-               rule: oU
-             } = UU;
-             return mU(oU)
-           }));
-           return 0 === VU.length ? null : (0, HU.jsxs)(qU.Fragment, {
-             children: [(0, HU.jsx)(CU.e, {
-               label: DU(yU)
-             }), VU.map((UU => {
-               let {
-                 rule: oU,
-                 children: yU
-               } = UU;
-               return 0 === yU.length ? lU(oU) : (0, HU.jsxs)("div", {
-                 className: "SettingBoxGroup",
- ... (475 more removed lines; see GitHub link above)
+           LU("yielded", UU);
+           const {
+             gameAccountReleased: aU
+           } = uU, gU = await (0, WU.f)(tU, {
+             leftKeepsGameAccount: !aU,
+             gameAccountReleased: aU
+           });
+           if (gU !== tU.accountId) return void console.error(`The app's guest backup gave the device ${tU.accountId}, but it signed in as ${gU}`);
+           (0, NU.i)(await oU.userContextManager.getCurrentUserContext(), "welcomeBack")
+         }(FU, tU)
+       } catch (UU) {
+         console.error("Failed to settle the app's guest backup's conflict:", UU)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1963-L1964` → after: `L62-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/282.js#L62-L63) · [Before (L1963-L1964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/282.js#L1963-L1964)

```diff
-         worldCode: oU,
-         message: yU
+         whamm: FU,
+         type: gU
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1966-L2019` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/282.js#L65) · [Before (L1966-L2019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/282.js#L1966-L2019)

```diff
-       const {
-         t: pU
-       } = (0, RU.J)(), {
-         isTouchScreen: mU
-       } = (0, kU.q)(["isTouchScreen"]), CU = VU.featureFlags.canUseInviteLinks, wU = (0, nU.i)(CU && null === yU), [KU, FU] = (0, ZU.j)(), eU = (0, qU.useRef)(null);
-       if (null !== yU) return (0, PU.jsxs)("div", {
-         className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
-         children: [(0, PU.jsx)(hU.c, {
-           name: "lock"
-         }), (0, PU.jsx)("span", {
-           children: yU
-         })]
-       });
-       const lU = CU ? wU : oU,
-         sU = mU && CU && (0, ZU.e)();
-       return (0, PU.jsxs)("div", {
- ... (38 more removed lines; see GitHub link above)
+       return FU === uU.pageAccountId && null !== gU && (gU === tU.d.ANONYMOUS || (0, aU.e)(gU)) && !(0, nU.e)(nU.d.get("gameState"))
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L2099-L2104` → after: `L70-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L70-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/282.js#L70-L72) · [Before (L2099-L2104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/282.js#L2099-L2104)

```diff
-         row: oU,
-         NT: yU,
-         canInvite: qU,
-         invited: DU,
-         onInvite: VU,
-         zIndex: kU
+         unread: FU,
+         pageAccountId: tU,
+         backup: aU
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L2106-L2122` → after: `L74-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L74-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/282.js#L74-L78) · [Before (L2106-L2122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/282.js#L2106-L2122)

```diff
-       const {
-         t: ZU
-       } = (0, RU.J)(), TU = "online" === oU.place ? MU.e : MU.g;
-       return (0, nU.jsx)(hU, {
-         player: oU.friend,
-         isFriend: !0,
-         status: "here" === oU.place ? ZU("worldSocial:inThisWorld") : void 0,
-         showLocation: !0,
-         NT: yU,
-         zIndex: kU,
-         actions: qU && (0, nU.jsx)(TU, {
-           className: "WorldSocialInvite SmallTextLight",
-           disabled: DU,
-           onClick: VU,
-           ariaLabel: `${ZU("worldSocial:invite")} ${oU.friend.name}`,
-           children: ZU(DU ? "worldSocial:invited" : "worldSocial:invite")
- ... (1 more removed lines; see GitHub link above)
+       (0, gU.logClientLineFromEveryPage)("guest_backup_conflict", {
+         outcome: UU,
+         unread: FU ? "1" : "0",
+         page: tU,
+         backup: aU.accountId
```
