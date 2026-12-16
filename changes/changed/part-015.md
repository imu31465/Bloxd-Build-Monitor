# Changed — Bundle Modifications Report (Part 015 / 080)

- **Updated at**: `2026-12-17T01:00 JST`
- **Part**: `15 / 80` (**339** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 014](part-014.md) · [Part 016 →](part-016.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/313.js` (f5x29.8b65fa83 → kqlyxh.90a31328 · continued)

- **File**: `bundles/bloxd.io/chunks/js/313.js` (65 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333)

#### 6. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L19-L25` → after: `L135-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L135-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/313.js#L135-L160) · [Before (L19-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/313.js#L19-L25)

```diff
-     var kD = FD(22),
-       sD = FD(43848),
-       UD = FD(41551),
-       xD = FD(43852),
-       dD = FD(43835),
-       uD = FD(43855),
-       pD = FD(43873);
+     var pI = iI(41994),
+       rI = iI(41991),
+       mI = iI(44431),
+       EI = iI(44437);
+     const gI = 396,
+       wI = 1,
+       MI = 2,
+       uI = 3,
+       xI = {
+         Glb: 1,
+         LifeformAtlas: 2,
+         ArmourAtlas: 3,
+         Cape: 4,
+         GroupAtlas: 5,
+         Particle: 6,
+         AttachmentImage: 7,
+ ... (10 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L28-L30` → after: `L163-L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L163-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/313.js#L163-L337) · [Before (L28-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/313.js#L28-L30)

```diff
-       var JD, FD;
-       const kD = (0, UD.h)();
-       return kD ? null === (JD = (0, sD.b)(kD.api, DD[0], DD[1], DD[2])) || void 0 === JD || null === (FD = JD.persisted) || void 0 === FD ? void 0 : FD.shared : void 0
+       const JI = (0, pI.l)();
+       JI.catch((() => {}));
+       let rI = null;
+       return {
+         glbUrl: II,
+         lifeformAtlasUrl: async II => (await JI).lifeformAtlasUrl(II),
+         armourAtlasUrl: async () => (await iI.e(10).then((() => iI(39517)))).armourAtlasUrl,
+         capeUrl: async II => (await JI).capeUrl(II),
+         attachmentImageUrl: async II => (await JI).attachmentImageUrl(II),
+         blockImageUrl: async II => (await JI).blockImageUrl(II),
+         groupAtlasUrl: async II => (await JI).groupAtlasUrl(II),
+         particleTextureUrl: async II => (await JI).particleTextureUrl(II),
+         particleItemUrl: async II => (rI ??= iI.e(54).then((() => iI(57243))).catch((II => {
+           throw rI = null, II
+         })), (await rI).particleItemUrl(II))
+       }
+ ... (159 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L34` → after: `L341-L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L341-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/313.js#L341-L346) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/313.js#L34)

```diff
-       return `${DD[0]},${DD[1]},${DD[2]}`
+       let {
+         kind: JI,
+         index: iI,
+         word: pI
+       } = II;
+       return `${JI}:${iI}:${pI}`
```

#### 9. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L40` → after: `L349-L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L349-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/313.js#L349-L352) · [Before (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/313.js#L40)

```diff
-     function hD() {
+     function qI(II, JI) {
+       if (null === II) throw new EI.c("fetch", `no URL for image ${HI(JI)}`, {
+         cause: null
+       });
```

#### 10. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L44-L62` → after: `L356-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L356-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/313.js#L356-L360) · [Before (L44-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/313.js#L44-L62)

```diff
-     function rD(DD) {
-       const JD = null !== eD && eD.key === jD(DD.pos) ? eD.type : null;
-       if (null === JD) return DD;
-       let FD = null;
-       if ("Iron" === JD) {
-         const {
-           cachedPasskey: JD,
-           ...kD
-         } = GD(DD.pos);
-         FD = {
-           mu: null !== JD && void 0 !== JD ? JD : [0, 0, 0, 0],
-           ...kD
-         }
-       }
-       return {
-         ...DD,
- ... (3 more removed lines; see GitHub link above)
+     function hI(II, JI, iI) {
+       var pI, rI, mI;
+       const EI = new Uint8Array(16),
+         gI = new DataView(EI.buffer);
+       return gI.setUint8(0, II.kind), gI.setUint8(1, II.index), gI.setUint8(2, JI), gI.setUint32(4, II.word, !0), gI.setUint32(8, null !== (pI = null === iI || void 0 === iI ? void 0 : iI.id) && void 0 !== pI ? pI : 0, !0), gI.setUint16(12, Math.min(null !== (rI = null === iI ||  … [truncated]
```

#### 11. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L66-L168` → after: `L367-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L367-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/313.js#L367-L374) · [Before (L66-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/313.js#L66-L168)

```diff
-       const JD = zD(DD),
-         FD = null === JD || void 0 === JD ? void 0 : JD.ownerDbId,
-         kD = function(DD) {
-           var JD;
-           let FD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : zD(DD);
-           const kD = jD(DD),
-             sD = tD.get(kD);
-           return sD ? sD.lastOpened < (null !== (JD = null === FD || void 0 === FD ? void 0 : FD.passkeyLastUpdated) && void 0 !== JD ? JD : 0) ? (tD.delete(kD), null) : [...sD.mu] : null
-         }(DD, JD);
-       return void 0 === FD ? {
-         cachedPasskey: kD
-       } : {
-         ownerDbId: FD,
-         cachedPasskey: kD
-       }
-     }(0, pD.l)(xD.e, (DD => {
- ... (87 more removed lines; see GitHub link above)
+       var JI;
+       const iI = new DataView(II.buffer, II.byteOffset, II.byteLength);
+       if (II.byteLength < 20 || iI.getUint32(0, !0) !== ZI || iI.getUint32(16, !0) !== KI) return [];
+       let pI, rI = 20 + iI.getUint32(12, !0);
+       try {
+         pI = JSON.parse((new TextDecoder).decode(II.subarray(20, rI)))
+       } catch {
+         return []
```

#### 12. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L171` → after: `L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/313.js#L390) · [Before (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/313.js#L171)

```diff
-   43880: (DD, JD, FD) => {
+   44471: (II, JI, iI) => {
```

#### 13. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L174-L175` → after: `L393-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L393-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/313.js#L393-L395) · [Before (L174-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/313.js#L174-L175)

```diff
-       g: () => xD,
-       k: () => zD
+       e: () => mI,
+       f: () => xI,
+       g: () => EI
```

#### 14. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L177-L197` → after: `L397-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L397-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/313.js#L397-L423) · [Before (L177-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/313.js#L177-L197)

```diff
-     var kD = FD(43822),
-       sD = FD(7532),
-       UD = FD(41551);
- 
-     function xD() {
-       var DD;
-       const JD = null === (DD = (0, UD.h)()) || void 0 === DD ? void 0 : DD.api.localId;
-       return void 0 === JD || JD === kD.pd ? null : String(JD)
-     }
-     const dD = new Set;
-     let uD = null;
- 
-     function pD() {
-       const DD = (0, UD.h)();
-       if (null === DD) return;
-       let JD = null;
- ... (5 more removed lines; see GitHub link above)
+     var pI = iI(44429),
+       rI = iI(41994);
+     const mI = new class {
+       constructor() {
+         this.page = null, this.session = void 0, this.follower = null, this.isWanted = !1, this.listeners = new Set, this.pageListeners = new Set, this.wantedListeners = new Set
+       }
+       get current() {
+         return void 0 === this.session ? this.page : this.session
+       }
+       setPageFiles(II) {
+         this.change((() => {
+           this.page = II
+         }))
+       }
+       setSessionFiles(II) {
+         const JI = void 0 !== this.session && void 0 === II;
+ ... (11 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L200-L213` → after: `L426-L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L426-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/313.js#L426-L436) · [Before (L200-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/313.js#L200-L213)

```diff
-       if (null !== JD) throw JD.error
-     }
- 
-     function zD(DD) {
-       let JD = null,
-         FD = null,
-         kD = !1;
-       const xD = {
-         follow(sD) {
-           if (kD || sD === JD) return;
-           const UD = FD;
-           if (JD = sD, FD = null, null === UD || void 0 === UD || UD(), kD) return;
-           const xD = DD(sD);
-           kD ? xD() : FD = xD
+       setFollower(II) {
+         this.follower = II, this.startFollower()
+       }
+       wanted() {
+         this.isWanted = !0;
+         for (const II of [...this.wantedListeners]) II();
+         this.startFollower()
+       }
+       onWanted(II) {
+         return this.wantedListeners.add(II), () => {
+           this.wantedListeners.delete(II)
```

#### 16. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L215-L221` → after: `L438-L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L438-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/313.js#L438-L462) · [Before (L215-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/313.js#L215-L221)

```diff
-       };
-       dD.add(xD), uD ??= (0, sD.t)(pD);
-       const zD = () => {
-           var DD;
-           (kD = !0, dD.delete(xD), 0 === dD.size) && (null === (DD = uD) || void 0 === DD || DD(), uD = null);
-           const sD = FD;
-           JD = null, FD = null, null === sD || void 0 === sD || sD()
+       }
+       onChange(II) {
+         return this.listeners.add(II), () => {
+           this.listeners.delete(II)
+         }
+       }
+       startFollower() {
+         const II = this.follower;
+         this.isWanted && null !== II && (this.follower = null, II((() => {
+           this.follower = II
+         })))
+       }
+       change(II) {
+         const JI = this.current;
+         if (II(), this.current !== JI)
+           for (const iI of this.listeners) iI()
+ ... (9 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L223-L227` → after: `L464-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L464-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/313.js#L464-L473) · [Before (L223-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/313.js#L223-L227)

```diff
-         jD = (0, UD.h)();
-       if (null !== jD) try {
-         xD.follow(jD)
-       } catch (tD) {
-         throw zD(), tD
+         lifeformAtlasUrl: iI => wI(JI(), (II => II.LIFEFORM_ATLAS_PATHS[iI]), (() => II.lifeformAtlasUrl(iI))),
+         groupAtlasUrl: iI => wI(JI(), (II => II.GROUP_ATLAS_PATHS[iI]), (() => II.groupAtlasUrl(iI))),
+         particleItemUrl: pI => MI(JI(), (async () => {
+           const II = await iI.e(54).then((() => iI(57243))).catch((() => null));
+           return (null === II || void 0 === II ? void 0 : II.particleItemSprite(pI)) || null
+         }), (() => II.particleItemUrl(pI))),
+         blockImageUrl: iI => MI(JI(), (async () => {
+           var II, JI;
+           return null !== (II = null === (JI = await gI()) || void 0 === JI ? void 0 : JI.blockImageName(iI)) && void 0 !== II ? II : null
+         }), (() => II.blockImageUrl(iI)))
```

#### 18. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L229` → after: `L475-L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L475-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/313.js#L475-L478) · [Before (L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/313.js#L229)

```diff
-       return zD
+     }
+ 
+     function gI() {
+       return (0, rI.l)().catch((() => null))
```

#### 19. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L233-L245` → after: `L482-L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L482-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/313.js#L482-L494) · [Before (L233-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/313.js#L233-L245)

```diff
-       return {
-         current: () => {
-           const FD = (0, UD.h)();
-           return null === FD ? JD : DD(FD)()
-         },
-         watch: JD => zD((kD => {
-           const sD = DD(kD);
-           let UD = sD();
-           return JD(UD), FD((() => {
-             const DD = sD();
-             DD !== UD && (UD = DD, JD(DD))
-           }))
-         }))
+       return MI(II, (async () => {
+         var II;
+         const iI = await gI(),
+           pI = null === iI ? null : JI(iI),
+           rI = null !== (II = null === pI || void 0 === pI ? void 0 : pI.slice(pI.lastIndexOf("/") + 1)) && void 0 !== II ? II : null;
+         return "Player_Atlas" === rI ? null : rI
+       }), iI)
+     }
+     async function MI(II, JI, iI) {
+       if (null !== II) {
+         const iI = await JI(),
+           pI = null === iI ? null : II.textureUrl(iI);
+         if (null !== pI) return pI
```

#### 20. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L249` → after: `L514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/313.js#L514) · [Before (L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/313.js#L249)

```diff
-   43875: (DD, JD, FD) => {
+   44370: (II, JI, iI) => {
```

#### 21. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L251` → after: `L516-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L516-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/313.js#L516-L519) · [Before (L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/313.js#L251)

```diff
-       d: () => pD
+       d: () => pI,
+       h: () => gI,
+       l: () => rI,
+       p: () => mI
```

#### 22. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L253-L255` → after: `L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/313.js#L521) · [Before (L253-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/313.js#L253-L255)

```diff
-     var kD = FD(41551),
-       sD = FD(43880),
-       UD = FD(43887);
+     const pI = 1e3;
```

#### 23. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L258-L259` → after: `L524-L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L524-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/313.js#L524-L530) · [Before (L258-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/313.js#L258-L259)

```diff
-       var DD, JD;
-       return null !== (DD = null === (JD = (0, kD.h)()) || void 0 === JD ? void 0 : JD.itemBridgeSources) && void 0 !== DD ? DD : UD.e
+       wI((() => {
+         window.location.reload()
+       }))
+     }
+ 
+     function mI() {
+       return new Promise((() => {}))
```

#### 24. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L263-L269` → after: `L534-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L534-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/313.js#L534-L536) · [Before (L263-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/313.js#L263-L269)

```diff
-       return {
-         current: () => xD().states[DD].current(),
-         watch: JD => (0, sD.k)((FD => {
-           const kD = FD.itemBridgeSources.states[DD];
-           return JD(kD.current()), kD.watch(JD)
-         }))
-       }
+       wI((() => {
+         window.location.replace(II(window.location.href))
+       }))
```

#### 25. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L273-L275` → after: `L540-L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L540-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/313.js#L540-L547) · [Before (L273-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/313.js#L273-L275)

```diff
-       return {
-         watch: JD => (0, sD.k)((FD => FD.itemBridgeSources.events[DD].watch(JD)))
-       }
+       Promise.resolve().then((() => iI(121))).then((JI => {
+         let {
+           currentUrl: iI
+         } = JI;
+         EI((() => iI.mergeSearchParamsInto(II)))
+       }), (() => {
+         EI((() => II))
+       }))
```

#### 26. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L277-L308` → after: `L549-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L549-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/313.js#L549-L563) · [Before (L277-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/313.js#L277-L308)

```diff
-     const pD = {
-       states: {
-         inventory: dD("inventory"),
-         hotbar: dD("hotbar"),
-         crafting: dD("crafting"),
-         heldItemAim: dD("heldItemAim")
-       },
-       events: {
-         hotbarSlotRequested: uD("hotbarSlotRequested"),
-         hotbarScrolled: uD("hotbarScrolled"),
-         numberKeyPressed: uD("numberKeyPressed"),
-         inventoryDropRequested: uD("inventoryDropRequested"),
-         chestToggled: uD("chestToggled"),
-         chestRefreshed: uD("chestRefreshed"),
-         inventorySynced: uD("inventorySynced"),
-         enchantingTableOpened: uD("enchantingTableOpened")
- ... (16 more removed lines; see GitHub link above)
+ 
+     function wI(II) {
+       null !== window.onbeforeunload ? Promise.resolve().then((() => iI(2421))).then((JI => {
+         let {
+           prepareForUnloadWithoutConfirmation: iI
+         } = JI;
+         try {
+           iI()
+         } catch (pI) {
+           console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", pI), window.onbeforeunload = null
+         }
+         II()
+       }), (() => {
+         window.onbeforeunload = null, II()
+       })) : II()
```

#### 27. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L311` → after: `L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/313.js#L566) · [Before (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/313.js#L311)

```diff
-   43887: (DD, JD, FD) => {
+   41604: (II, JI, iI) => {
```

#### 28. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L313` → after: `L568-L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L568-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/313.js#L568-L578) · [Before (L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/313.js#L313)

```diff
-       e: () => uD
+       A: () => KI,
+       B: () => XI,
+       C: () => qI,
+       e: () => yI,
+       h: () => PI,
+       j: () => hI,
+       n: () => LI,
+       r: () => HI,
+       t: () => DI,
+       u: () => cI,
+       w: () => ZI
```

#### 29. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L315-L316` → after: `L580-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L580-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/313.js#L580-L590) · [Before (L315-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/313.js#L315-L316)

```diff
-     var kD = FD(43890),
-       sD = FD(42215);
+     var pI = iI(7244);
+     const rI = 30,
+       mI = 4;
+     let EI = 0,
+       gI = [],
+       wI = !1,
+       MI = !1,
+       uI = null,
+       xI = !1,
+       kI = Number.NEGATIVE_INFINITY,
+       eI = [];
```

#### 30. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L318-L321` → after: `L592-L596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L592-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/313.js#L592-L596) · [Before (L318-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/313.js#L318-L321)

```diff
-     function UD(DD) {
-       return {
-         current: () => DD,
-         watch: () => () => {}
+     function PI() {
+       0 === EI && (wI = !1, MI = !1, uI = null, xI = !1), EI++;
+       let II = !1;
+       return () => {
+         II || (II = !0, EI--)
```

#### 31. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L325-L557` → after: `L600-L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L600-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/313.js#L600-L608) · [Before (L325-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/313.js#L325-L557)

```diff
-     function xD() {}
-     const dD = Object.freeze([0, 0, 0]),
-       uD = {
-         states: {
-           health: UD({
-             health: null,
-             maxHealth: null,
-             shield: null,
-             maxShield: null
-           }),
-           inventory: UD({
-             player: [],
-             chestOrCreative: [],
-             chest: null,
-             creative: !1,
-             selectedSlot: 0,
- ... (217 more removed lines; see GitHub link above)
+     function DI() {
+       let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : rI;
+       EI + gI.length === 0 && (wI = !1);
+       const JI = {
+         fps: II
+       };
+       return gI.push(JI), () => {
+         const II = gI.indexOf(JI);
+         II >= 0 && gI.splice(II, 1)
```

#### 32. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L559-L581` → after: `L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/313.js#L610) · [Before (L559-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/313.js#L559-L581)

```diff
-   },
-   43830: (DD, JD, FD) => {
-     FD.d(JD, {
-       c: () => cD,
-       g: () => ID,
-       k: () => CD,
-       m: () => qD,
-       o: () => fD
-     });
-     var kD = FD(43895),
-       sD = FD(409),
-       UD = FD(2742),
-       xD = FD(2759),
-       dD = FD(6027),
-       uD = FD(42221),
-       pD = FD(1725),
- ... (7 more removed lines; see GitHub link above)
+     }
```

#### 33. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L584-L593` → after: `L613-L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L613-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/313.js#L613-L617) · [Before (L584-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/313.js#L584-L593)

```diff
-       const JD = new Map,
-         FD = FD => {
-           if ("string" !== typeof FD) return;
-           let kD = JD.get(FD);
-           return void 0 === kD && (kD = DD(FD), void 0 !== kD && JD.set(FD, kD)), kD
-         };
-       return new Proxy({}, {
-         get: (DD, JD) => FD(JD),
-         has: (DD, JD) => void 0 !== FD(JD)
-       })
+       II && !MI && (MI = !0, uI = performance.now())
+     }
+ 
+     function XI() {
+       return uI
```

#### 34. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L597-L598` → after: `L621-L625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L621-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/313.js#L621-L625) · [Before (L597-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/313.js#L597-L598)

```diff
-       const JD = (0, dD.e)(DD);
-       return void 0 !== JD && (0, dD.g)(JD) === DD
+       xI = II
+     }
+ 
+     function qI() {
+       return xI
```

#### 35. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L618-L619` → after: `L630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/313.js#L630) · [Before (L618-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/313.js#L618-L619)

```diff
-     }));
-     const SD = (0, xD.f)("DisplayName", "Description");
+     }
```

#### 36. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L622` → after: `L633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/313.js#L633) · [Before (L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/313.js#L622)

```diff
-       return Boolean(UD.e.get("useInventory") && UD.e.get("useFullInventory"))
+       return EI > 0
```

#### 37. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L754-L761` → after: `L636-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L636-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/313.js#L636-L637) · [Before (L754-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/313.js#L754-L761)

```diff
-     function dD(DD, JD) {
-       const FD = DD.queries.entityName(JD);
-       if (FD === sD.$c) return;
-       const xD = DD.memoryData(DD.scratch(), 4 + FD, 4, "entity_name's answer");
-       if (!xD) return;
-       const dD = xD.getUint32(0, !0),
-         uD = UD.decode(new Uint8Array(xD.buffer, xD.byteOffset + 4, FD));
-       return (0, kD.d)(uD, !1, dD === sD.ae ? null : dD)
+     function KI(II) {
+       return (0, pI.d)(II), !(EI + gI.length > 0 && (wI || II - kI < 1e3 / Math.min(EI > 0 ? rI : 1 / 0, ...gI.map((II => II.fps))) - mI)) && (kI = II, !0)
```

#### 38. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L764-L768` → after: `L640-L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L640-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/313.js#L640-L643) · [Before (L764-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/313.js#L764-L768)

```diff
-     function uD(DD, JD, FD) {
-       const kD = xD.encode(FD);
-       if (kD.length > sD.Lb) return !1;
-       const UD = DD.memoryView(Uint8Array, DD.scratch(), kD.length, "has_effect's name");
-       return !!UD && (UD.set(kD), 1 === DD.queries.hasEffect(JD, kD.length))
+     function yI(II) {
+       return eI.push(II), () => {
+         eI = eI.filter((JI => JI !== II))
+       }
```

#### 39. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L771-L775` → after: `L646-L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L646-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/313.js#L646-L654) · [Before (L771-L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/313.js#L771-L775)

```diff
-     function pD(DD, JD, FD, kD) {
-       const xD = DD.queries.blockData(JD, FD, kD);
-       if (xD === sD.$c) return;
-       const dD = DD.memoryView(Uint8Array, DD.scratch(), xD, "block_data's answer");
-       return dD ? JSON.parse(UD.decode(dD)) : void 0
+     function cI() {
+       if (0 === eI.length) return;
+       const II = eI;
+       eI = [];
+       for (const iI of II) try {
+         iI()
+       } catch (JI) {
+         console.warn("[bloxd-previews] an after-draw callback threw", JI)
+       }
```

#### 40. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L778` → after: `L657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/313.js#L657) · [Before (L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/313.js#L778)

```diff
-   41507: (DD, JD, FD) => {
+   44381: (II, JI, iI) => {
```

#### 41. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L780-L781` → after: `L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/313.js#L659) · [Before (L780-L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/313.js#L780-L781)

```diff
-       e: () => kD,
-       f: () => zD,
+       d: () => KI,
```

#### 42. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L784-L785` → after: `L662-L664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L662-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/313.js#L662-L664) · [Before (L784-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/313.js#L784-L785)

```diff
-       n: () => dD,
-       r: () => pD
+       m: () => ZI,
+       q: () => hI,
+       s: () => yI
```

#### 43. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L787-L790` → after: `L666-L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L666-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/313.js#L666-L686) · [Before (L787-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/313.js#L787-L790)

```diff
-     class kD extends Error {
-       constructor() {
-         super(...arguments), this.name = "CoreCorruption"
-       }
+     var pI = iI(933),
+       rI = iI(12),
+       mI = iI(19),
+       EI = iI(5931),
+       gI = iI(1689),
+       wI = iI(38882),
+       MI = iI(1005),
+       uI = iI(114),
+       xI = iI(926);
+ 
+     function kI() {
+       var II;
+       const JI = (0, EI.C)(),
+         iI = function(II, JI) {
+           return {
+             sampleCount: II.antiAliasing ? 4 : 1,
+ ... (5 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L793-L794` → after: `L693-L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L693-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/313.js#L693-L702) · [Before (L793-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/313.js#L793-L794)

```diff
-     function sD(DD) {
-       return DD instanceof RangeError && /call stack/i.test(DD.message) || DD instanceof Error && "InternalError" === DD.name && /recursion/i.test(DD.message)
+     function XI() {
+       for (const II of DI) II()
+     }
+ 
+     function HI() {
+       if (null === eI) {
+         const II = document.createElement("div");
+         II.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", II.setAttribute("aria-hidden", "true"), document.body.append(II), PI = II, eI = new EI.e(II, XI)
+       }
+       return eI
```

#### 45. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L799-L800` → after: `L706-L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L706-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/313.js#L706-L708) · [Before (L799-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/313.js#L799-L800)

```diff
-       var JD;
-       return DD instanceof WebAssembly.RuntimeError || DD instanceof kD || sD(DD) && UD.test(null !== (JD = DD.stack) && void 0 !== JD ? JD : "")
+       const JI = (0, EI.m)(),
+         [iI, pI] = HI().size(JI);
+       return (0, EI.i)(iI, pI, JI, II.n)
```

#### 46. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L803-L805` → after: `L711-L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L711-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/313.js#L711-L717) · [Before (L803-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/313.js#L803-L805)

```diff
-     function dD(DD, JD) {
-       if (xD(DD)) throw DD;
-       console.error(JD, DD)
+     function hI(II) {
+       var JI, iI, pI, rI;
+       const mI = (0, EI.m)(),
+         [wI, MI] = HI().size(mI);
+       if (wI <= 0 || MI <= 0) return null;
+       const uI = (0, EI.i)(wI, MI, mI, kI().n);
+       return (0, EI.g)(II, uI), II.style.left = `${null!==(JI=null===(iI=LI)||void 0===iI?void 0:iI.rect.left)&&void 0!==JI?JI:0}px`, II.style.top = `${null!==(pI=null===(rI=LI)||void 0===rI?void 0:rI.rect.top)&&void 0!==pI?pI:0}px`, (0, gI.ib)(II.style, LI), uI
```

#### 47. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L808-L809` → after: `L720-L721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L720-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/313.js#L720-L721) · [Before (L808-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/313.js#L808-L809)

```diff
-     function uD(DD, JD, FD, sD, UD) {
-       if (JD % sD !== 0 || JD + FD > DD.byteLength) throw new kD(`${UD}: ${FD} bytes at ${JD}, ${sD}-aligned, outside ${DD.byteLength} bytes of memory`)
+     function ZI(II) {
+       LI = II, HI(), (0, gI.db)(PI.style, II, ""), XI()
```

#### 48. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L812-L813` → after: `L724-L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L724-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/313.js#L724-L725) · [Before (L812-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/313.js#L812-L813)

```diff
-     function pD(DD, JD, FD, kD, sD) {
-       return 0 === FD ? null : (uD(JD, FD, kD * DD.BYTES_PER_ELEMENT, DD.BYTES_PER_ELEMENT, sD), new DD(JD, FD, kD))
+     function KI(II, JI) {
+       II.style.imageRendering = (0, EI.F)(JI.pixelated)
```

#### 49. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L816-L817` → after: `L728-L736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L728-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/313.js#L728-L736) · [Before (L816-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/313.js#L816-L817)

```diff
-     function zD(DD, JD, FD, kD, sD) {
-       return 0 === JD ? null : (uD(DD, JD, FD, kD, sD), new DataView(DD, JD, FD))
+     function yI(II, JI) {
+       const iI = (0, mI.r)("appManagerUpdated|clientEscMenuOptions", (() => {
+           KI(II, kI()), JI()
+         })),
+         pI = (0, wI.D)(JI),
+         rI = (0, MI.u)(JI);
+       return HI(), DI.add(JI), () => {
+         iI(), pI(), rI(), DI.delete(JI)
+       }
```

#### 50. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L820` → after: `L739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/313.js#L739) · [Before (L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/313.js#L820)

```diff
-   41551: (DD, JD, FD) => {
+   44474: (II, JI, iI) => {
```

#### 51. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L822-L823` → after: `L741-L794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L741-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/313.js#L741-L794) · [Before (L822-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/313.js#L822-L823)

```diff
-       b: () => kD,
-       d: () => GD,
+       e: () => mI
+     });
+     var pI = iI(44482),
+       rI = iI(44471);
+     const mI = new class {
+       constructor(II) {
+         this.pack = II, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, II.onWanted((() => {
+           this.release()
+         }))
+       }
+       setGame(II) {
+         if (void 0 === II && null !== this.hold) return void(this.endedWhileHeld = !0);
+         this.hold = null, this.endedWhileHeld = !1;
+         const JI = this.inGame();
+         if (this.game = II, this.update(), this.inGame() !== JI)
+           for (const iI of this.gameListeners) iI()
+ ... (38 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L828-L830` → after: `L800-L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L800-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/313.js#L800-L801) · [Before (L828-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/313.js#L828-L830)

```diff
-       s: () => zD,
-       t: () => jD,
-       x: () => yD
+       q: () => WI,
+       u: () => CI
```

#### 53. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L833-L834` → after: `L810-L824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L810-L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/313.js#L810-L824) · [Before (L833-L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/313.js#L833-L834)

```diff
-       constructor(DD) {
-         super(`the join's code did not load: ${DD instanceof Error?DD.message:String(DD)}`, {
+       constructor(II, JI, iI) {
+         super(`${"fetch"===II?"fetching":"decoding"} ${JI} failed`, iI), this.stage = II, this.source = JI, this.name = "ShellImageError"
+       }
+     }
+     async function uI(II) {
+       let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pI.z,
+         iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
+       return PI(await xI(II, JI), "string" === typeof II ? II : null, iI)
+     }
+     async function xI(II, JI) {
+       if ("string" !== typeof II) return II;
+       try {
+         return await JI(II)
+       } catch (iI) {
+         throw new MI("fetch", II, {
```

#### 54. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L836` → after: `L826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/313.js#L826) · [Before (L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/313.js#L836)

```diff
-         }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === DD || void 0 === DD ? void 0 : DD.request
+         })
```

#### 55. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L845` → after: `L831-L837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L831-L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/313.js#L831-L837) · [Before (L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/313.js#L845)

```diff
-     function pD(DD, JD) {
+     function eI(II) {
+       kI = II
+     }
+     async function PI(II, JI, iI) {
+       const pI = kI,
+         rI = null === pI ? 0 : performance.now();
+       let mI, EI = 0;
```

#### 56. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L847` → after: `L839-L847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L839-L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/313.js#L839-L847) · [Before (L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/313.js#L847)

```diff
-         DD(JD)
+         const JI = new Blob([II.slice()], {
+             type: "image/png"
+           }),
+           rI = createImageBitmap(JI, {
+             premultiplyAlpha: "none",
+             colorSpaceConversion: "none",
+             imageOrientation: iI
+           });
+         EI = null === pI ? 0 : performance.now(), mI = await rI
```

#### 57. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L849` → after: `L849-L864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L849-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/313.js#L849-L864) · [Before (L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/313.js#L849)

```diff
-         console.error("[bloxd-wasm-client] the game chunk's listener failed", FD)
+         throw new MI("decode", null !== JI && void 0 !== JI ? JI : `${II.byteLength} bytes`, {
+           cause: gI
+         })
+       }
+       if (null !== pI) try {
+         pI({
+           url: JI,
+           bytes: II.byteLength,
+           width: mI.width,
+           height: mI.height,
+           startMs: rI,
+           returnedMs: EI,
+           resolvedMs: performance.now()
+         })
+       } catch (wI) {
+         console.warn("an image decode listener threw", wI)
```

#### 58. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L858` → after: `L877-L882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L877-L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/313.js#L877-L882) · [Before (L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/313.js#L858)

```diff
-       null === uD ? dD.push(DD) : pD(DD, uD)
+       var JI;
+       if (DI = II, null !== II) {
+         null === (JI = II.N7) || void 0 === JI || JI.call(II, nI);
+         for (const [JI, iI] of LI) yI(II, JI, iI);
+         LI.clear()
+       }
```

#### 59. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L861-L876` → after: `L885-L886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L885-L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/313.js#L885-L886) · [Before (L861-L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/313.js#L861-L876)

```diff
-     function tD(DD) {
-       return sD ??= Promise.all([FD.e(134), FD.e(100), FD.e(206), FD.e(107), FD.e(247), FD.e(287), FD.e(132), FD.e(305), FD.e(284), FD.e(127), FD.e(343), FD.e(344), FD.e(121), FD.e(110), FD.e(59), FD.e(125), FD.e(214), FD.e(329), FD.e(163), FD.e(323), FD.e(345), FD.e(82)]).then(( … [truncated]
-         JD.loadAudio(DD), uD = JD;
-         for (const DD of dD.splice(0)) pD(DD, JD);
-         return JD
-       })).catch((DD => {
-         throw sD = null, DD
-       })), sD
-     }
-     async function eD(DD, JD) {
-       try {
-         const FD = await tD(DD);
-         await FD.loadClientGame(JD)
-       } catch (FD) {
-         throw new kD(FD)
-       }
+     function yI(II, JI, iI) {
+       HI.has(JI) && void 0 !== II.Y1 ? II.Y1(JI, iI) : II.R7(JI, iI)
```

#### 60. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L880-L883` → after: `L890-L901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L890-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/313.js#L890-L901) · [Before (L880-L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/313.js#L880-L883)

```diff
-       UD = {
-         running: DD,
-         shell: JD
-       }
+       DI ? yI(DI, II, JI) : LI.set(II, JI)
+     }
+ 
+     function nI(II) {
+       const JI = HI.get(II);
+       void 0 === JI || JI.decoding || (JI.decoding = !0, PI(JI.bytes, JI.url, JI.orientation).then((iI => {
+         JI.decoding = !1, HI.get(II) === JI ? (JI.failures = 0, cI(II, iI)) : iI.close()
+       }), (iI => {
+         JI.decoding = !1, JI.failures++, 1 === JI.failures && console.warn(`shellImages: decoding image ${II} again failed; trying again until it decodes`, iI), setTimeout((() => {
+           nI(II)
+         }), Math.min(gI * 2 ** (JI.failures - 1), wI))
+       })))
```

#### 61. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L887` → after: `L905-L906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L905-L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/313.js#L905-L906) · [Before (L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/313.js#L887)

```diff
-       return xD
+       var II;
+       return "function" === typeof(null === (II = DI) || void 0 === II ? void 0 : II.tJI)
```

#### 62. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L889` → after: `L908-L909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L908-L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/313.js#L908-L909) · [Before (L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/313.js#L889)

```diff
-     async function rD(DD) {
+ 
+     function FI(II, JI, iI) {
```

#### 63. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L891-L898` → after: `L911-L913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L911-L913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/313.js#L911-L913) · [Before (L891-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/313.js#L891-L898)

```diff
-       if ((null === JD || void 0 === JD ? void 0 : JD.running) !== DD) throw new Error("the core's session has ended");
-       const FD = await tD(JD.shell.audio).catch((DD => {
-         throw new kD(DD)
-       }));
-       if (null !== xD) return xD;
-       if (UD !== JD || DD.isStopped) throw new Error("the core stopped while the game code loaded");
-       if (xD = FD.startGameHost(DD, JD.shell), null === xD) throw new Error("the core's shared tables didn't read, so the game can't start");
-       return xD
+       if (void 0 === (null === pI || void 0 === pI ? void 0 : pI.tJI)) return null;
+       const rI = XI++;
+       return pI.tJI(rI, JI, iI, II), rI
```

#### 64. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L901-L902` → after: `L916-L976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L916-L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/313.js#L916-L976) · [Before (L901-L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/313.js#L901-L902)

```diff
-     function GD() {
-       null !== xD && (null !== uD ? uD.endGameHost(xD) : xD.closeGame()), xD = null, UD = null
+     function NI(II) {
+       const JI = XI++;
+       return cI(JI, II), JI
+     }
+     async function AI(II, JI) {
+       let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pI.z,
+         rI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
+         mI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+       if (mI && "string" === typeof JI && function() {
+           if (null === ZI) {
+             if ("undefined" === typeof window) return !1;
+             let II = new URLSearchParams(window.location.search).get("labAtlasReuse");
+             if (null === II) try {
+               II = window.localStorage.getItem("labAtlasReuse")
+             } catch {}
+             ZI = "off" !== II
+ ... (45 more added lines; see GitHub link above)
```

#### 65. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L916-L919` → after: `L980-L995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L980-L995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/313.js#L980-L995) · [Before (L916-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/313.js#L916-L919)

```diff
-       let FD = xD.get(JD);
-       void 0 === FD && (FD = new Map, xD.set(JD, FD));
-       let sD = FD.get(DD);
-       return void 0 === sD && (sD = `${DD}${(0,kD.y)(JD)}`, FD.set(DD, sD)), sD
+       const iI = hI.get(JI);
+       void 0 !== iI && (!iI.holders.delete(II) || iI.holders.size > 0) || GI(JI)
+     }
+ 
+     function WI(II) {
+       const JI = hI.get(II);
+       void 0 !== JI && JI.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${II} is shared: releaseHeldImage releases it once its last holder does`) : GI(II)
+     }
+ 
+     function GI(II) {
+       var JI;
+       const iI = hI.get(II);
+       void 0 !== iI && (hI.delete(II), qI.get(iI.key) === iI && qI.delete(iI.key)), HI.delete(II);
+       const pI = LI.get(II);
+       if (pI) return pI.close(), void LI.delete(II);
+       null === (JI = DI) || void 0 === JI || JI.J9(II)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/314.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/314.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65)

#### 1. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/314.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/314.js#L4)

```diff
-   41648: (DD, JD, FD) => {
+   41627: (II, JI, iI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/314.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/314.js#L6)

```diff
-       default: () => ZD
+       rasterNametag: () => EI
```

#### 3. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L8-L30` → after: `L8-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L8-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/314.js#L8-L33) · [Before (L8-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/314.js#L8-L30)

```diff
-     var kD = FD(1319),
-       sD = FD.n(kD),
-       UD = FD(66),
-       xD = FD(1952),
-       dD = FD(1311),
-       uD = FD(128),
-       pD = FD(1447),
-       zD = FD(2736),
-       jD = FD(6352),
-       tD = FD(1942),
-       eD = FD(6334),
-       yD = FD(1788),
-       hD = FD(6275),
-       rD = FD(1349);
-     const GD = 2;
- 
- ... (7 more removed lines; see GitHub link above)
+     var pI = iI(41634),
+       rI = iI(41638),
+       mI = iI(41732);
+     async function EI(II) {
+       var JI;
+       await mI.l.load();
+       const iI = {
+           name: II.name,
+           info: null,
+           colour: null !== (JI = II.nameColour) && void 0 !== JI ? JI : "default",
+           ranks: II.ranks,
+           effects: [],
+           health: null,
+           Ru: null,
+           hideNameSeed: null,
+           player: !II.isYou && void 0 === II.relation
+ ... (10 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L33-L47` → after: `L36-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L36-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/314.js#L36-L41) · [Before (L33-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/314.js#L33-L47)

```diff
- 
-     function LD(DD) {
-       let {
-         game: JD,
-         showPlaceholder: FD
-       } = DD;
-       return null !== JD ? (0, rD.jsx)(hD.h, {
-         source: BD(JD),
-         gameWidth: "100%",
-         useLongRatio: !0,
-         entrySource: "customGamePlace"
-       }) : FD ? (0, rD.jsx)(hD.e, {
-         gameWidth: "100%",
-         useLongRatio: !0
-       }) : null
+   },
+   41645: (II, JI, iI) => {
+     function pI(II, JI, iI) {
+       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(II, JI).getContext("2d", iI);
+       const pI = document.createElement("canvas");
+       return pI.width = II, pI.height = JI, pI.getContext("2d", iI)
```

#### 5. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L50-L97` → after: `L44-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/314.js#L44-L45) · [Before (L50-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/314.js#L50-L97)

```diff
-     function SD(DD) {
-       var JD;
-       let {
-         category: FD,
-         title: kD,
-         tintColour: sD,
-         layout: UD,
-         gameCount: xD,
-         games: dD,
-         landscape: uD = !1
-       } = DD;
-       const pD = null !== (JD = null === dD || void 0 === dD ? void 0 : dD.slice(0, xD)) && void 0 !== JD ? JD : [],
-         zD = {
-           "--custom-game-place-tint": sD
-         },
-         jD = UD.bigTiles ? "calc(var(--custom-game-place-tile-width) * 2 + var(--custom-game-place-inner-gap))" : "var(--custom-game-place-tile-width)",
- ... (32 more removed lines; see GitHub link above)
+     function rI(II, JI) {
+       return II.getContext("2d", JI)
```

#### 6. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L235-L520` → after: `L48-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L48-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/314.js#L48-L50) · [Before (L235-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/314.js#L235-L520)

```diff
-       e: () => SD
-     });
-     var kD = FD(1530),
-       sD = FD(1313),
-       UD = FD(1319),
-       xD = FD.n(UD),
-       dD = FD(66),
-       uD = FD(1927),
-       pD = FD(4801),
-       zD = FD(1447),
-       jD = FD(3945),
-       tD = FD(1875),
-       eD = FD(4724),
-       yD = FD(4467),
-       hD = FD(4850),
-       rD = FD(1385),
- ... (270 more removed lines; see GitHub link above)
+       d: () => rI,
+       g: () => pI
+     })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/315.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/315.js` (102 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b)

#### 1. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L4)

```diff
-   44567: (DD, JD, FD) => {
+   44976: (II, JI, iI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L6` → after: `L6-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L6-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L6-L32) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L6)

```diff
-       e: () => UD,
+       b: () => gI
+     });
+     var pI = iI(38372),
+       rI = iI(2704),
+       mI = iI(5231);
+     const EI = 1e3;
+ 
+     function gI(II) {
+       let JI;
+       const iI = () => {
+           clearTimeout(JI);
+           const II = (0, mI.r)(),
+             iI = (0, pI.g)(II);
+           null !== iI && (JI = setTimeout(gI, Math.min(iI - II + EI, rI.c)))
+         },
+         gI = () => {
+ ... (11 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L8` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L34) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L8)

```diff
-       j: () => sD
+       i: () => rI
```

#### 4. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L10` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L36) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L10)

```diff
-     var kD = FD(41696);
+     var pI = iI(41661);
```

#### 5. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L16` → after: `L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L42) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L16)

```diff
-         if (kD) JD.set(kD.currency, (null !== (FD = JD.get(kD.currency)) && void 0 !== FD ? FD : 0) + kD.amount)
+         if (pI) JI.set(pI.currency, (null !== (iI = JI.get(pI.currency)) && void 0 !== iI ? iI : 0) + pI.amount)
```

#### 6. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L47` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L73) · [Before (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L47)

```diff
-         newLevel: kD.c ? DD.achNewLevel : null
+         newLevel: pI.b ? II.achNewLevel : null
```

#### 7. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L61` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L87) · [Before (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L61)

```diff
-   44573: (DD, JD, FD) => {
+   44983: (II, JI, iI) => {
```

#### 8. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L63` → after: `L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L89) · [Before (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L63)

```diff
-       c: () => yD
+       b: () => LI
```

#### 9. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L65-L73` → after: `L91-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L91-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L91-L100) · [Before (L65-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L65-L73)

```diff
-     var kD = FD(4316),
-       sD = FD(4323),
-       UD = FD(12639),
-       xD = FD(41676),
-       dD = FD(44582),
-       uD = FD(38950),
-       pD = FD(41696),
-       zD = FD(44594),
-       jD = FD(4307);
+     var pI = iI(4566),
+       rI = iI(4572),
+       mI = iI(38357),
+       EI = iI(42073),
+       gI = iI(44991),
+       wI = iI(39331),
+       MI = iI(38372),
+       uI = iI(41661),
+       xI = iI(45003),
+       kI = iI(4557);
```

#### 10. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L77-L78` → after: `L104-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L104-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L104-L105) · [Before (L77-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L77-L78)

```diff
-           kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, dD.d)(JD, "all");
-         this.record = DD, this.Sj = JD, this.isScopeUnlockable = FD, this.releaseNow = kD
+           pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, gI.e)(JI, "all");
+         this.record = II, this.Zx = JI, this.isScopeUnlockable = iI, this.releaseNow = pI
```

#### 11. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L89-L90` → after: `L116-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L116-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L116-L117) · [Before (L89-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L89-L90)

```diff
-       isClaimable(DD) {
-         return this.isUnlocked(DD) && !this.isClaimed(DD) && null !== this.Sj.getDefinition(DD) && this.release.isKeyShown(DD)
+       isUnclaimed(II) {
+         return this.isUnlocked(II) && !this.isClaimed(II) && null !== this.Zx.getDefinition(II) && this.release.isKeyShown(II)
```

#### 12. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L92` → after: `L119-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L119-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L119-L122) · [Before (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L92)

```diff
-       getClaimableKeys() {
+       isClaimable(II, JI) {
+         return this.isUnclaimed(II) && this.Zx.givesClaimAt(II, JI)
+       }
+       getUnclaimedKeys() {
```

#### 13. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L96` → after: `L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L126) · [Before (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L96)

```diff
-           return this.isClaimable(JD) && (null === DD || (null === (FD = (0, kD.j)(JD)) || void 0 === FD ? void 0 : FD.scope) === DD)
+           return this.isUnclaimed(JI) && (null === II || (null === (iI = (0, pI.j)(JI)) || void 0 === iI ? void 0 : iI.scope) === II)
```

#### 14. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L101` → after: `L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L135) · [Before (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L101)

```diff
-         return DD === sD.W && sD.A.includes(JD) ? this.getDerivedCounters()[JD] : null !== (FD = this.record.counters[(0, kD.f)(DD, JD)]) && void 0 !== FD ? FD : 0
+         return II === rI.mb && rI.C.includes(JI) ? this.getDerivedCounters()[JI] : null !== (iI = this.record.counters[(0, pI.e)(II, JI)]) && void 0 !== iI ? iI : 0
```

#### 15. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L108` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L142) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L108)

```diff
-         for (const kD in this.record.unlocks) !kD.startsWith(`${sD.W}/`) && DD.getDefinition(kD) && JD++;
+         for (const pI in this.record.unlocks) !pI.startsWith(`${rI.mb}/`) && II.getDefinition(pI) && JI++;
```

#### 16. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L120-L121` → after: `L154-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L154-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L154-L155) · [Before (L120-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L120-L121)

```diff
-         for (const FD of sD.A) {
-           const UD = (0, kD.f)(sD.W, FD);
+         for (const iI of rI.C) {
+           const mI = (0, pI.e)(rI.mb, iI);
```

#### 17. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L129-L130` → after: `L163-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L163-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L163-L164) · [Before (L129-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L129-L130)

```diff
-           const FD = this.Sj.getDefinition(JD);
-           FD && this.isUnlocked(JD) && (DD += (0, sD.Q)(FD))
+           const iI = this.Zx.getDefinition(JI);
+           iI && this.isUnlocked(JI) && (II += (0, rI.ib)(iI))
```

#### 18. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L136` → after: `L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L170) · [Before (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L136)

```diff
-         return Math.floor(null !== (DD = this.record.counters[kD.b]) && void 0 !== DD ? DD : 0) * uD.e
+         return Math.floor(null !== (II = this.record.counters[pI.c]) && void 0 !== II ? II : 0) * wI.d
```

#### 19. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L142` → after: `L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L176) · [Before (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L142)

```diff
-         return (0, pD.j)(this.getXp())
+         return (0, uI.g)(this.getXp())
```

#### 20. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L145-L146` → after: `L179-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L179-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L179-L180) · [Before (L145-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L145-L146)

```diff
-         const JD = (0, sD.S)(DD);
-         return (0, sD.S)(DD, Number.POSITIVE_INFINITY).length > 0 && JD.length > 0 && JD.every((JD => this.isUnlocked((0, kD.f)(DD.scope, JD))))
+         const JI = (0, rI.lb)(II);
+         return (0, rI.lb)(II, Number.POSITIVE_INFINITY).length > 0 && JI.length > 0 && JI.every((JI => this.isUnlocked((0, pI.e)(II.scope, JI))))
```

#### 21. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L161` → after: `L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L195) · [Before (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L161)

```diff
-         return this.raiseCounter(null !== (sD = this.getStoredCounterSet(DD, JD, "sum")) && void 0 !== sD ? sD : this.getStoredCounterSet(DD, JD, "max"), DD, JD, FD, kD)
+         return this.raiseCounter(null !== (rI = this.getStoredCounterSet(II, JI, "sum")) && void 0 !== rI ? rI : this.getStoredCounterSet(II, JI, "max"), II, JI, iI, pI)
```

#### 22. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L165-L167` → after: `L199-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L199-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L199-L201) · [Before (L165-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L165-L167)

```diff
-         if (!DD || !(Number.isSafeInteger(sD) && sD >= 0)) return console.warn(`Ignored achievement counter ${JD}/${FD} raised to ${sD}`), [];
-         const dD = (0, kD.f)(JD, FD);
-         return sD <= (null !== (xD = this.record.counters[dD]) && void 0 !== xD ? xD : 0) ? [] : (this.record.counters[dD] = sD, this.unlockReachedTargets(DD, FD, UD))
+         if (!II || !(Number.isSafeInteger(rI) && rI >= 0)) return console.warn(`Ignored achievement counter ${JI}/${iI} raised to ${rI}`), [];
+         const gI = (0, pI.e)(JI, iI);
+         return rI <= (null !== (EI = this.record.counters[gI]) && void 0 !== EI ? EI : 0) ? [] : (this.record.counters[gI] = rI, this.unlockReachedTargets(II, iI, mI))
```

#### 23. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L170` → after: `L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L204) · [Before (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L170)

```diff
-         return this.unlockWithoutMeta(DD, JD, FD) ? [(0, kD.f)(DD, JD), ...this.evaluateDerivedUnlocks(FD)] : []
+         return this.unlockWithoutMeta(II, JI, iI) ? [(0, pI.e)(II, JI), ...this.evaluateDerivedUnlocks(iI)] : []
```

#### 24. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L173-L175` → after: `L207-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L207-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L207-L209) · [Before (L173-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L173-L175)

```diff
-         const UD = (0, kD.f)(DD, JD),
-           xD = this.Sj.getDefinition(UD);
-         return !xD || xD.progress || (0, sD.Z)(xD, 1e3 * FD) ? (console.warn(`Ignored direct unlock of achievement ${UD}`), !1) : !(this.isUnlocked(UD) || !this.isScopeUnlockable(DD)) && (this.record.unlocks[UD] = FD, !0)
+         const mI = (0, pI.e)(II, JI),
+           EI = this.Zx.getDefinition(mI);
+         return !EI || EI.progress || (0, rI.nb)(EI, 1e3 * iI) ? (console.warn(`Ignored direct unlock of achievement ${mI}`), !1) : !(this.isUnlocked(mI) || !this.isScopeUnlockable(II)) && (this.record.unlocks[mI] = iI, !0)
```

#### 25. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L180-L181` → after: `L214-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L214-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L214-L215) · [Before (L180-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L180-L181)

```diff
-         } = this.record, JD = jD.g.filter((JD => this.isUnlocked(JD) && !DD.includes(JD)));
-         return this.record.announcedOutOfGame = (0, xD.o)([...DD, ...JD]), JD
+         } = this.record, JI = kI.d.filter((JI => this.isUnlocked(JI) && !II.includes(JI)));
+         return this.record.announcedOutOfGame = (0, EI.k)([...II, ...JI]), JI
```

#### 26. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L184-L185` → after: `L218-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L218-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L218-L219) · [Before (L184-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L184-L185)

```diff
-         const FD = this.Sj.getModeKey(DD);
-         return !this.record.modesPlayed.includes(FD) && this.record.modesPlayed.length < xD.d && this.record.modesPlayed.push(FD), this.evaluateDerivedUnlocks(JD)
+         const iI = this.Zx.getModeKey(II);
+         return !this.record.modesPlayed.includes(iI) && this.record.modesPlayed.length < EI.c && this.record.modesPlayed.push(iI), this.evaluateDerivedUnlocks(JI)
```

#### 27. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L194` → after: `L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L228) · [Before (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L194)

```diff
-           for (const kD of sD.A) Object.hasOwn(JD.counters, kD) && FD.push(...this.unlockTargetsAt(JD, kD, UD[kD], DD))
+           for (const pI of rI.C) Object.hasOwn(JI.counters, pI) && iI.push(...this.unlockTargetsAt(JI, pI, mI[pI], II))
```

#### 28. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L200` → after: `L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L234) · [Before (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L200)

```diff
-           const JD = this.Sj.getDefinition(DD);
+           const JI = this.Zx.getDefinition(II);
```

#### 29. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L204` → after: `L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L238) · [Before (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L204)

```diff
-             xp: JD ? (0, sD.Q)(JD) : 0
+             xp: JI ? (0, rI.ib)(JI) : 0
```

#### 30. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L210` → after: `L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L244) · [Before (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L210)

```diff
-         return !!(FD && this.isClaimable(DD) && this.isScopeUnlockable(FD.scope)) && (this.record.claims[DD] = JD, !0)
+         return !!(iI && this.isClaimable(II, 1e3 * JI) && this.isScopeUnlockable(iI.scope)) && (this.record.claims[II] = JI, !0)
```

#### 31. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L213-L216` → after: `L247-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L247-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L247-L248) · [Before (L213-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L213-L216)

```diff
-         const JD = DD.map((DD => {
-           const JD = this.Sj.getDefinition(DD);
-           return JD ? (0, sD.Q)(JD) : 0
-         }));
+         const JI = II.map((II => this.Zx.getDefinition(II))),
+           iI = JI.map((II => II ? (0, rI.ib)(II) : 0));
```

#### 32. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L219` → after: `L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L251) · [Before (L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L219)

```diff
-         let kD = (0, pD.j)(FD).level;
+         let mI = (0, uI.g)(pI).level;
```

#### 33. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L222` → after: `L255-L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L255-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L255-L256) · [Before (L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L222)

```diff
-           const UD = (0, pD.j)(FD).level,
+           const gI = (0, uI.g)(pI).level,
+             wI = JI[rI],
```

#### 34. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L225-L226` → after: `L259-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L259-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L259-L260) · [Before (L225-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L225-L226)

```diff
-               xp: JD[sD],
-               newLevel: UD > kD ? UD : null
+               xp: wI ? (0, MI.c)(wI, 1e3 * (null !== (EI = this.record.claims[II]) && void 0 !== EI ? EI : 0)) : 0,
+               newLevel: gI > mI ? gI : null
```

#### 35. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L233` → after: `L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L267) · [Before (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L233)

```diff
-         const FD = DD.length <= xD.h && new Set(DD).size === DD.length && DD.every((DD => this.isUnlocked(DD) && null !== this.Sj.getDefinition(DD) && this.release.isKeyShown(DD)));
+         const iI = II.length <= EI.e && new Set(II).size === II.length && II.every((II => this.isUnlocked(II) && null !== this.Zx.getDefinition(II) && this.release.isKeyShown(II)));
```

#### 36. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L237-L238` → after: `L271-L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L271-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L271-L272) · [Before (L237-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L237-L238)

```diff
-         const FD = this.Sj.getAchievementSet(DD);
-         return FD ? Object.keys(FD.counters).flatMap((DD => "derived" === (0, sD.E)(FD, DD) ? [] : this.unlockReachedTargets(FD, DD, JD))) : []
+         const iI = this.Zx.getAchievementSet(II);
+         return iI ? Object.keys(iI.counters).flatMap((II => "derived" === (0, rI.J)(iI, II) ? [] : this.unlockReachedTargets(iI, II, JI))) : []
```

#### 37. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L241-L242` → after: `L275-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L275-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L275-L276) · [Before (L241-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L241-L242)

```diff
-         const kD = this.Sj.getAchievementSet(DD);
-         return kD && Object.hasOwn(kD.counters, JD) && (0, sD.E)(kD, JD) === FD ? kD : null
+         const pI = this.Zx.getAchievementSet(II);
+         return pI && Object.hasOwn(pI.counters, JI) && (0, rI.J)(pI, JI) === iI ? pI : null
```

#### 38. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L247-L249` → after: `L281-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L281-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L281-L283) · [Before (L247-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L247-L249)

```diff
-         if (!UD || !(Number.isSafeInteger(FD) && FD > 0)) return console.warn(`Ignored achievement increment of ${DD}/${JD} by ${FD}`), null;
-         const xD = (0, kD.f)(DD, JD);
-         return this.record.counters[xD] = (null !== (sD = this.record.counters[xD]) && void 0 !== sD ? sD : 0) + FD, UD
+         if (!mI || !(Number.isSafeInteger(iI) && iI > 0)) return console.warn(`Ignored achievement increment of ${II}/${JI} by ${iI}`), null;
+         const EI = (0, pI.e)(II, JI);
+         return this.record.counters[EI] = (null !== (rI = this.record.counters[EI]) && void 0 !== rI ? rI : 0) + iI, mI
```

#### 39. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L252` → after: `L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L286) · [Before (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L252)

```diff
-         const sD = this.unlockTargetsAt(DD, JD, this.record.counters[(0, kD.f)(DD.scope, JD)], FD);
+         const rI = this.unlockTargetsAt(II, JI, this.record.counters[(0, pI.e)(II.scope, JI)], iI);
```

#### 40. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L258-L259` → after: `L292-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L292-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L292-L293) · [Before (L258-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L258-L259)

```diff
-         for (const dD of (0, sD.J)(DD, JD)) {
-           const JD = (0, kD.f)(DD.scope, dD),
+         for (const gI of (0, rI.S)(II, JI)) {
+           const JI = (0, pI.e)(II.scope, gI),
```

#### 41. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L261` → after: `L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L295) · [Before (L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L261)

```diff
-           !(0, sD.Z)(uD, 1e3 * UD) && !this.isUnlocked(JD) && FD >= uD.progress.target && (this.record.unlocks[JD] = UD, this.record.showcase = (0, zD.b)(this.Sj, JD, this.record.showcase), xD.push(JD))
+           !(0, rI.nb)(wI, 1e3 * mI) && !this.isUnlocked(JI) && iI >= wI.progress.target && (this.record.unlocks[JI] = mI, this.record.showcase = (0, xI.e)(this.Zx, JI, this.record.showcase), EI.push(JI))
```

#### 42. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L266` → after: `L300-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L300-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L300-L301) · [Before (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L266)

```diff
-     const eD = (0, kD.f)(sD.W, "modes_played");
+     var PI = iI(5231);
+     const DI = (0, pI.e)(rI.mb, "modes_played");
```

#### 43. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L269` → after: `L304-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L304-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L304-L305) · [Before (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L269)

```diff
-       let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UD.f;
+       let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mI.d,
+         iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, PI.r)();
```

#### 44. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L271` → after: `L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L307) · [Before (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L271)

```diff
-           ...(0, xD.i)(),
+           ...(0, EI.f)(),
```

#### 45. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L282` → after: `L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L318) · [Before (L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L282)

```diff
-         kD = (0, dD.d)(JD, DD.releasedScopes),
+         rI = (0, gI.e)(JI, II.releasedScopes),
```

#### 46. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L288` → after: `L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L324) · [Before (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L288)

```diff
-       const pD = sD.getClaimableKeys();
+       const uI = wI.getClaimableKeys(iI);
```

#### 47. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L312` → after: `L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L348) · [Before (L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L312)

```diff
-   44559: (DD, JD, FD) => {
+   44965: (II, JI, iI) => {
```

#### 48. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L317-L329` → after: `L353-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L353-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L353-L366) · [Before (L317-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L317-L329)

```diff
-     var kD = FD(132),
-       sD = FD(22),
-       UD = FD(12639),
-       xD = FD(42271),
-       dD = FD(41676),
-       uD = FD(4316),
-       pD = FD(44594),
-       zD = FD(44587),
-       jD = FD(44567),
-       tD = FD(44573),
-       eD = FD(2711),
-       yD = FD(1725),
-       hD = FD(1739);
+     var pI = iI(139),
+       rI = iI(19),
+       mI = iI(38357),
+       EI = iI(42620),
+       gI = iI(42073),
+       wI = iI(4566),
+       MI = iI(45003),
+       uI = iI(44995),
+       xI = iI(44968),
+       kI = iI(44976),
+       eI = iI(44983),
+       PI = iI(2679),
+       DI = iI(1829),
+       LI = iI(1841);
```

#### 49. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L355-L356` → after: `L392-L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L392-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L392-L393) · [Before (L355-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L355-L356)

```diff
-         let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UD.f;
-         this.sender = DD, this.Sj = JD, this.snapshot = void 0, this.listeners = new Set, this.unlocks = new rD, this.backfills = new rD, this.claimed = new rD, this.announced = new Set, this.snapshot = this.buildSnapshot(BD())
+         let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mI.d;
+         this.sender = II, this.Zx = JI, this.snapshot = void 0, this.listeners = new Set, this.unlocks = new XI, this.backfills = new XI, this.claimed = new XI, this.announced = new Set, this.stopWatchingClaimXp = null, this.snapshot = this.buildSnapshot(qI())
```

#### 50. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L362-L363` → after: `L399-L403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L399-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L399-L403) · [Before (L362-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L362-L363)

```diff
-         return this.listeners.add(DD), () => {
-           this.listeners.delete(DD)
+         return this.listeners.add(II), this.stopWatchingClaimXp ??= (0, kI.b)((() => {
+           this.snapshot = this.buildSnapshot(this.snapshot), this.notify()
+         })), () => {
+           var JI;
+           (this.listeners.delete(II), 0 === this.listeners.size) && (null === (JI = this.stopWatchingClaimXp) || void 0 === JI || JI.call(this), this.stopWatchingClaimXp = null)
```

#### 51. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L380` → after: `L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L420) · [Before (L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L380)

```diff
-         const JD = (0, xD.h)(DD);
+         const JI = (0, EI.k)(II);
```

#### 52. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L384` → after: `L424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L424) · [Before (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L384)

```diff
-         return DD.length <= dD.h && new Set(DD).size === DD.length && DD.every((DD => Object.hasOwn(this.snapshot.unlocks, DD) && null !== this.snapshot.shown.getDefinition(DD))) && this.sendShown({
+         return II.length <= gI.e && new Set(II).size === II.length && II.every((II => Object.hasOwn(this.snapshot.unlocks, II) && null !== this.snapshot.shown.getDefinition(II))) && this.sendShown({
```

#### 53. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L395-L396` → after: `L435-L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L435-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L435-L436) · [Before (L395-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L395-L396)

```diff
-         for (let kD = 0; kD < JD.length; kD += xD.b) {
-           const DD = JD.slice(kD, kD + xD.b);
+         for (let pI = 0; pI < JI.length; pI += EI.c) {
+           const II = JI.slice(pI, pI + EI.c);
```

#### 54. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L426-L427` → after: `L466-L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L466-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L466-L467) · [Before (L426-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L426-L427)

```diff
-             const JD = (0, jD.e)(DD);
-             return this.markClaimed(JD.keys), this.claimed.emit(JD), void sD.h.zj("achievementsClaimed")
+             const JI = (0, xI.c)(II);
+             return this.markClaimed(JI.keys), this.claimed.emit(JI), void rI.p.Mx("achievementsClaimed")
```

#### 55. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L469` → after: `L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L509) · [Before (L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L469)

```diff
-           releasedScopes: null !== (JD = DD.achReleasedScopes) && void 0 !== JD ? JD : [],
+           releasedScopes: null !== (JI = II.achReleasedScopes) && void 0 !== JI ? JI : [],
```

#### 56. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L523` → after: `L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L563) · [Before (L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L523)

```diff
-           kD = (0, pD.b)(this.Sj, JD, this.snapshot.showcase),
+           pI = (0, MI.e)(this.Zx, JI, this.snapshot.showcase),
```

#### 57. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L570` → after: `L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L610) · [Before (L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L570)

```diff
-         }, ...xD].slice(0, dD.m)
+         }, ...EI].slice(0, gI.h)
```

#### 58. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L573` → after: `L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L613) · [Before (L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L573)

```diff
-         return (0, tD.c)(DD, this.Sj)
+         return (0, eI.b)(II, this.Zx)
```

#### 59. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L583` → after: `L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L623) · [Before (L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L583)

```diff
-         releasedScopes: zD.e.releasedSets,
+         releasedScopes: uI.c.releasedSets,
```

#### 60. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L586-L588` → after: `L626-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L626-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L626-L628) · [Before (L586-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L586-L588)

```diff
-         unlocks: (0, kD.e)(),
-         claims: (0, kD.e)(),
-         counters: (0, kD.e)(),
+         unlocks: (0, pI.j)(),
+         claims: (0, pI.j)(),
+         counters: (0, pI.j)(),
```

#### 61. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L592` → after: `L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L632) · [Before (L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L592)

```diff
-         companions: (0, kD.e)()
+         companions: (0, pI.j)()
```

#### 62. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L597` → after: `L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L637) · [Before (L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L597)

```diff
-       const JD = (0, kD.e)();
+       const JI = (0, pI.j)();
```

#### 63. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L603-L604` → after: `L643-L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L643-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L643-L644) · [Before (L603-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L603-L604)

```diff
-         this.sentAtMs = [], this.queued = [], this.queuedFor = null, this.timer = null, hD.e.subscribe("connectedGameChanged", (() => {
-           (0, yD.d)().websocketUrl !== this.queuedFor && this.dropQueued()
+         this.sentAtMs = [], this.queued = [], this.queuedFor = null, this.timer = null, LI.b.subscribe("connectedGameChanged", (() => {
+           (0, DI.c)().websocketUrl !== this.queuedFor && this.dropQueued()
```

#### 64. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L608-L609` → after: `L648-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L648-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L648-L649) · [Before (L608-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L608-L609)

```diff
-         if (null === (0, yD.d)().websocketUrl) return !1;
-         0 === this.queued.length && (this.queuedFor = (0, yD.d)().websocketUrl), this.queued.push(DD);
+         if (null === (0, DI.c)().websocketUrl) return !1;
+         0 === this.queued.length && (this.queuedFor = (0, DI.c)().websocketUrl), this.queued.push(II);
```

#### 65. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L638` → after: `L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L678) · [Before (L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L638)

```diff
-   44587: (DD, JD, FD) => {
+   44995: (II, JI, iI) => {
```

#### 66. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L640-L641` → after: `L680-L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L680-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L680-L681) · [Before (L640-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L640-L641)

```diff
-       e: () => zD,
-       h: () => uD,
+       c: () => uI,
+       g: () => wI,
```

#### 67. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L644-L647` → after: `L684-L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L684-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L684-L687) · [Before (L644-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L644-L647)

```diff
-     var kD = FD(12642),
-       sD = FD(4325),
-       UD = FD(4316),
-       xD = FD(4323);
+     var pI = iI(38364),
+       rI = iI(4581),
+       mI = iI(4566),
+       EI = iI(4572);
```

#### 68. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L650` → after: `L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L690) · [Before (L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L650)

```diff
-       return (0, sD.e)() || kD.i.includes(DD)
+       return (0, rI.d)() || pI.j.includes(II)
```

#### 69. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L655` → after: `L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L695) · [Before (L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L655)

```diff
-       return (0, sD.e)() || (0, kD.e)(DD, JD, FD)
+       return (0, rI.d)() || (0, pI.h)(II, JI, iI)
```

#### 70. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L659` → after: `L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L699) · [Before (L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L659)

```diff
-       return JD === xD.W || (0, UD.g)(JD) || ("all" === DD || DD.includes(JD)) && dD(JD)
+       return JI === EI.mb || (0, mI.i)(JI) || ("all" === II || II.includes(JI)) && gI(JI)
```

#### 71. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L665` → after: `L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L705) · [Before (L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L665)

```diff
-       releasedSets: (0, sD.e)() ? "all" : [],
+       releasedSets: (0, rI.d)() ? "all" : [],
```

#### 72. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L672` → after: `L712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L712) · [Before (L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L672)

```diff
-   41696: (DD, JD, FD) => {
+   41661: (II, JI, iI) => {
```

#### 73. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L675-L676` → after: `L716-L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L716-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L716-L717) · [Before (L675-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L675-L676)

```diff
-       f: () => yD,
-       j: () => jD
+       d: () => PI,
+       g: () => xI
```

#### 74. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L678` → after: `L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L719) · [Before (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L678)

```diff
-     var kD = FD(38950);
+     var pI = iI(39331);
```

#### 75. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L682` → after: `L723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L723) · [Before (L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L682)

```diff
-       dD = kD.e,
+       gI = pI.d,
```

#### 76. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L737` → after: `L778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L778) · [Before (L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L737)

```diff
-         }))) && void 0 !== JD ? JD : tD[0])[0]
+         }))) && void 0 !== JI ? JI : kI[0])[0]
```

#### 77. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L741` → after: `L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L783) · [Before (L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L741)

```diff
-   41676: (DD, JD, FD) => {
+   42073: (II, JI, iI) => {
```

#### 78. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L743` → after: `L785-L787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L785-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L785-L787) · [Before (L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L743)

```diff
-       d: () => uD,
+       c: () => wI,
+       e: () => gI,
+       f: () => kI,
```

#### 79. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L745-L747` → after: `L789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L789) · [Before (L745-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L745-L747)

```diff
-       i: () => tD,
-       m: () => pD,
-       o: () => eD
+       k: () => eI
```

#### 80. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L749-L752` → after: `L791-L794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L791-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L791-L794) · [Before (L749-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L749-L752)

```diff
-     var kD = FD(132),
-       sD = FD(4316),
-       UD = FD(4323),
-       xD = FD(4307);
+     var pI = iI(139),
+       rI = iI(4566),
+       mI = iI(4572),
+       EI = iI(4557);
```

#### 81. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L762-L764` → after: `L804-L806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L804-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L804-L806) · [Before (L762-L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L762-L764)

```diff
-         unlocks: (0, kD.e)(),
-         claims: (0, kD.e)(),
-         counters: (0, kD.e)(),
+         unlocks: (0, pI.j)(),
+         claims: (0, pI.j)(),
+         counters: (0, pI.j)(),
```

#### 82. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L769-L770` → after: `L811-L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L811-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L811-L812) · [Before (L769-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L769-L770)

```diff
-         seeds: (0, kD.e)(),
-         companions: (0, kD.e)(),
+         seeds: (0, pI.j)(),
+         companions: (0, pI.j)(),
```

#### 83. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L773` → after: `L815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L815) · [Before (L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L773)

```diff
-         unknownFields: (0, kD.e)()
+         unknownFields: (0, pI.j)()
```

#### 84. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L780` → after: `L822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L822) · [Before (L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L780)

```diff
-           return "string" === typeof DD && (null === (JD = (0, sD.j)(DD)) || void 0 === JD ? void 0 : JD.scope) === UD.W
+           return "string" === typeof II && (null === (JI = (0, rI.j)(II)) || void 0 === JI ? void 0 : JI.scope) === mI.mb
```

#### 85. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L782` → after: `L824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L824) · [Before (L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L782)

```diff
-         FD = xD.g.filter((DD => JD.has(DD)));
+         iI = EI.d.filter((II => JI.has(II)));
```

#### 86. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L786` → after: `L828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L828) · [Before (L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L786)

```diff
-   44582: (DD, JD, FD) => {
+   44991: (II, JI, iI) => {
```

#### 87. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L788` → after: `L830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L830) · [Before (L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L788)

```diff
-       d: () => hD
+       e: () => DI
```

#### 88. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L790-L794` → after: `L832-L836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L832-L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L832-L836) · [Before (L790-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L790-L794)

```diff
-     var kD = FD(132),
-       sD = FD(44587),
-       UD = FD(4316),
-       xD = FD(12639),
-       dD = FD(4323);
+     var pI = iI(139),
+       rI = iI(44995),
+       mI = iI(4566),
+       EI = iI(38357),
+       gI = iI(4572);
```

#### 89. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L797` → after: `L839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L839) · [Before (L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L797)

```diff
-       return (0, dD.S)(DD, Number.POSITIVE_INFINITY)
+       return (0, gI.lb)(II, Number.POSITIVE_INFINITY)
```

#### 90. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L801` → after: `L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L843) · [Before (L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L801)

```diff
-       return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uD(DD)).reduce(((JD, FD) => JD + (0, dD.Q)(DD.achievements[FD])), 0)
+       return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wI(II)).reduce(((JI, iI) => JI + (0, gI.ib)(II.achievements[iI])), 0)
```

#### 91. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L812-L814` → after: `L854-L856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L854-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L854-L856) · [Before (L812-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L812-L814)

```diff
-       const JD = JD => (0, sD.h)(DD.scope, JD),
-         FD = JD => (0, sD.h)(DD.scope, JD, "counter");
-       return Object.keys(DD.achievements).every(JD) && Object.keys(DD.counters).every(FD) ? DD : {
+       const JI = JI => (0, rI.g)(II.scope, JI),
+         iI = JI => (0, rI.g)(II.scope, JI, "counter");
+       return Object.keys(II.achievements).every(JI) && Object.keys(II.counters).every(iI) ? II : {
```

#### 92. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L816-L817` → after: `L858-L859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L858-L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L858-L859) · [Before (L816-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L816-L817)

```diff
-         achievements: (0, kD.h)(DD.achievements, JD),
-         counters: (0, kD.h)(DD.counters, FD)
+         achievements: (0, pI.n)(II.achievements, JI),
+         counters: (0, pI.n)(II.counters, iI)
```

#### 93. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L822` → after: `L864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L864) · [Before (L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L822)

```diff
-         this.shown = void 0, this.scopes = void 0, this.isScopeShown = DD => (0, UD.g)(DD) || null !== this.shown.getAchievementSet(DD), this.isKeyShown = DD => {
+         this.shown = void 0, this.scopes = void 0, this.isScopeShown = II => (0, mI.i)(II) || null !== this.shown.getAchievementSet(II), this.isKeyShown = II => {
```

#### 94. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L825` → after: `L867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L867) · [Before (L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L825)

```diff
-           return void 0 !== FD && ((0, UD.g)(FD) || null !== this.shown.getDefinition(DD))
+           return void 0 !== iI && ((0, mI.i)(iI) || null !== this.shown.getDefinition(II))
```

#### 95. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L829` → after: `L871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L871) · [Before (L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L829)

```diff
-           if ((0, UD.g)(JD.scope)) return !0;
+           if ((0, mI.i)(JI.scope)) return !0;
```

#### 96. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L848` → after: `L890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L890) · [Before (L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L848)

```diff
-             for (; tD < UD.length && UD[tD].target <= jD;) jD += (0, dD.Q)(DD.achievements[UD[tD].id]), tD++;
+             for (; kI < mI.length && mI[kI].target <= xI;) xI += (0, gI.ib)(II.achievements[mI[kI].id]), kI++;
```

#### 97. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L861` → after: `L903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L903) · [Before (L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L861)

```diff
-         this.shown = eD ? DD : new xD.b(tD), this.scopes = tD.map((DD => {
+         this.shown = eI ? II : new EI.c(kI), this.scopes = kI.map((II => {
```

#### 98. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L880` → after: `L922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L922) · [Before (L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L880)

```diff
-   44594: (DD, JD, FD) => {
+   45003: (II, JI, iI) => {
```

#### 99. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L882` → after: `L924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L924) · [Before (L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L882)

```diff
-       b: () => dD
+       e: () => gI
```

#### 100. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L884-L885` → after: `L926-L927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L926-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L926-L927) · [Before (L884-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L884-L885)

```diff
-     var kD = FD(4316),
-       sD = FD(4323);
+     var pI = iI(4566),
+       rI = iI(4572);
```

#### 101. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L892` → after: `L934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L934) · [Before (L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L892)

```diff
-       return dD && void 0 !== uD ? (0, sD.O)(dD, uD).map((DD => (0, kD.f)(dD.scope, DD))) : []
+       return gI && void 0 !== wI ? (0, rI.bb)(gI, wI).map((II => (0, pI.e)(gI.scope, II))) : []
```

#### 102. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L897` → after: `L939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/315.js#L939) · [Before (L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/315.js#L897)

```diff
-       return kD >= 0 && kD < DD.indexOf(FD) ? FD : JD
+       return pI >= 0 && pI < II.indexOf(iI) ? iI : JI
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/316.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/316.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064)

#### 1. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L4-L200` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/316.js#L4-L6) · [Before (L4-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/316.js#L4-L200)

```diff
-   41718: (DD, JD, FD) => {
-     FD.d(JD, {
-       b: () => zD,
-       e: () => dD,
-       h: () => pD,
-       j: () => uD,
-       n: () => LD
-     });
-     var kD = FD(730),
-       sD = FD(2493),
-       UD = FD(7546);
-     class xD {
-       constructor(DD, JD) {
-         this.width = DD, this.capacity = JD, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(DD * JD)
-       }
-       push(DD) {
- ... (181 more removed lines; see GitHub link above)
+   41748: (II, JI, iI) => {
+     function pI() {
+       return iI(41755)
```

#### 2. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L203-L210` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/316.js#L9-L10) · [Before (L203-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/316.js#L203-L210)

```diff
-     function uD(DD, JD) {
-       return `camera set by ${xD.get(DD[JD+1])}: heading ${`${dD(DD[JD+2])} -> ${dD(DD[JD+4])}`} deg, pitch ${`${dD(DD[JD+3])} -> ${dD(DD[JD+5])}`} deg, at ${DD[JD].toFixed(1)} ms`
-     }
-     var pD = FD(41718);
-     const zD = 2;
- 
-     function jD(DD) {
-       return Number.isFinite(DD) ? String(Math.round(10 * DD) / 10) : String(DD)
+     function rI() {
+       return iI(41758)
```

#### 3. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L214` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/316.js#L14) · [Before (L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/316.js#L214)

```diff
-       return Number.isFinite(DD) ? DD.toFixed(1) : String(DD)
+       return ["pl", "ru", "tr", "uk", "vi"].includes(II)
```

#### 4. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L216-L383` → after: `L16-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L16-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/316.js#L16-L26) · [Before (L216-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/316.js#L216-L383)

```diff
-     class eD {
-       constructor() {
-         this.frames = 0, this.looked = 0, this.idle = 0, this.VJD = 0, this.pastLimit = 0, this.lockSkips = 0, this.Je = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned … [truncated]
-       }
-       moved() {
-         return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.VJD > 0 || this.dropped > 0 || this.cameraSets > 0
-       }
-       unlooked() {
-         return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
-       }
-       inputWorthLogging() {
-         return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
-       }
-       hasEvent() {
-         return this.VJD > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
-       }
- ... (152 more removed lines; see GitHub link above)
+     iI.d(JI, {
+       d: () => mI,
+       h: () => pI,
+       j: () => rI
+     })
+   },
+   41755: (II, JI, iI) => {
+     II.exports = iI.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
+   },
+   41758: (II, JI, iI) => {
+     II.exports = iI.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/317.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/317.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9)

#### 1. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/317.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/317.js#L4)

```diff
-   41765: (DD, JD, FD) => {
+   45225: (II, JI, iI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/317.js#L6-L8) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/317.js#L6)

```diff
-       PartyStripFigures: () => SD
+       openMobLineupPreview: () => OI,
+       openMobPreview: () => aI,
+       openPetPreview: () => YI
```

#### 3. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L8-L19` → after: `L10-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L10-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/317.js#L10-L204) · [Before (L8-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/317.js#L8-L19)

```diff
-     var kD = FD(66),
-       sD = FD(6934),
-       UD = FD(38865),
-       xD = FD(41772),
-       dD = FD(41807),
-       uD = FD(6917),
-       pD = FD(41196),
-       zD = FD(41208),
-       jD = FD(6927);
- 
-     function tD(DD) {
-       return (0, pD.d)(DD)
+     var pI = iI(43428),
+       rI = iI(43726),
+       mI = iI(45233),
+       EI = iI(44014),
+       gI = iI(44021),
+       wI = iI(43910),
+       MI = iI(45246),
+       uI = iI(46136),
+       xI = iI(46139),
+       kI = iI(42159),
+       eI = iI(45254),
+       PI = iI(45268),
+       DI = iI(45282),
+       LI = iI(45286),
+       XI = iI(45423),
+       HI = iI(45296),
+ ... (179 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L22-L113` → after: `L207-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L207-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/317.js#L207-L279) · [Before (L22-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/317.js#L22-L113)

```diff
-       constructor(DD, JD, FD) {
-         this.container = DD, this.onDone = FD, this.keys = void 0, this.shownSince = new Map, this.frame = 0, this.cancelFrame = void 0, this.timeoutIds = [], this.drawnSeen = !1, this.stopped = !1, this.Yj = () => {
-           this.frame++;
-           let DD = !1,
-             JD = 0;
-           if (this.keys.forEach(((FD, kD) => {
-               var sD;
-               if (void 0 !== jD.f.current().still(FD)) return;
-               JD++;
-               const UD = function(DD, JD, FD) {
-                 const kD = DD.getBoundingClientRect(),
-                   sD = kD.left + JD * kD.width / FD,
-                   UD = kD.left + (JD + 1) * kD.width / FD,
-                   xD = (sD + UD) / 2;
-                 let dD = null;
-                 for (const hD of DD.querySelectorAll("canvas")) {
- ... (76 more removed lines; see GitHub link above)
+       constructor(II, JI) {
+         let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .8;
+         this.place = JI, this.remove = null;
+         const {
+           engine: pI,
+           ip: rI,
+           canvas: mI,
+           camera: EI
+         } = oI();
+         II.appendChild(mI), EI.fov = iI, EI.radius = cI.d / (2 * Math.tan(iI / 2)), pI.resize(), pI.runRenderLoop((() => {
+           rI.render()
+         }))
+       }
+       show(II) {
+         var JI;
+         null === (JI = this.remove) || void 0 === JI || JI.call(this), this.remove = this.place(II)
+ ... (57 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L115-L121` → after: `L281-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L281-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/317.js#L281-L298) · [Before (L115-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/317.js#L115-L121)

```diff
-         for (const JD of DD) xD(JD);
-         return () => {
-           for (const DD of FD) clearTimeout(DD);
-           sD(new Map)
-         }
-       }), [JD, xD]), (0, kD.useMemo)((() => {
-         if (0 !== FD.size) return DD.map((DD => {
+           return MI.remove = function(II, JI, iI) {
+             return tI({
+               mobType: "NPC",
+               variation: null,
+               animation: II.animation
+             }, II, JI, iI)
+           }(iI, EI, (() => {
+             MI.placed = !0, this.checkDrawn()
+           })), MI
+         }));
+         for (const pI of this.placed.slice(II.length)) null === pI || void 0 === pI || pI.remove();
+         this.placed = iI, this.checkDrawn()
+       }
+       checkDrawn() {
+         const {
+           view: II
+ ... (2 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L123-L177` → after: `L300-L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L300-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/317.js#L300-L315) · [Before (L123-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/317.js#L123-L177)

```diff
-           return null !== (JD = FD.get(DD.name)) && void 0 !== JD ? JD : null
-         }))
-       }), [DD, FD])
-     }
-     var LD = FD(1349);
-     const SD = (0, kD.memo)((function(DD) {
-       let {
-         people: JD,
-         onShown: FD,
-         onStills: pD
-       } = DD;
-       const zD = (0, kD.useRef)(null),
-         jD = (0, kD.useRef)(FD);
-       jD.current = FD;
-       const tD = (0, kD.useRef)(!1),
-         yD = (0, kD.useRef)(null),
- ... (39 more removed lines; see GitHub link above)
+           this.view === II && this.drawnView === II && (null === (JI = II.onDrawn) || void 0 === JI || JI.call(II))
+         })))
+       }
+     }
+ 
+     function aI(II) {
+       return new TI(II, tI)
+     }
+ 
+     function OI(II) {
+       return new dI(II)
+     }
+ 
+     function YI(II) {
+       return new TI(II, SI)
+     }
```

#### 7. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L179-L263` → after: `L317-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L317-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/317.js#L317-L327) · [Before (L179-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/317.js#L179-L263)

```diff
-   41807: (DD, JD, FD) => {
-     FD.d(JD, {
-       d: () => UD
-     });
-     var kD = FD(66),
-       sD = FD(5516);
- 
-     function UD(DD, JD, FD) {
-       const UD = (0, kD.useRef)(null),
-         {
-           width: xD,
-           height: dD
-         } = (0, sD.e)(DD);
-       (0, kD.useEffect)((() => {
-         const FD = JD(DD.current);
-         return UD.current = FD, () => {
- ... (69 more removed lines; see GitHub link above)
+   41777: (II, JI, iI) => {
+     function pI(II) {
+       let JI = mI[II];
+       const iI = II.split(" ");
+       if (iI.splice(iI.length - 2, 2), iI.length > 0) {
+         const II = iI.join(" "),
+           pI = rI[II];
+         pI && (JI = pI)
+       }
+       return JI
+     }
```

#### 8. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L266` → after: `L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/317.js#L330) · [Before (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/317.js#L266)

```diff
-       f: () => UD
+       e: () => pI
```

#### 9. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L268-L277` → after: `L332-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L332-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/317.js#L332-L356) · [Before (L268-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/317.js#L268-L277)

```diff
-     const kD = new WeakMap;
- 
-     function sD(DD, JD) {
-       return kD.set(DD, JD), DD
-     }
- 
-     function UD(DD) {
-       var JD;
-       return null !== (JD = kD.get(DD)) && void 0 !== JD ? JD : null
-     }
+     const rI = {
+         Black: [29, 29, 33],
+         Red: [176, 46, 38],
+         Green: [94, 124, 22],
+         Brown: [131, 84, 50],
+         Blue: [60, 68, 170],
+         Purple: [137, 50, 184],
+         Cyan: [22, 156, 156],
+         "Light Gray": [157, 157, 151],
+         Gray: [71, 79, 82],
+         Pink: [243, 139, 170],
+         Lime: [128, 199, 31],
+         Yellow: [254, 216, 61],
+         "Light Blue": [58, 179, 218],
+         Magenta: [199, 78, 189],
+         Orange: [249, 128, 29],
+ ... (9 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/318.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/318.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c)

#### 1. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L4-L94` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/318.js#L4) · [Before (L4-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/318.js#L4-L94)

```diff
-   55410: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       PostMatchWinners: () => eD
-     });
-     var kD = FD(66),
-       sD = FD(1319),
-       UD = FD.n(sD),
-       xD = FD(38865),
-       dD = FD(41772),
-       uD = FD(41807),
-       pD = FD(2772),
-       zD = FD(42131),
-       jD = FD(42138),
-       tD = FD(1349);
-     const eD = (0, kD.memo)((function(DD) {
-       var JD, FD;
- ... (75 more removed lines; see GitHub link above)
+   41839: (II, JI, iI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L97-L98` → after: `L7-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L7-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/318.js#L7-L12) · [Before (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/318.js#L97-L98)

```diff
-       h: () => jD,
-       k: () => uD
+       e: () => QI,
+       i: () => RI,
+       l: () => YI,
+       o: () => sI,
+       q: () => OI,
+       s: () => dI
```

#### 3. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L100-L101` → after: `L14-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L14-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/318.js#L14-L36) · [Before (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/318.js#L100-L101)

```diff
-     var kD = FD(41788),
-       sD = FD(41780);
+     var pI = iI(955),
+       rI = iI(114),
+       mI = iI(870),
+       EI = iI(998),
+       gI = iI(6012),
+       wI = iI(6894),
+       MI = iI(1257),
+       uI = iI(1706),
+       xI = iI(6903),
+       kI = iI(3182),
+       eI = iI(6911),
+       PI = iI(41842),
+       DI = iI(41849),
+       LI = iI(41854);
+     const XI = 1048576,
+       HI = 1024 * XI,
+ ... (7 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L104-L111` → after: `L39-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L39-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/318.js#L39-L103) · [Before (L104-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/318.js#L104-L111)

```diff
-       let [FD, kD, sD] = DD;
-       return [0, .5, 1].map((DD => ({
-         timeFraction: DD,
-         rotation: {
-           oJ: "catmull-rom-spline",
-           point: [FD, kD, sD + (.5 === DD ? JD : 0)]
-         }
-       })))
+       const {
+         os: iI,
+         deviceMemory: pI
+       } = II;
+       if (II.oldIosLowMem) return {
+         footprintBytes: nI,
+         basis: "ios-old",
+         namesLimit: !0
+       };
+       if ("ios" === iI) switch ((0, EI.h)(II)) {
+         case "ipad_m":
+           return {
+             footprintBytes: NI(PI.d, JI), basis: "ipad-m", namesLimit: !1
+           };
+         case "ipad":
+           return {
+ ... (49 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L116-L151` → after: `L124-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L124-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/318.js#L124-L222) · [Before (L116-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/318.js#L116-L151)

```diff
-         MJ: 3200,
-         loop: !0,
-         aJ: {
-           Root: {
-             timeline: [0, .5, 1].map((DD => ({
-               timeFraction: DD,
-               position: {
-                 oJ: "catmull-rom-spline",
-                 point: [0, .5 === DD ? .18 : 0, 0]
-               }
-             })))
-           },
-           HeadMesh: {
-             timeline: [0, .25, .75, 1].map((DD => ({
-               timeFraction: DD,
-               rotation: {
- ... (20 more removed lines; see GitHub link above)
+         footprintBytes: DI,
+         shedFootprintBytes: XI ? Math.max(DI, NI(ZI, kI)) : null,
+         chunkCap: ZI,
+         maxHorizDistance: null !== (wI = null === yI || void 0 === yI ? void 0 : yI.horizontal) && void 0 !== wI ? wI : pI.g.maxChunkHorizAddDistance,
+         maxVertDistance: null !== (MI = null === yI || void 0 === yI ? void 0 : yI.vertical) && void 0 !== MI ? MI : pI.g.maxChunkVertAddDistance,
+         basis: LI
+       }
+     }
+     let WI = null,
+       GI = null,
+       jI = null;
+ 
+     function oI() {
+       var II, JI, iI;
+       return WI ??= {
+         os: (0, rI.getOperatingSystem)(),
+ ... (83 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L153` → after: `L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/318.js#L224) · [Before (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/318.js#L153)

```diff
-   41780: (DD, JD, FD) => {
+   41849: (II, JI, iI) => {
```

#### 7. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L156` → after: `L227-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L227-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/318.js#L227-L229) · [Before (L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/318.js#L156)

```diff
-       f: () => UD
+       g: () => EI,
+       j: () => uI,
+       n: () => MI
```

#### 8. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L158-L161` → after: `L231-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L231-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/318.js#L231-L240) · [Before (L158-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/318.js#L158-L161)

```diff
-     const kD = new WeakMap;
- 
-     function sD(DD, JD) {
-       return kD.set(DD, JD), DD
+     var pI = iI(41565);
+     const rI = 216 * pI.f,
+       mI = 92 * pI.d,
+       EI = 64 * pI.f,
+       gI = 136 * pI.f,
+       wI = 16 * pI.f;
+ 
+     function MI() {
+       var II, JI;
+       return null !== (II = null === (JI = performance.memory) || void 0 === JI ? void 0 : JI.wq) && void 0 !== II ? II : null
```

#### 9. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L165-L166` → after: `L244-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L244-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/318.js#L244-L299) · [Before (L165-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/318.js#L165-L166)

```diff
-       var JD;
-       return null !== (JD = kD.get(DD)) && void 0 !== JD ? JD : null
+       return "floor" === II ? gI : EI
+     }
+     class xI {
+       constructor(II, JI) {
+         this.budgetBytes = II, this.reads = JI, this.estimate = null, this.shedAt = null, this.peak = null
+       }
+       read(II) {
+         var JI, iI;
+         const pI = this.reads.storedChunks(),
+           EI = this.reads.gpuBytes(),
+           gI = Math.max(null !== (JI = this.reads.jsHeapBytes()) && void 0 !== JI ? JI : 0, this.reads.jsHeapFloorBytes),
+           wI = rI + II + gI + EI + pI * mI;
+         this.estimate = {
+           wasmBytes: II,
+           jsHeapBytes: gI,
+           gpuBytes: EI,
+ ... (40 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/319.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/319.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9)

#### 1. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/319.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/319.js#L4)

```diff
-   41790: (DD, JD, FD) => {
+   44250: (II, JI, iI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L7` → after: `L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/319.js#L16) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/319.js#L7)

```diff
-       e: () => xD,
+       f: () => HI,
```

#### 3. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L10-L54` → after: `L19-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L19-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/319.js#L19-L55) · [Before (L10-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/319.js#L10-L54)

```diff
-     const kD = 1024,
-       sD = 16,
-       UD = 36e4;
-     class xD {
-       constructor(DD) {
-         this.boneCount = DD, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * DD), this.position = new Float64Array(3 * DD), this.scale = new Float64Array(3 * DD).fill(1), this.touched = new Uint8Arra … [truncated]
-       }
-       clampToLimits() {
-         for (let DD = 0; DD < this.boneCount; DD++)
-           if (0 !== this.touched[DD])
-             for (let JD = 3 * DD; JD < 3 * DD + 3; JD++) {
-               const DD = this.rotation[JD],
-                 FD = this.position[JD],
-                 xD = this.scale[JD];
-               DD >= -36e4 && DD <= UD || (this.rotation[JD] = uD(DD, UD)), FD >= -1024 && FD <= kD || (this.position[JD] = uD(FD, kD)), xD >= -sD && xD <= sD || (this.scale[JD] = uD(xD, sD, 1))
-             }
- ... (29 more removed lines; see GitHub link above)
+     var pI = iI(19),
+       rI = iI(44197),
+       mI = iI(41948),
+       EI = iI(44199),
+       gI = iI(44191),
+       wI = iI(44207),
+       MI = iI(44227);
+ 
+     function uI(II) {
+       var JI, iI;
+       const pI = (0, mI.i)();
+       return pI ? null === (JI = (0, rI.b)(pI.api, II[0], II[1], II[2])) || void 0 === JI || null === (iI = JI.persisted) || void 0 === iI ? void 0 : iI.shared : void 0
+     }
+ 
+     function xI(II) {
+       return `${II[0]},${II[1]},${II[2]}`
+ ... (21 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L57-L61` → after: `L58-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L58-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/319.js#L58-L121) · [Before (L57-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/319.js#L57-L61)

```diff
-       clear() {
-         for (let DD = 0; DD < this.touchedCount; DD++) {
-           const JD = this.touchedBones[DD];
-           this.touched[JD] = 0, this.overrides[JD] = 0, this.boneWeight[JD] = 0;
-           for (let DD = 3 * JD; DD < 3 * JD + 3; DD++) this.rotation[DD] = 0, this.position[DD] = 0, this.scaleDelta[DD] = 0
+       return {
+         ...II,
+         type: JI,
+         ironChest: iI
+       }
+     }
+ 
+     function XI(II) {
+       const JI = uI(II),
+         iI = null === JI || void 0 === JI ? void 0 : JI.ownerDbId,
+         pI = function(II) {
+           var JI;
+           let iI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uI(II);
+           const pI = xI(II),
+             rI = kI.get(pI);
+           return rI ? rI.lastOpened < (null !== (JI = null === iI || void 0 === iI ? void 0 : iI.passkeyLastUpdated) && void 0 !== JI ? JI : 0) ? (kI.delete(pI), null) : [...rI.mu] : null
+ ... (48 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L63-L70` → after: `L123-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L123-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/319.js#L123-L169) · [Before (L63-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/319.js#L63-L70)

```diff
-         this.touchedCount = 0
-       }
-     }
- 
-     function uD(DD, JD) {
-       let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       return Number.isNaN(DD) ? FD : Math.min(JD, Math.max(-JD, DD))
-     }
+       },
+       qI = {
+         writeOnBoard(II) {
+           var JI;
+           let {
+             pos: iI,
+             text: pI,
+             jE: rI,
+             textSize: EI
+           } = II;
+           null === (JI = (0, mI.i)()) || void 0 === JI || JI.send(gI.c.UpdateBoard, (0, gI.Z)({
+             WE: iI,
+             GE: pI,
+             jE: rI,
+             oE: EI
+           }))
+ ... (31 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L72-L372` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/319.js#L171) · [Before (L72-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/319.js#L72-L372)

```diff
-   41788: (DD, JD, FD) => {
-     FD.d(JD, {
-       e: () => uD,
-       h: () => dD
-     });
-     var kD = FD(41799),
-       sD = FD(424),
-       UD = FD(2673),
-       xD = FD(41790);
- 
-     function dD(DD) {
-       if ("MJ" in DD) return cD.createAnimationScript(DD);
-       return new zD(DD).createAnimationScript()
-     }
- 
-     function uD(DD, JD, FD, sD) {
- ... (285 more removed lines; see GitHub link above)
+   44237: (II, JI, iI) => {
```

#### 7. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L377` → after: `L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/319.js#L566) · [Before (L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/319.js#L377)

```diff
-       l: () => sD
+       j: () => ZI
```

#### 8. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L379-L390` → after: `L568-L920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L568-L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/319.js#L568-L920) · [Before (L379-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/319.js#L379-L390)

```diff
-     let kD = function(DD) {
-         return DD[DD.Linear = 0] = "Linear", DD[DD.CatmullRomSpline = 1] = "CatmullRomSpline", DD
-       }({}),
-       sD = function(DD) {
-         return DD[DD.NoLoop = 0] = "NoLoop", DD[DD.LoopOnLastFrame = 1] = "LoopOnLastFrame", DD[DD.HoldOnLastFrame = 2] = "HoldOnLastFrame", DD
-       }({}),
-       UD = function(DD) {
-         return DD[DD.Movement = 0] = "Movement", DD[DD.Action = 1] = "Action", DD[DD.Emote = 2] = "Emote", DD[DD.Custom = 3] = "Custom", DD
-       }({}),
-       xD = function(DD) {
-         return DD[DD.Start = 0] = "Start", DD[DD.Stop = 1] = "Stop", DD
-       }({})
+     var pI = iI(44257),
+       rI = iI(441),
+       mI = iI(2706),
+       EI = iI(2717),
+       gI = iI(6334),
+       wI = iI(42570),
+       MI = iI(1829),
+       uI = iI(41948),
+       xI = iI(7724),
+       kI = iI(4343),
+       eI = iI(44191),
+       PI = iI(44195),
+       DI = iI(44234);
+     let LI = null;
+ 
+     function XI(II) {
+ ... (337 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/320.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/320.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d)

#### 1. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L4` → after: `L4-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L4-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/320.js#L4-L233) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/320.js#L4)

```diff
-   41824: (DD, JD, FD) => {
+   42049: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       default: () => FI
+     });
+     var pI = iI(1427),
+       rI = iI.n(pI),
+       mI = iI(66),
+       EI = iI(2089),
+       gI = iI(1417),
+       wI = iI(134),
+       MI = iI(1566),
+       uI = iI(2704),
+       xI = iI(6638),
+       kI = iI(2083),
+       eI = iI(6615),
+       PI = iI(1908),
+ ... (214 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L6` → after: `L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/320.js#L235) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/320.js#L6)

```diff
-       settleGuestBackupConflict: () => eD
+       c: () => hI
```

#### 3. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L8-L34` → after: `L237-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L237-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/320.js#L237-L304) · [Before (L8-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/320.js#L8-L34)

```diff
-     var kD = FD(1158),
-       sD = FD(2649),
-       UD = FD(1585),
-       xD = FD(2273),
-       dD = FD(18),
-       uD = FD(2994),
-       pD = FD(1455),
-       zD = FD(1092),
-       jD = FD(1393),
-       tD = FD(3007);
-     async function eD() {
-       try {
-         await xD.d;
-         const JD = await jD.userContextManager.getCurrentUserContext(),
-           FD = zD.e.heldConflict();
-         if (null === FD) return;
- ... (11 more removed lines; see GitHub link above)
+     var pI = iI(1639),
+       rI = iI(1422),
+       mI = iI(1427),
+       EI = iI.n(mI),
+       gI = iI(66),
+       wI = iI(2066),
+       MI = iI(5093),
+       uI = iI(1566),
+       xI = iI(4122),
+       kI = iI(2021),
+       eI = iI(5030),
+       PI = iI(4742),
+       DI = iI(5158),
+       LI = iI(1481),
+       XI = iI(1453);
+     const HI = 15e3,
+ ... (52 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L36-L39` → after: `L306-L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L306-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/320.js#L306-L323) · [Before (L36-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/320.js#L36-L39)

```diff
-         await async function(DD, JD) {
-           if ("reason" in JD) {
-             var FD;
-             return "hasProgress" === JD.reason && (null === (FD = zD.e.heldConflict()) || void 0 === FD ? void 0 : FD.pageAccountId) !== DD.pageAccountId ? void hD("held", DD) : (await zD.e.settle(), void hD("hasProgress" === JD.reason ? "ej" : JD.reason, DD))
+       }(iI, CI), AI = function(II) {
+         const JI = (0, gI.useRef)(null),
+           iI = (0, gI.useRef)(0),
+           pI = (0, gI.useRef)(),
+           [rI, mI] = (0, gI.useState)({});
+         return (0, gI.useEffect)((() => {
+           const rI = null === II || void 0 === II ? void 0 : II.entries;
+           if (!rI) return;
+           const EI = new Map(rI.map((II => [II.player.name, II.value]))),
+             gI = JI.current;
+           if (JI.current = EI, null === gI) return;
+           const wI = {};
+           for (const [II, JI] of EI) {
+             const pI = gI.get(II);
+             void 0 !== pI && JI > pI && (wI[II] = {
+               amount: JI - pI,
+ ... (2 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L41-L60` → after: `L325-L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L325-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/320.js#L325-L474) · [Before (L41-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/320.js#L41-L60)

```diff
-           if (!yD(await jD.userContextManager.getCurrentUserContext(), DD)) return void hD("held", DD);
-           const {
-             backup: kD
-           } = DD;
-           hD("yielded", DD);
-           const {
-             gameAccountReleased: sD
-           } = JD, UD = await (0, tD.g)(kD, {
-             leftKeepsGameAccount: !sD,
-             gameAccountReleased: sD
-           });
-           if (UD !== kD.accountId) return void console.error(`The app's guest backup gave the device ${kD.accountId}, but it signed in as ${UD}`);
-           (0, uD.g)(await jD.userContextManager.getCurrentUserContext(), "welcomeBack")
-         }(FD, kD)
-       } catch (DD) {
-         console.error("Failed to settle the app's guest backup's conflict:", DD)
- ... (4 more removed lines; see GitHub link above)
+           0 !== Object.keys(wI).length && (mI(wI), clearTimeout(pI.current), pI.current = setTimeout((() => {
+             mI({})
+           }), qI))
+         }), [II]), (0, gI.useEffect)((() => () => {
+           clearTimeout(pI.current)
+         }), []), rI
+       }("loaded" === NI.status ? NI.leaderboard : null), VI = function(II) {
+         const [JI, iI] = (0, gI.useState)(null), pI = "loaded" === II.status ? II.leaderboard.goalProgress : void 0;
+         return (0, gI.useEffect)((() => {
+           pI && iI(pI)
+         }), [pI]), JI
+       }(NI), bI = xI.g[`profileEffect_${yI.prizePack}`], WI = bI ? null : (0, MI.e)(yI.prizePack);
+       if (cI) return null;
+       const GI = "loaded" === NI.status ? NI.leaderboard : null,
+         jI = null !== (JI = null === GI || void 0 === GI ? void 0 : GI.entries) && void 0 !== JI ? JI : null,
+         oI = null !== GI && void 0 !== GI && GI.own && null !== jI && !jI.some((II => II.isOwn)) ? GI.own : null;
+ ... (134 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L62-L63` → after: `L476-L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L476-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/320.js#L476-L477) · [Before (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/320.js#L62-L63)

```diff
-         whamm: FD,
-         type: UD
+         event: JI,
+         progress: iI
```

#### 7. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L65-L78` → after: `L479-L518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L479-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/320.js#L479-L518) · [Before (L65-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/320.js#L65-L78)

```diff
-       return FD === JD.pageAccountId && null !== UD && (UD === kD.b.ANONYMOUS || (0, sD.c)(UD)) && !(0, dD.i)(dD.e.get("gameState"))
-     }
- 
-     function hD(DD, JD) {
-       let {
-         unread: FD,
-         pageAccountId: kD,
-         backup: sD
-       } = JD;
-       (0, UD.logClientLineFromEveryPage)("guest_backup_conflict", {
-         outcome: DD,
-         unread: FD ? "1" : "0",
-         page: kD,
-         backup: sD.accountId
+       const {
+         t: pI
+       } = (0, uI.D)(), rI = null !== iI && JI.prizeGoals.some(((II, JI) => iI[JI] >= II.target));
+       let mI = 1 === JI.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
+       return rI && (mI = "gameEvents:prizeEarned"), (0, XI.jsxs)("div", {
+         className: "GameEventPanelGoals",
+         children: [(0, XI.jsx)("div", {
+           className: "GameEventPanelGoalsHeading",
+           children: pI(mI)
+         }), (0, XI.jsx)("div", {
+           className: "GameEventPanelGoalRow",
+           children: JI.prizeGoals.map(((II, JI) => {
+             const rI = null === iI ? null : Math.min(iI[JI], II.target);
+             return (0, XI.jsxs)(gI.Fragment, {
+               children: [JI > 0 && (0, XI.jsx)("div", {
+                 className: "GameEventPanelGoalsOr",
+ ... (24 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/321.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/321.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49)

#### 1. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L4-L48` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/321.js#L4) · [Before (L4-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/321.js#L4-L48)

```diff
-   43968: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       reportShaderPackCouldntRun: () => jD,
-       reportShaderPackFailedInGame: () => tD,
-       reportShaderPackSession: () => eD
-     });
-     var kD = FD(708),
-       sD = FD(861),
-       UD = FD(1915),
-       xD = FD(2522),
-       dD = FD(1927),
-       uD = FD(41849),
-       pD = FD(1186),
-       zD = FD(5551);
- 
-     function jD(DD) {
- ... (29 more removed lines; see GitHub link above)
+   45045: (II, JI, iI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L52-L53` → after: `L122-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L122-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/321.js#L122-L127) · [Before (L52-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/321.js#L52-L53)

```diff
-       j: () => eD,
-       m: () => jD
+       l: () => kI,
+       n: () => XI,
+       r: () => HI,
+       s: () => DI,
+       w: () => MI,
+       z: () => PI
```

#### 3. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L55-L65` → after: `L129-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L129-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/321.js#L129-L298) · [Before (L55-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/321.js#L55-L65)

```diff
-     var kD = FD(424),
-       sD = FD(1098),
-       UD = FD(1194),
-       xD = FD(27);
-     const dD = {
-         idStorageKey: "playSessionId",
-         lastActivityStorageKey: "playSessionLastActivityMs",
-         expiryMs: 3e5
-       },
-       uD = "playSessionGameNameWithVariation",
-       pD = "wasMatchmakePlayer";
+     var pI = iI(4572),
+       rI = iI(44968),
+       mI = iI(45028);
+ 
+     function EI(II) {
+       var JI, iI;
+       const pI = II.filter((II => null !== II.unlockedAt)),
+         rI = null !== (JI = pI.at(-1)) && void 0 !== JI ? JI : II[0],
+         mI = null !== (iI = II.slice(null === rI.unlockedAt ? 0 : II.indexOf(rI) + 1).find((II => null === II.unlockedAt))) && void 0 !== iI ? iI : null,
+         EI = pI.filter((II => II.toClaim));
+       return {
+         key: II[0].key,
+         tiers: II,
+         face: rI,
+         next: mI,
+         toClaim: EI
+ ... (154 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L68-L70` → after: `L301-L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L301-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/321.js#L301-L336) · [Before (L68-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/321.js#L68-L70)

```diff
-       let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xD.l;
-       (0, UD.h)(DD, dD)
-     }
+       const [II, JI] = (0, pI.useState)((() => rI.achievementClientState.getSnapshot()));
+       return (0, pI.useEffect)((() => (JI(rI.achievementClientState.getSnapshot()), rI.achievementClientState.subscribe((() => {
+         JI(rI.achievementClientState.getSnapshot())
+       })))), []), II
+     }
+     const uI = new class {
+       constructor(II) {
+         let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
+         this.fetchRarities = II, this.now = JI, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
+       }
+       get() {
+         return this.rarities
+       }
+       subscribe(II) {
+         return this.listeners.add(II), () => {
+           this.listeners.delete(II)
+ ... (20 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L73-L74` → after: `L339-L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L339-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/321.js#L339-L344) · [Before (L73-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/321.js#L73-L74)

```diff
-       (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xD.l).setItem(pD, !0)
-     }
+       const [II, JI] = (0, pI.useState)((() => uI.get()));
+       return (0, pI.useEffect)((() => (uI.load(), JI(uI.get()), uI.subscribe((() => {
+         JI(uI.get())
+       })))), []), II
+     }
+     const kI = (0, pI.createContext)(null);
```

#### 6. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L77-L103` → after: `L347-L834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L347-L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/321.js#L347-L834) · [Before (L77-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/321.js#L77-L103)

```diff
-       let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xD.l;
-       return (0, UD.b)(DD, dD)
-     }
- 
-     function eD(DD) {
-       let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xD.l;
-       const FD = (0, UD.b)(JD, dD),
-         zD = function(DD) {
-           const JD = DD.getItem(uD);
-           return "string" !== typeof JD ? null : JD
-         }(JD),
-         jD = function() {
-           return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xD.l).getItem(pD)
-         }(JD);
-       let tD;
-       return tD = null !== FD && null !== zD && (0, UD.e)(JD, dD) && function(DD, JD, FD) {
- ... (11 more removed lines; see GitHub link above)
+       const II = (0, pI.useContext)(kI),
+         {
+           gameState: JI
+         } = (0, wI.o)(["gameState"]),
+         {
+           hasRecord: iI
+         } = MI();
+       return null !== II && void 0 !== II ? II : "inGame" === JI && iI
+     }
+   },
+   45060: (II, JI, iI) => {
+     iI.d(JI, {
+       c: () => xI,
+       d: () => DI,
+       f: () => hI,
+       i: () => HI,
+ ... (472 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/322.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/322.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c)

#### 1. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L4-L135` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/322.js#L4-L10) · [Before (L4-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/322.js#L4-L135)

```diff
-   55343: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       CLASSIC_MAX_PLAYERS: () => mD.b,
-       DOCS_AGENT_PART_CHARS: () => NJ.c,
-       DOCS_LLMS_FULL_TXT_PATH: () => NJ.d,
-       DOCS_LLMS_TXT_PATH: () => NJ.h,
-       DOCS_LLMS_TXT_URL: () => NJ.k,
-       DOCS_SLUG_PATTERN: () => NJ.m,
-       ROOT_LLMS_TXT_PATH: () => NJ.n,
-       allGamemodeSettings: () => kD.b,
-       arcadeModeStaticConfig: () => hD.d,
-       arenaStaticConfig: () => xJ,
-       backroomsStaticConfig: () => UJ.d,
-       battleBoxStaticConfig: () => zJ,
-       bedwarsStaticConfig: () => bD.e,
-       bloxdAggregatorConfig: () => dD.c,
- ... (116 more removed lines; see GitHub link above)
+   42101: (II, JI, iI) => {
+     iI.d(JI, {
+       e: () => uI,
+       i: () => gI,
+       l: () => MI,
+       p: () => wI,
+       t: () => qI
```

#### 2. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L137-L203` → after: `L12-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L12-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/322.js#L12-L47) · [Before (L137-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/322.js#L137-L203)

```diff
-     var kD = FD(128),
-       sD = FD(41866),
-       UD = FD(1293),
-       xD = FD(1304),
-       dD = FD(1290),
-       uD = FD(1281),
-       pD = FD(1288),
-       zD = FD(1276),
-       jD = FD(1269),
-       tD = FD(138),
-       eD = FD(169),
-       yD = FD(143),
-       hD = FD(152),
-       rD = FD(157),
-       GD = FD(160),
-       BD = FD(177),
- ... (51 more removed lines; see GitHub link above)
+     var pI = iI(789),
+       rI = iI(2428),
+       mI = iI(7864);
+     class EI {
+       constructor(II, JI) {
+         this.width = II, this.capacity = JI, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(II * JI)
+       }
+       push(II) {
+         let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         const iI = this.data,
+           pI = this.next * this.width;
+         for (let rI = 0; rI < this.width; rI++) iI[pI + rI] = II[JI + rI];
+         this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
+       }
+       rows() {
+         let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+ ... (20 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L206-L217` → after: `L50-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L50-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/322.js#L50-L53) · [Before (L206-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/322.js#L206-L217)

```diff
-         type: "Arena",
-         title: "Goldrush",
-         description: "Who is the best miner?\nMine gold and deposit it at your spawn, but beware of others killing you",
-         smallPicture: "goldrushThumbnail",
-         largePicture: "goldrushThumbnailLarge",
-         thumbnailUseLongRatio: !1,
-         badges: [{
-           type: "limitedTimeGame"
-         }],
-         useRejoinLastLobbyButton: !1,
-         additionalMetaTags: [],
-         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
+         none: 0,
+         skipped: 1,
+         paced: 2,
+         drawn: 3
```

#### 4. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L220-L228` → after: `L56-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L56-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/322.js#L56-L67) · [Before (L220-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/322.js#L220-L228)

```diff
-         type: "Arena",
-         title: "Walls",
-         description: "Prepare with your team before the walls comes down and you need to fight to the death!",
-         smallPicture: "wallsThumbnail2",
-         thumbnailUseLongRatio: !1,
-         badges: [],
-         useRejoinLastLobbyButton: !1,
-         additionalMetaTags: [],
-         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
+         lockGained: 1,
+         lockLost: 2,
+         lockError: 3,
+         visible: 4,
+         hidden: 5,
+         focus: 6,
+         blur: 7,
+         jsClient: 8,
+         wasmClient: 9,
+         droppedCopies: 10,
+         stepsLost: 11,
+         cameraSetsLost: 12
```

#### 5. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L230-L455` → after: `L69-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L69-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/322.js#L69-L181) · [Before (L230-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/322.js#L230-L455)

```diff
-       pJ = {
-         type: "Arena",
-         title: "Dodge Bow",
-         description: "Runners use speed and cover to survive until the timer ends. Hunters use bows, trying to eliminate all runners before time runs out.",
-         smallPicture: "image-c",
-         thumbnailUseLongRatio: !1,
-         badges: [],
-         useRejoinLastLobbyButton: !1,
-         additionalMetaTags: [],
-         firebaseConfig: {
-           apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
-           projectId: "bloxd-ee1aa",
-           storageBucket: "bloxd-ee1aa.appspot.com",
-           messagingSenderId: "758847442742",
-           appId: "1:758847442742:web:65e726de81c0cd0bf02d97",
-           measurementId: "G-KYV287K7XD"
- ... (210 more removed lines; see GitHub link above)
+       xI = 12e3,
+       kI = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
+       eI = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
+       PI = ["nowMs", "dtMs", "heading", "pitch", "kind"],
+       DI = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
+       LI = ["nowMs", "change", "count"];
+ 
+     function XI(II) {
+       return "js" === II ? uI.jsClient : uI.wasmClient
+     }
+     class HI {
+       constructor() {
+         this.steps = new EI(gI, xI), this.events = new EI(eI.length, xI), this.frames = new EI(PI.length, xI), this.cameraSets = new EI(mI.e, 256), this.changes = new EI(LI.length, 256)
+       }
+     }
+     const qI = new class {
+ ... (97 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L457-L459` → after: `L183-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L183-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/322.js#L183-L189) · [Before (L457-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/322.js#L457-L459)

```diff
-   41866: (DD, JD, FD) => {
-     FD.d(JD, {
-       e: () => sD
+   42098: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       LOOK_DEBUG_HEADER: () => uI,
+       endLookDebugTake: () => XI,
+       noteLookDroppedCopy: () => HI,
+       saveLookCapture: () => qI,
+       startLookDebug: () => LI
```

#### 7. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L461-L465` → after: `L191-L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L191-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/322.js#L191-L382) · [Before (L461-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/322.js#L461-L465)

```diff
-     var kD = FD(128);
- 
-     function sD(DD) {
-       var JD, FD;
-       return null !== (JD = null === (FD = (0, kD.m)(DD)) || void 0 === FD ? void 0 : FD.defaultListedVariation) && void 0 !== JD ? JD : DD
+     var pI = iI(7864),
+       rI = iI(1746),
+       mI = iI(2632);
+     const EI = new Map(Object.entries(pI.m).map((II => {
+       let [JI, iI] = II;
+       return [iI, JI]
+     })));
+ 
+     function gI(II) {
+       return (0, mI.y)(II).toFixed(1)
+     }
+ 
+     function wI(II, JI) {
+       return `camera set by ${EI.get(II[JI+1])}: heading ${`${gI(II[JI+2])} -> ${gI(II[JI+4])}`} deg, pitch ${`${gI(II[JI+3])} -> ${gI(II[JI+5])}`} deg, at ${II[JI].toFixed(1)} ms`
+     }
+     var MI = iI(42101);
+ ... (176 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/323.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/323.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3)

#### 1. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L4-L31` → after: `L4-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L4-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/323.js#L4-L16) · [Before (L4-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/323.js#L4-L31)

```diff
-   44211: (DD, JD, FD) => {
-     FD.d(JD, {
-       e: () => UD,
-       g: () => xD
-     });
-     var kD = FD(2724);
-     let sD = !1;
- 
-     function UD() {
-       sD = !0
-     }
- 
-     function xD() {
-       sD && (sD = !1, (0, kD.d)())
-     }
-   },
- ... (12 more removed lines; see GitHub link above)
+   42138: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       PartyStripFigures: () => hI
+     });
+     var pI = iI(66),
+       rI = iI(7271),
+       mI = iI(39196),
+       EI = iI(42143),
+       gI = iI(42162),
+       wI = iI(7257),
+       MI = iI(41604),
+       uI = iI(41613),
+       xI = iI(7267);
```

#### 2. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L34-L110` → after: `L19-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L19-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/323.js#L19-L132) · [Before (L34-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/323.js#L34-L110)

```diff
-       if (kD === DD) return !1;
-       kD = DD;
-       for (const JD of sD) JD();
-       return !0
-     }
- 
-     function dD(DD) {
-       sD.push(DD)
-     }
-   },
-   44195: (DD, JD, FD) => {
-     FD.d(JD, {
-       c: () => xD,
-       g: () => UD,
-       i: () => dD
-     });
- ... (61 more removed lines; see GitHub link above)
+       return (0, MI.e)(II)
+     }
+     class eI {
+       constructor(II, JI, iI) {
+         this.container = II, this.onDone = iI, this.keys = void 0, this.shownSince = new Map, this.frame = 0, this.cancelFrame = void 0, this.timeoutIds = [], this.drawnSeen = !1, this.stopped = !1, this.Tx = () => {
+           this.frame++;
+           let II = !1,
+             JI = 0;
+           if (this.keys.forEach(((iI, pI) => {
+               var rI;
+               if (void 0 !== xI.e.current().still(iI)) return;
+               JI++;
+               const mI = function(II, JI, iI) {
+                 const pI = II.getBoundingClientRect(),
+                   rI = pI.left + JI * pI.width / iI,
+                   mI = pI.left + (JI + 1) * pI.width / iI,
+ ... (98 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L112-L280` → after: `L134-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L134-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/323.js#L134-L155) · [Before (L112-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/323.js#L112-L280)

```diff
-       return JD + FD + kD + sD + UD + xD + dD + uD + pD
-     }
- 
-     function dD() {
-       const DD = (0, sD.h)();
-       return !0 === (null === DD || void 0 === DD ? void 0 : DD.isCoreRunning) ? function(DD) {
-         const JD = UD(DD);
-         if (null === JD) return [];
-         const {
-           terrainOpaque: FD,
-           terrainTransparent: kD,
-           terrainPack: sD,
-           earthSky: dD,
-           skyMeshes: uD,
-           regular: pD,
-           thin: zD,
- ... (153 more removed lines; see GitHub link above)
+       const uI = (0, pI.useRef)(null),
+         xI = (0, pI.useRef)(iI);
+       xI.current = iI;
+       const kI = (0, pI.useRef)(!1),
+         PI = (0, pI.useRef)(null),
+         DI = JI.map((II => Object.entries((0, rI.k)(II.cosmetics)))),
+         LI = JSON.stringify(DI),
+         XI = (0, pI.useMemo)((() => {
+           const II = DI.map(((II, JI) => ({
+             cosmetics: II,
+             size: 0 === JI ? wI.e : wI.h,
+             fn: null,
+             animation: EI.j,
+             lift: wI.d
+           })));
+           return {
+ ... (6 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L282-L303` → after: `L157-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L157-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/323.js#L157-L164) · [Before (L282-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/323.js#L282-L303)

```diff
-         }
-         for (const kD of DD.uF) {
-           const DD = this.members.get(kD);
-           var FD;
-           if (DD) this.members.delete(kD), JD.removed.push({
-             playerId: kD,
-             name: null !== (FD = DD.name) && void 0 !== FD ? FD : void 0
-           })
-         }
-         return JD
-       }
-       has(DD) {
-         return this.members.has(DD)
-       }
-       ids() {
-         return [...this.members.keys()]
- ... (6 more removed lines; see GitHub link above)
+         }), [LI]),
+         hI = void 0 !== MI,
+         ZI = HI(JI, !hI),
+         KI = (0, pI.useMemo)((() => void 0 === ZI ? XI : {
+           ...XI,
+           emotes: ZI
+         }), [XI, ZI]);
+       return (0, gI.d)(uI, mI.c, KI), (0, pI.useEffect)((() => {
```

#### 5. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L305-L385` → after: `L166-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L166-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/323.js#L166-L175) · [Before (L305-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/323.js#L305-L385)

```diff
-         return null === (JD = this.members.get(DD)) || void 0 === JD ? void 0 : JD.settings
-       }
-       getSetting(DD, JD) {
-         var FD;
-         return null === (FD = this.members.get(DD)) || void 0 === FD ? void 0 : FD.settings[JD]
-       }
-       clear() {
-         this.members.clear()
-       }
-     };
-     let pD = {};
- 
-     function zD(DD) {
-       return pD[DD]
-     }
-     const jD = new sD.c;
- ... (65 more removed lines; see GitHub link above)
+         kI.current = !1, null === (II = xI.current) || void 0 === II || II.call(xI, !1)
+       }), [XI]), (0, pI.useEffect)((() => {
+         if (!hI) return;
+         const II = new eI(uI.current, JI, MI);
+         return kI.current && II.drawn(), PI.current = II, () => {
+           II.stop(), PI.current = null
+         }
+       }), [hI, LI]), (0, qI.jsx)("div", {
+         className: "PartyStripFigures",
+         ref: uI
```

#### 6. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L389` → after: `L179-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L179-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/323.js#L179-L263) · [Before (L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/323.js#L389)

```diff
-   44184: (DD, JD, FD) => {
+   42162: (II, JI, iI) => {
+     iI.d(JI, {
+       d: () => mI
+     });
+     var pI = iI(66),
+       rI = iI(5779);
+ 
+     function mI(II, JI, iI) {
+       const mI = (0, pI.useRef)(null),
+         {
+           width: EI,
+           height: gI
+         } = (0, rI.c)(II);
+       (0, pI.useEffect)((() => {
+         const iI = JI(II.current);
+         return mI.current = iI, () => {
+ ... (69 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L392-L406` → after: `L266-L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L266-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/323.js#L266-L272) · [Before (L392-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/323.js#L392-L406)

```diff
-       f: () => rD,
-       h: () => iD,
-       i: () => mD
-     });
-     var kD = FD(1517),
-       sD = FD(715),
-       UD = FD(105),
-       xD = FD(7546),
-       dD = FD(43822),
-       uD = FD(43848),
-       pD = FD(41551),
-       zD = FD(44175),
-       jD = FD(44158),
-       tD = FD(43855),
-       eD = FD(43873);
+       e: () => mI
+     });
+     const pI = new WeakMap;
+ 
+     function rI(II, JI) {
+       return pI.set(II, JI), II
+     }
```

#### 8. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L451-L617` → after: `L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/323.js#L276) · [Before (L451-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/323.js#L451-L617)

```diff
-       return jD.h.has(DD) ? null === (FD = jD.h.getSettings(DD)) || void 0 === FD ? void 0 : FD[JD] : (0, zD.c)(DD, JD)
-     }
- 
-     function SD(DD) {
-       var JD, FD, xD, dD, zD;
-       let {
-         eId: tD,
-         name: eD,
-         colour: yD,
-         lifeformType: hD
-       } = DD;
-       if (void 0 === tD || null === tD || "" === tD) {
-         const DD = eD || null;
-         return {
-           id: null,
-           shownName: DD,
- ... (151 more removed lines; see GitHub link above)
+       return null !== (JI = pI.get(II)) && void 0 !== JI ? JI : null
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/324.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/324.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2)

#### 1. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L4` → after: `L4-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L4-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/324.js#L4-L69) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/324.js#L4)

```diff
-   41951: (DD, JD, FD) => {
+   56131: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       PostMatchWinners: () => eI
+     });
+     var pI = iI(66),
+       rI = iI(1427),
+       mI = iI.n(rI),
+       EI = iI(39196),
+       gI = iI(42143),
+       wI = iI(42162),
+       MI = iI(2734),
+       uI = iI(42465),
+       xI = iI(42468),
+       kI = iI(1453);
+     const eI = (0, pI.memo)((function(II) {
+       var JI, iI;
+ ... (50 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L6-L7` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/324.js#L71) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/324.js#L6-L7)

```diff
-       c: () => zD,
-       g: () => uD
+       d: () => mI
```

#### 3. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L9-L13` → after: `L73-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L73-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/324.js#L73-L74) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/324.js#L9-L13)

```diff
-     var kD = FD(1902),
-       sD = FD(2742),
-       UD = FD(2711);
-     const xD = 1e4;
-     let dD = 0;
+     var pI = iI(66),
+       rI = iI(5779);
```

#### 4. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L15-L80` → after: `L76-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L76-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/324.js#L76-L85) · [Before (L15-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/324.js#L15-L80)

```diff
-     function uD(DD) {
-       const JD = ++dD;
-       return new Promise((FD => {
-         const dD = JD => {
-             uD(), clearTimeout(pD), !1 === (null === JD || void 0 === JD ? void 0 : JD.ok) && (0, kD.reportAnalyticsClick)({
-               id: "lobby_manage.refused",
-               value: DD.type
-             }), FD(JD)
-           },
-           uD = sD.e.subscribe("lobbyManage", (DD => {
-             const FD = function(DD, JD) {
-               var FD;
-               return null !== (FD = null === DD || void 0 === DD ? void 0 : DD.results.find((DD => DD.requestId === JD))) && void 0 !== FD ? FD : null
-             }(DD, JD);
-             null !== FD && dD(FD)
-           })),
- ... (50 more removed lines; see GitHub link above)
+     function mI(II, JI, iI) {
+       const mI = (0, pI.useRef)(null),
+         {
+           width: EI,
+           height: gI
+         } = (0, rI.c)(II);
+       (0, pI.useEffect)((() => {
+         const iI = JI(II.current);
+         return mI.current = iI, () => {
+           iI.close(), mI.current = null
```

#### 5. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L82-L93` → after: `L87-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L87-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/324.js#L87-L91) · [Before (L82-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/324.js#L82-L93)

```diff
-         return DD
-       }
-       statusOf(DD, JD) {
-         const FD = this.statuses.get(DD);
-         return !FD || FD.until <= JD ? null : {
-           ok: FD.ok,
-           text: FD.text
-         }
-       }
-       isPending(DD) {
-         return this.pending.has(DD)
-       }
+       }), [II, JI]), (0, pI.useEffect)((() => {
+         EI <= 0 || gI <= 0 || mI.current.resize(EI, gI)
+       }), [EI, gI]), (0, pI.useEffect)((() => {
+         mI.current.show(iI)
+       }), [iI])
```

#### 6. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L96` → after: `L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/324.js#L94) · [Before (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/324.js#L96)

```diff
-   41959: (DD, JD, FD) => {
+   42143: (II, JI, iI) => {
```

#### 7. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L98-L104` → after: `L96-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L96-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/324.js#L96-L98) · [Before (L98-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/324.js#L98-L104)

```diff
-       d: () => dD,
-       g: () => jD,
-       h: () => zD,
-       k: () => pD,
-       n: () => xD,
-       o: () => kD,
-       r: () => UD
+       e: () => kI,
+       f: () => xI,
+       j: () => wI
```

#### 8. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L106-L113` → after: `L100-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/324.js#L100-L101) · [Before (L106-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/324.js#L106-L113)

```diff
-     const kD = 2;
- 
-     function sD(DD, JD, FD) {
-       const kD = DD.filter((DD => DD.name !== JD)),
-         sD = kD.filter((DD => "none" === DD.role)).sort(((DD, JD) => JD.at - DD.at)),
-         UD = kD.filter((DD => "none" !== DD.role)).sort(((DD, JD) => FD.indexOf(DD.role) - FD.indexOf(JD.role) || JD.at - DD.at));
-       return [...DD.some((DD => DD.name === JD)) && null !== JD ? [JD] : [], ...[...sD, ...UD].map((DD => DD.name))]
-     }
+     var pI = iI(42152),
+       rI = iI(42145);
```

#### 9. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L116-L122` → after: `L104-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L104-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/324.js#L104-L111) · [Before (L116-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/324.js#L116-L122)

```diff
-       const FD = DD.banned.map((DD => DD.name)),
-         kD = new Set(FD);
-       return {
-         here: sD(DD.here, JD, DD.roles.map((DD => DD.role))),
-         away: DD.away.filter((DD => !kD.has(DD.name))).map((DD => DD.name)),
-         banned: FD
-       }
+       let [iI, pI, rI] = II;
+       return [0, .5, 1].map((II => ({
+         timeFraction: II,
+         rotation: {
+           ci: "catmull-rom-spline",
+           point: [iI, pI, rI + (.5 === II ? JI : 0)]
+         }
+       })))
```

#### 10. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L134-L496` → after: `L116-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L116-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/324.js#L116-L141) · [Before (L134-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/324.js#L134-L496)

```diff
-         here: xD("here"),
-         away: xD("away"),
-         banned: xD("banned")
-       }
-     }
- 
-     function dD(DD, JD) {
-       const FD = DD.here.find((DD => DD.name === JD));
-       if (FD) return {
-         section: "here",
-         player: FD
-       };
-       const kD = DD.banned.find((DD => DD.name === JD));
-       if (kD) return {
-         section: "banned",
-         bannedAt: kD.at
- ... (347 more removed lines; see GitHub link above)
+         Hi: 3200,
+         loop: !0,
+         Zi: {
+           Root: {
+             timeline: [0, .5, 1].map((II => ({
+               timeFraction: II,
+               position: {
+                 ci: "catmull-rom-spline",
+                 point: [0, .5 === II ? .18 : 0, 0]
+               }
+             })))
+           },
+           HeadMesh: {
+             timeline: [0, .25, .75, 1].map((II => ({
+               timeFraction: II,
+               rotation: {
+ ... (10 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L560-L603` → after: `L160-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L160-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/324.js#L160-L161) · [Before (L560-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/324.js#L560-L603)

```diff
-     function tD(DD) {
-       let {
-         player: JD,
-         isFriend: FD = !1,
-         status: kD,
-         showLocation: uD = void 0 === kD,
-         Yj: jD,
-         onSendFriendRequest: tD,
-         actions: eD,
-         zIndex: yD
-       } = DD;
-       const {
-         t: hD
-       } = (0, sD.I)();
-       let rD = kD;
-       null !== jD && void 0 !== jD && jD.on && (rD = (0, zD.jsxs)(zD.Fragment, {
- ... (28 more removed lines; see GitHub link above)
+     function rI(II, JI) {
+       return pI.set(II, JI), II
```

#### 12. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L607-L818` → after: `L165-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L165-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/324.js#L165-L166) · [Before (L607-L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/324.js#L607-L818)

```diff
-       let {
-         row: JD,
-         Yj: FD,
-         canInvite: kD,
-         invited: UD,
-         onInvite: xD,
-         zIndex: dD
-       } = DD;
-       const {
-         t: pD
-       } = (0, sD.I)(), jD = "online" === JD.place ? uD.h : uD.l;
-       return (0, zD.jsx)(tD, {
-         player: JD.friend,
-         isFriend: !0,
-         status: "here" === JD.place ? pD("worldSocial:inThisWorld") : void 0,
-         showLocation: !0,
- ... (196 more removed lines; see GitHub link above)
+       var JI;
+       return null !== (JI = pI.get(II)) && void 0 !== JI ? JI : null
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/325.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/325.js` (39 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5)

#### 1. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L4-L6` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/325.js#L4-L8) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/325.js#L4-L6)

```diff
-   43093: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       default: () => pJ
+   42155: (II, JI, iI) => {
+     iI.d(JI, {
+       d: () => gI,
+       h: () => EI,
+       j: () => rI
```

#### 2. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L8-L55` → after: `L10-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L10-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/325.js#L10-L15) · [Before (L8-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/325.js#L8-L55)

```diff
-     FD(9234);
-     var kD = FD(66),
-       sD = FD(43101),
-       UD = FD(43382),
-       xD = FD(43510),
-       dD = FD(43555),
-       uD = FD(43565),
-       pD = FD(43680),
-       zD = FD(43682),
-       jD = FD(43276),
-       tD = FD(43340),
-       eD = FD(43691),
-       yD = FD(43704),
-       hD = FD(43721);
- 
-     function rD(DD) {
- ... (32 more removed lines; see GitHub link above)
+     const pI = 1024,
+       rI = 16,
+       mI = 36e4;
+     class EI {
+       constructor(II) {
+         this.boneCount = II, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * II), this.position = new Float64Array(3 * II), this.scale = new Float64Array(3 * II).fill(1), this.touched = new Uint8Arra … [truncated]
```

#### 3. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L57-L71` → after: `L17-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L17-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/325.js#L17-L25) · [Before (L57-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/325.js#L57-L71)

```diff
-       const GD = [sD / 2, UD / 2, xD / 2],
-         BD = rD.reduce(((DD, JD, FD) => DD.concat(JD * GD[FD % 3])), []),
-         LD = 0 === DD.sideOrientation ? 0 : DD.sideOrientation || yD.c.DEFAULTSIDE,
-         SD = DD.faceUV || new Array(6),
-         fD = DD.faceColors,
-         nD = [];
-       for (let yD = 0; yD < 6; yD++) void 0 === SD[yD] && (SD[yD] = new jD.m(0, 0, 1, 1)), fD && void 0 === fD[yD] && (fD[yD] = new tD.h(1, 1, 1, 1));
-       for (let jD = 0; jD < 6; jD++)
-         if (kD.push(SD[jD].z, hD.c ? 1 - SD[jD].w : SD[jD].w), kD.push(SD[jD].x, hD.c ? 1 - SD[jD].w : SD[jD].w), kD.push(SD[jD].x, hD.c ? 1 - SD[jD].y : SD[jD].y), kD.push(SD[jD].z, hD.c ? 1 - SD[jD].y : SD[jD].y), fD)
-           for (let DD = 0; DD < 4; DD++) nD.push(fD[jD].r, fD[jD].g, fD[jD].b, fD[jD].a);
-       yD.c._ComputeSides(LD, BD, JD, FD, kD, DD.frontUVs, DD.backUVs);
-       const qD = new yD.c;
-       if (qD.indices = JD, qD.positions = BD, qD.normals = FD, qD.uvs = kD, fD) {
-         const DD = LD === yD.c.DOUBLESIDE ? nD.concat(nD) : nD;
-         qD.colors = DD
+       clampToLimits() {
+         for (let II = 0; II < this.boneCount; II++)
+           if (0 !== this.touched[II])
+             for (let JI = 3 * II; JI < 3 * II + 3; JI++) {
+               const II = this.rotation[JI],
+                 iI = this.position[JI],
+                 EI = this.scale[JI];
+               II >= -36e4 && II <= mI || (this.rotation[JI] = wI(II, mI)), iI >= -1024 && iI <= pI || (this.position[JI] = wI(iI, pI)), EI >= -rI && EI <= rI || (this.scale[JI] = wI(EI, rI, 1))
+             }
```

#### 4. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L73-L118` → after: `L27-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L27-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/325.js#L27-L31) · [Before (L73-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/325.js#L73-L118)

```diff
-       return qD
-     }
- 
-     function GD(DD) {
-       let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-         FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const kD = new eD.b(DD, FD);
-       JD.sideOrientation = eD.b._GetDefaultSideOrientation(JD.sideOrientation), kD._originalBuilderSideOrientation = JD.sideOrientation;
-       return rD(JD).applyToMesh(kD, JD.updatable), kD
-     }
-     let BD = !1;
-     BD || (BD = !0, yD.c.CreateBox = rD, eD.b.CreateBox = function(DD, JD) {
-       return GD(DD, {
-         size: JD,
-         sideOrientation: arguments.length > 4 ? arguments[4] : void 0,
-         updatable: arguments.length > 3 ? arguments[3] : void 0
- ... (30 more removed lines; see GitHub link above)
+       reset() {
+         for (let II = 0; II < this.boneCount; II++)
+           if (0 !== this.touched[II]) {
+             this.touched[II] = 0;
+             for (let JI = 3 * II; JI < 3 * II + 3; JI++) this.rotation[JI] = 0, this.position[JI] = 0, this.scale[JI] = 1
```

#### 5. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L126-L142` → after: `L35-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L35-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/325.js#L35-L37) · [Before (L126-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/325.js#L126-L142)

```diff
- 
-     function qD(DD) {
-       const JD = DD.dashSize || 3,
-         FD = DD.gapSize || 1,
-         kD = DD.dashNb || 200,
-         sD = DD.points,
-         UD = [],
-         xD = [],
-         dD = jD.l.Zero();
-       let uD, pD, zD, tD = 0,
-         eD = 0;
-       for (zD = 0; zD < sD.length - 1; zD++) sD[zD + 1].subtractToRef(sD[zD], dD), tD += dD.length();
-       const hD = tD / kD,
-         rD = JD * hD / (JD + FD);
-       for (zD = 0; zD < sD.length - 1; zD++) {
-         sD[zD + 1].subtractToRef(sD[zD], dD), uD = Math.floor(dD.length() / hD), dD.normalize();
- ... (1 more removed lines; see GitHub link above)
+     class gI {
+       constructor(II) {
+         this.rotation = void 0, this.position = void 0, this.scaleDelta = void 0, this.boneWeight = void 0, this.touched = void 0, this.overrides = void 0, this.touchedBones = void 0, this.touchedCount = 0, this.rotation = new Float64Array(3 * II), this.position = new Float64Arra … [truncated]
```

#### 6. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L144-L161` → after: `L39-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L39-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/325.js#L39-L54) · [Before (L144-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/325.js#L144-L161)

```diff
-       const GD = new yD.c;
-       return GD.positions = UD, GD.indices = xD, GD
-     }
- 
-     function ID(DD, JD) {
-       let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const kD = JD.instance,
-         sD = JD.lines,
-         UD = JD.colors;
-       if (kD) {
-         const DD = kD.getVerticesData(SD.k.PositionKind);
-         let JD, FD;
-         UD && (JD = kD.getVerticesData(SD.k.ColorKind));
-         let xD = 0,
-           dD = 0;
-         for (let kD = 0; kD < sD.length; kD++) {
- ... (2 more removed lines; see GitHub link above)
+       touch(II, JI, iI) {
+         0 === this.touched[II] && (this.touched[II] = 1, this.touchedBones[this.touchedCount++] = II), this.boneWeight[II] += JI, iI && (this.overrides[II] = 1)
+       }
+       applyTo(II, JI, iI) {
+         let pI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         for (let rI = 0; rI < this.touchedCount; rI++) {
+           const mI = this.touchedBones[rI],
+             EI = this.boneWeight[mI];
+           if (iI || 1 === this.overrides[mI]) {
+             const iI = JI * Math.min(1, EI);
+             for (let JI = 3 * mI; JI < 3 * mI + 3; JI++) II.rotation[JI] += (this.rotation[JI] / EI - II.rotation[JI]) * iI, II.position[JI] += (this.position[JI] / EI - II.position[JI]) * iI, II.scale[JI] += (1 + this.scaleDelta[JI] / EI - II.scale[JI]) * iI
+           } else {
+             const iI = pI && EI > 1 ? JI / EI : JI;
+             for (let JI = 3 * mI; JI < 3 * mI + 3; JI++) II.rotation[JI] += this.rotation[JI] * iI, II.position[JI] += this.position[JI] * iI, II.scale[JI] *= 1 + this.scaleDelta[JI] * iI
+           }
+           II.touched[mI] = 1
```

#### 7. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L165-L180` → after: `L57-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L57-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/325.js#L57-L64) · [Before (L165-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/325.js#L165-L180)

```diff
-       const xD = !!UD,
-         dD = new LD.d(DD, FD, null, void 0, void 0, xD, JD.useVertexAlpha, JD.material);
-       return nD(JD).applyToMesh(dD, JD.updatable), dD
-     }
- 
-     function cD(DD, JD) {
-       let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const kD = JD.colors ? [JD.colors] : null;
-       return ID(DD, {
-         lines: [JD.points],
-         updatable: JD.updatable,
-         instance: JD.instance,
-         colors: kD,
-         useVertexAlpha: JD.useVertexAlpha,
-         material: JD.material
-       }, FD)
+       clear() {
+         for (let II = 0; II < this.touchedCount; II++) {
+           const JI = this.touchedBones[II];
+           this.touched[JI] = 0, this.overrides[JI] = 0, this.boneWeight[JI] = 0;
+           for (let II = 3 * JI; II < 3 * JI + 3; II++) this.rotation[II] = 0, this.position[II] = 0, this.scaleDelta[II] = 0
+         }
+         this.touchedCount = 0
+       }
```

#### 8. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L184-L206` → after: `L68-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/325.js#L68-L69) · [Before (L184-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/325.js#L184-L206)

```diff
-       let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const kD = JD.points,
-         sD = JD.instance,
-         UD = JD.gapSize || 1,
-         xD = JD.dashSize || 3;
-       if (sD) {
-         const DD = DD => {
-           const JD = jD.l.Zero(),
-             FD = DD.length / 6;
-           let UD, xD, dD, uD, pD = 0,
-             zD = 0;
-           for (dD = 0; dD < kD.length - 1; dD++) kD[dD + 1].subtractToRef(kD[dD], JD), pD += JD.length();
-           const tD = pD / FD,
-             eD = sD._creationDataStorage.dashSize,
-             yD = eD * tD / (eD + sD._creationDataStorage.gapSize);
-           for (dD = 0; dD < kD.length - 1; dD++)
- ... (7 more removed lines; see GitHub link above)
+       let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       return Number.isNaN(II) ? iI : Math.min(JI, Math.max(-JI, II))
```

#### 9. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L208-L223` → after: `L71-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L71-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/325.js#L71-L75) · [Before (L208-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/325.js#L208-L223)

```diff
-     let ZD = !1;
-     ZD || (ZD = !0, yD.c.CreateLineSystem = nD, yD.c.CreateDashedLines = qD, eD.b.CreateLines = function(DD, JD) {
-       return cD(DD, {
-         points: JD,
-         updatable: arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-         instance: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
-       }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
-     }, eD.b.CreateDashedLines = function(DD, JD, FD, kD, sD) {
-       return CD(DD, {
-         points: JD,
-         dashSize: FD,
-         gapSize: kD,
-         dashNb: sD,
-         updatable: arguments.length > 6 ? arguments[6] : void 0,
-         instance: arguments.length > 7 ? arguments[7] : void 0
-       }, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null)
+   },
+   42152: (II, JI, iI) => {
+     iI.d(JI, {
+       e: () => wI,
+       h: () => gI
```

#### 10. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L225-L273` → after: `L77-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L77-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/325.js#L77-L80) · [Before (L225-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/325.js#L225-L273)

```diff
-     FD(43745);
-     var VD = FD(409),
-       bD = FD(870),
-       TD = FD(1447),
-       iD = FD(18),
-       mD = FD(5516),
-       KD = FD(1862),
-       ED = FD(1788),
-       YD = FD(9225),
-       MD = FD(9242),
-       ND = FD(43754),
-       aD = FD(42161),
-       RD = FD(1349);
-     const HD = 1.2,
-       oD = .2,
-       gD = new Set(["Escape", "KeyG"]),
- ... (33 more removed lines; see GitHub link above)
+     var pI = iI(42159),
+       rI = iI(468),
+       mI = iI(2632),
+       EI = iI(42155);
```

#### 11. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L276-L456` → after: `L83-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L83-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/325.js#L83-L111) · [Before (L276-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/325.js#L276-L456)

```diff
-       let {
-         heatmap: JD,
-         scale: FD,
-         fullyOpaqueFrom: jD,
-         bounds: tD,
-         fitBounds: eD,
-         schematic: yD,
-         controls: hD,
-         onStepTime: rD,
-         onShowAllTime: BD,
-         onTogglePlaying: LD,
-         getReadout: SD = null
-       } = DD;
-       const {
-         t: fD
-       } = (0, TD.I)(), {
- ... (165 more removed lines; see GitHub link above)
+       if ("Hi" in II) return nI.createAnimationScript(II);
+       return new uI(II).createAnimationScript()
+     }
+ 
+     function wI(II, JI, iI, rI) {
+       const mI = II.Hi <= 0 ? 1 : JI + iI * Math.max(0, rI) / II.Hi;
+       return II.qi === pI.j.LoopOnLastFrame ? mI % 1 : II.qi === pI.j.NoLoop && mI >= 1 ? null : Math.min(1, mI)
+     }
+     class MI {
+       createAnimationScript(II) {
+         const {
+           Hi: JI,
+           loop: iI,
+           Zi: pI
+         } = II;
+         return {
+ ... (13 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L458-L462` → after: `L113-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L113-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/325.js#L113-L120) · [Before (L458-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/325.js#L458-L462)

```diff
-         return CD.current = JD, JD.engine.runRenderLoop((() => {
-           const DD = JD.camera;
-           DD.fov !== JD.targetFieldOfView && (DD.fov += (JD.targetFieldOfView - DD.fov) * (DD.fov > JD.targetFieldOfView ? .3 : .2), Math.abs(JD.targetFieldOfView - DD.fov) < 5e-4 && (DD.fov = JD.targetFieldOfView), JD.needsRender = !0), JD.needsRender && (JD.OF.render(), JD.need … [truncated]
-         })), () => {
-           CD.current = null, JD.engine.dispose()
+         throw new Error(`Invalid loop mode schema: ${II}`)
+       }
+       createNodeSkeletonAnimationScript(II) {
+         if (null === II) return null;
+         const JI = {};
+         for (const iI in II) {
+           const pI = II[iI];
+           JI[iI] = this.createNodeAnimationScript(pI)
```

#### 13. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L464-L487` → after: `L122-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L122-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/325.js#L122-L131) · [Before (L464-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/325.js#L464-L487)

```diff
-       }), []), (0, kD.useEffect)((() => {
-         const DD = cD.current;
-         if (!DD) return;
-         const JD = () => {
-             UJ.current = !1, FJ(document.pointerLockElement === DD)
-           },
-           FD = () => {
-             UJ.current && (UJ.current = !1, sJ(!1))
-           },
-           kD = JD => {
-             const FD = !aJ.current.canLock && document.activeElement === DD && 0 !== (1 & JD.buttons);
-             if (document.pointerLockElement !== DD && !FD) return;
-             const kD = aJ.current.mouseSensitivity * aD.e;
-             ZJ((DD => function(DD, JD, FD) {
-               const kD = 2 * Math.PI;
-               return {
- ... (8 more removed lines; see GitHub link above)
+         return JI
+       }
+       createNodeAnimationScript(II) {
+         const {
+           timeline: JI
+         } = II, iI = JI.filter((II => Number.isFinite(II.timeFraction)));
+         return iI.sort(((II, JI) => II.timeFraction - JI.timeFraction)), {
+           rotation: this.createTimelineFromKeyframes(iI, "rotation", eI),
+           position: this.createTimelineFromKeyframes(iI, "position", DI),
+           scale: this.createTimelineFromKeyframes(iI, "scale", DI, XI)
```

#### 14. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L489-L632` → after: `L133-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L133-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/325.js#L133-L141) · [Before (L489-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/325.js#L489-L632)

```diff
-       }), []), (0, kD.useEffect)((() => {
-         const DD = CD.current;
-         null !== DD && 0 !== ZD.width && 0 !== ZD.height && (DD.engine.resize(), DD.needsRender = !0)
-       }), [ZD.width, ZD.height]), (0, kD.useEffect)((() => {
-         const DD = CD.current;
-         null !== DD && (DD.targetFieldOfView = KJ * (SJ ? oD : 1))
-       }), [KJ, SJ]), (0, kD.useEffect)((() => {
-         const DD = CD.current;
-         null !== DD && function(DD, JD, FD, kD) {
-           const sD = [],
-             UD = [],
-             xD = [],
-             dD = [];
-           for (let uD = 0; uD < JD.count; uD++) {
-             const DD = JD.values[uD],
-               pD = (0, YD.w)(DD, FD, kD);
- ... (128 more removed lines; see GitHub link above)
+       }
+       createTimelineFromKeyframes(II, JI, iI) {
+         let pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : II => II;
+         const rI = [];
+         for (const MI of II) {
+           const II = MI[JI];
+           if (II) {
+             const JI = this.createAnimationFrameWithoutPrecomputes(MI.timeFraction, II, pI);
+             xI(JI) && rI.push(JI)
```

#### 15. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L634-L654` → after: `L143-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L143-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/325.js#L143-L175) · [Before (L634-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/325.js#L634-L654)

```diff
-         }), null !== RJ && (0, RD.jsx)("div", {
-           className: "StudioHeatmapMapReadout SmallTextLight",
-           children: null === SD ? fD("studio:heatmapBlockReadout", {
-             x: RJ.x,
-             y: RJ.y,
-             z: RJ.z,
-             count: (0, VD.N)(RJ.value)
-           }) : SD(RJ.x, RJ.y, RJ.z, RJ.value)
-         }), (0, RD.jsxs)("div", {
-           className: "StudioHeatmapMapControls",
-           children: [hD, (0, RD.jsx)(KD.X, {
-             active: null === CJ,
-             onClick: () => {
-               ZJ(null)
-             },
-             children: (0, RD.jsx)(ED.e, {
- ... (5 more removed lines; see GitHub link above)
+         }
+         const mI = [];
+         for (let MI = 0; MI < rI.length; MI++) {
+           var EI, gI, wI;
+           const II = rI[MI],
+             JI = null !== (EI = rI[MI - 1]) && void 0 !== EI ? EI : II,
+             pI = null !== (gI = rI[MI + 1]) && void 0 !== gI ? gI : II,
+             uI = null !== (wI = rI[MI + 2]) && void 0 !== wI ? wI : pI;
+           mI.push({
+             ...II,
+             ...iI(JI.post, JI.timeFraction, II.post, II.timeFraction, pI.pre, pI.timeFraction, uI.pre, uI.timeFraction)
+           })
+         }
+         return mI
+       }
+       createAnimationFrameWithoutPrecomputes(II, JI, iI) {
+ ... (17 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L656-L671` → after: `L177-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L177-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/325.js#L177-L222) · [Before (L656-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/325.js#L656-L671)

```diff
- 
-     function zJ(DD) {
-       let {
-         heading: JD,
-         pitch: FD,
-         onViewFrom: sD,
-         onTurn: UD,
-         onFlip: xD
-       } = DD;
-       const {
-         t: dD
-       } = (0, TD.I)(), uD = (0, kD.useRef)(null), pD = hJ({
-         heading: JD,
-         pitch: FD
-       }), zD = rJ(JD), jD = IJ(pD, zD), tD = sJ + UJ + 2, eD = kJ.flatMap((DD => [1, -1].map((JD => {
-         const FD = nJ(DD.direction, JD);
+     MI.LERP_MODE_SCHEMA_MAPPING = {
+       linear: pI.i.Linear,
+       "catmull-rom-spline": pI.i.CatmullRomSpline
+     };
+     class uI {
+       constructor(II) {
+         this.animationSchema = II
+       }
+       createAnimationScript() {
+         const {
+           animation_length: II,
+           loop: JI,
+           bones: iI
+         } = this.animationSchema;
+         return {
+           Hi: Math.round(1e3 * II),
+ ... (30 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L673-L678` → after: `L224-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L224-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/325.js#L224-L226) · [Before (L673-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/325.js#L673-L678)

```diff
-           ...DD,
-           sign: JD,
-           direction: FD,
-           endX: tD + qJ(FD, zD) * sJ,
-           endY: tD - qJ(FD, jD) * sJ,
-           depth: qJ(FD, pD)
+           rotation: this.createAnimationTimeline(null !== JI && void 0 !== JI ? JI : null, qI, eI, !0),
+           position: this.createAnimationTimeline(null !== iI && void 0 !== iI ? iI : null, ZI, DI, !1),
+           scale: this.createAnimationTimeline(null !== pI && void 0 !== pI ? pI : null, LI, DI, !1)
```

#### 18. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L680-L697` → after: `L228-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L228-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/325.js#L228-L250) · [Before (L680-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/325.js#L680-L697)

```diff
-       })))).sort(((DD, JD) => JD.depth - DD.depth));
-       return (0, RD.jsxs)("svg", {
-         className: "StudioHeatmap3DGizmo",
-         width: 2 * tD,
-         height: 2 * tD,
-         "aria-hidden": !0,
-         onPointerDown: DD => {
-           var JD, FD;
-           DD.currentTarget.setPointerCapture(DD.pointerId);
-           const kD = DD.target,
-             sD = kD.getAttribute("data-end");
-           uD.current = {
-             pointerId: DD.pointerId,
-             x: DD.clientX,
-             y: DD.clientY,
-             travel: 0,
- ... (2 more removed lines; see GitHub link above)
+       }
+       createAnimationTimeline(II, JI, iI, pI) {
+         if (null === II) return [];
+         (Array.isArray(II) || "number" === typeof II) && (II = {
+           "0.0": II
+         });
+         const rI = Object.entries(II).map((II => {
+           let [iI, pI] = II;
+           const rI = Number(iI) / this.animationSchema.animation_length;
+           return this.createAnimationFrameWithoutPrecomputes(rI, pI, JI)
+         })).filter(xI);
+         rI.sort(((II, JI) => II.timeFraction - JI.timeFraction)), pI && function(II) {
+           for (let JI = 1; JI < II.length; JI++) {
+             const iI = II[JI - 1].post,
+               pI = II[JI],
+               rI = KI(pI.pre),
+ ... (7 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L699-L779` → after: `L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/325.js#L252) · [Before (L699-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/325.js#L699-L779)

```diff
-         },
-         onPointerMove: DD => {
-           const JD = uD.current;
-           if (null === JD || JD.pointerId !== DD.pointerId) return;
-           const FD = DD.clientX - JD.x,
-             kD = DD.clientY - JD.y;
-           JD.x = DD.clientX, JD.y = DD.clientY, JD.travel += Math.abs(FD) + Math.abs(kD), JD.travel >= uJ && UD(FD, kD)
-         },
-         onPointerUp: DD => {
-           const JD = uD.current;
-           uD.current = null, null === JD || JD.pointerId !== DD.pointerId || JD.travel >= uJ || (null !== JD.side ? sD(JD.side) : JD.isOnMiddle && xD())
-         },
-         onPointerCancel: () => {
-           uD.current = null
-         },
-         children: [eD.map(((DD, JD) => {
- ... (65 more removed lines; see GitHub link above)
+         }(rI);
```

#### 20. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L781-L797` → after: `L254-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L254-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/325.js#L254-L263) · [Before (L781-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/325.js#L781-L797)

```diff
-         for (let kD = dD[JD] - XD; kD <= dD[JD] + XD + 1; kD++) FD.push(kD * bD.g.cj - sD[DD]);
-         return FD
-       })), yD = -sD[1], hD = [];
-       for (const pD of eD) hD.push([new zD.g(tD[0], yD, pD), new zD.g(tD[tD.length - 1], yD, pD)]);
-       for (const pD of tD) hD.push([new zD.g(pD, yD, eD[0]), new zD.g(pD, yD, eD[eD.length - 1])]);
-       const rD = ID("Heatmap3DChunkGrid", {
-         lines: hD
-       }, DD.OF);
-       rD.color = new pD.d(.45, .6, .78), rD.pM = !1, rD.isVisible = jD, DD.chunkGrid = rD, DD.chunkGridCentre = dD, DD.needsRender = !0
-     }
- 
-     function tJ(DD, JD, FD, kD) {
-       DD.YM("matrix", function(DD, JD) {
-         const FD = new Float32Array(16 * JD);
-         for (let kD = 0; kD < JD; kD++) {
-           const JD = 16 * kD;
- ... (1 more removed lines; see GitHub link above)
+         for (let MI = 0; MI < rI.length; MI++) {
+           var EI, gI, wI;
+           const II = rI[MI],
+             JI = null !== (EI = rI[MI - 1]) && void 0 !== EI ? EI : II,
+             pI = null !== (gI = rI[MI + 1]) && void 0 !== gI ? gI : II,
+             uI = null !== (wI = rI[MI + 2]) && void 0 !== wI ? wI : pI;
+           mI.push({
+             ...II,
+             ...iI(JI.post, JI.timeFraction, II.post, II.timeFraction, pI.pre, pI.timeFraction, uI.pre, uI.timeFraction)
+           })
```

#### 21. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L818-L831` → after: `L267-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L267-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/325.js#L267-L285) · [Before (L818-L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/325.js#L818-L831)

```diff
-       xD.sort(((DD, JD) => UD[JD] - UD[DD]));
-       const dD = new Float32Array(3 * FD.count),
-         uD = new Float32Array(4 * FD.count);
-       xD.forEach(((DD, JD) => {
-         dD.set(FD.Se.subarray(3 * DD, 3 * DD + 3), 3 * JD), uD.set(FD.colours.subarray(4 * DD, 4 * DD + 4), 4 * JD)
-       })), tJ(DD.translucentCells, dD, uD, FD.count), DD.needsRender = !0
-     }
- 
-     function yJ(DD, JD) {
-       const FD = (FD, kD, sD) => new zD.g(0 === FD ? DD[0] : JD[0], 0 === kD ? DD[1] : JD[1], 0 === sD ? DD[2] : JD[2]),
-         kD = [];
-       for (const sD of [0, 1])
-         for (const DD of [0, 1]) kD.push([FD(0, sD, DD), FD(1, sD, DD)], [FD(sD, 0, DD), FD(sD, 1, DD)], [FD(sD, DD, 0), FD(sD, DD, 1)]);
-       return kD
+       createAnimationFrameWithoutPrecomputes(II, JI, iI) {
+         let pI, rI, mI = null;
+         if ("object" === typeof JI && "post" in JI) {
+           var EI;
+           mI = null !== (EI = JI.lerp_mode) && void 0 !== EI ? EI : null, rI = iI(JI.post), pI = void 0 !== JI.pre ? iI(JI.pre) : rI
+         } else {
+           const II = iI(JI);
+           rI = II, pI = II
+         }
+         return {
+           timeFraction: II,
+           ci: this.createLerpMode(mI),
+           pre: pI,
+           post: rI
+         }
+       }
+ ... (3 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L835` → after: `L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/325.js#L289) · [Before (L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/325.js#L835)

```diff
-       return [Math.sin(DD.heading) * Math.cos(DD.pitch), -Math.sin(DD.pitch), Math.cos(DD.heading) * Math.cos(DD.pitch)]
+       return Number.isFinite(II.timeFraction) && kI(II.pre) && kI(II.post)
```

#### 23. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L839` → after: `L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/325.js#L293) · [Before (L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/325.js#L839)

```diff
-       return [Math.cos(DD), 0, -Math.sin(DD)]
+       return Number.isFinite(II[0]) && Number.isFinite(II[1]) && Number.isFinite(II[2])
```

#### 24. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L842-L860` → after: `L296-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L296-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/325.js#L296-L301) · [Before (L842-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/325.js#L842-L860)

```diff
-     function GJ(DD, JD, FD) {
-       let kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
-         heading: DJ,
-         pitch: JJ
-       };
-       const sD = [DD.max[0] - DD.min[0], DD.max[1] - DD.min[1], DD.max[2] - DD.min[2]],
-         UD = hJ(kD),
-         xD = rJ(kD.heading),
-         dD = IJ(UD, xD),
-         uD = Math.tan(FD / 2),
-         pD = uD * JD;
-       let zD = 1;
-       for (const jD of [-sD[0] / 2, sD[0] / 2])
-         for (const DD of [-sD[1] / 2, sD[1] / 2])
-           for (const JD of [-sD[2] / 2, sD[2] / 2]) {
-             const FD = [jD, DD, JD],
- ... (3 more removed lines; see GitHub link above)
+     function eI(II, JI, iI, pI, rI, mI, EI, gI) {
+       const wI = mI - JI,
+         MI = mI - pI,
+         uI = gI - pI,
+         xI = [null, null, null];
+       for (let kI = 0; kI < xI.length; kI++) xI[kI] = PI(II[kI], iI[kI], rI[kI], EI[kI], wI, uI);
```

#### 25. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L862-L864` → after: `L303-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L303-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/325.js#L303-L304) · [Before (L862-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/325.js#L862-L864)

```diff
-         position: fJ([DD.min[0] + sD[0] / 2, DD.min[1] + sD[1] / 2, DD.min[2] + sD[2] / 2], nJ(UD, -zD * FJ)),
-         heading: kD.heading,
-         pitch: kD.pitch
+         ni: MI,
+         Ci: xI
```

#### 26. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L868-L872` → after: `L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/325.js#L308) · [Before (L868-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/325.js#L868-L872)

```diff
-     function BJ(DD, JD, FD) {
-       const kD = SJ(DD),
-         sD = SJ(FD),
-         UD = fJ(DD.position, nJ(JD, -1)),
-         xD = [0, 1, 2].reduce(((DD, JD) => fJ(DD, nJ(sD[JD], qJ(UD, kD[JD])))), [0, 0, 0]);
+     function PI(II, JI, iI, pI, mI, EI) {
```

#### 27. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L874-L876` → after: `L310-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L310-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/325.js#L310-L312) · [Before (L874-L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/325.js#L874-L876)

```diff
-         position: fJ(JD, xD),
-         heading: FD.heading,
-         pitch: FD.pitch
+         Ni: rI.d.computeShortestRotation(II, iI) / mI,
+         Ai: rI.d.computeShortestRotation(JI, pI) / EI,
+         delta: rI.d.computeShortestRotation(JI, iI)
```

#### 28. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L880-L881` → after: `L316-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L316-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/325.js#L316-L329) · [Before (L880-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/325.js#L880-L881)

```diff
-     function LJ(DD) {
-       return nJ(fJ(DD.min, DD.max), .5)
+     function DI(II, JI, iI, pI, rI, mI, EI, gI) {
+       const wI = mI - JI,
+         MI = mI - pI,
+         uI = gI - pI,
+         xI = [null, null, null];
+       for (let kI = 0; kI < xI.length; kI++) xI[kI] = {
+         Ni: (rI[kI] - II[kI]) / wI,
+         Ai: (EI[kI] - iI[kI]) / uI,
+         delta: rI[kI] - iI[kI]
+       };
+       return {
+         ni: MI,
+         Ci: xI
+       }
```

#### 29. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L885-L925` → after: `L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/325.js#L333) · [Before (L885-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/325.js#L885-L925)

```diff
-       const JD = hJ(DD),
-         FD = rJ(DD.heading);
-       return [JD, FD, IJ(JD, FD)]
-     }
- 
-     function fJ(DD, JD) {
-       return [DD[0] + JD[0], DD[1] + JD[1], DD[2] + JD[2]]
-     }
- 
-     function nJ(DD, JD) {
-       return [DD[0] * JD, DD[1] * JD, DD[2] * JD]
-     }
- 
-     function qJ(DD, JD) {
-       return DD[0] * JD[0] + DD[1] * JD[1] + DD[2] * JD[2]
-     }
- ... (25 more removed lines; see GitHub link above)
+       return XI("number" === typeof II ? [II, II, II] : II)
```

#### 30. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L928-L930` → after: `L336-L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L336-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/325.js#L336-L337) · [Before (L928-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/325.js#L928-L930)

```diff
-     function uD(DD, JD) {
-       const FD = JD - DD;
-       return FD - UD * Math.floor((FD + Math.PI) / UD)
+     function XI(II) {
+       return [HI(II[0]), HI(II[1]), HI(II[2])]
```

#### 31. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L934-L936` → after: `L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/325.js#L341) · [Before (L934-L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/325.js#L934-L936)

```diff
-       if (!Number.isFinite(DD)) return DD;
-       const JD = DD - UD * Math.floor(DD / UD);
-       return JD < UD ? JD : 0
+       return Number.isFinite(II) ? Math.min(EI.j, Math.max(-EI.j, II)) : II
```

#### 32. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L939-L940` → after: `L344-L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L344-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/325.js#L344-L346) · [Before (L939-L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/325.js#L939-L940)

```diff
-     function zD(DD, JD) {
-       return DD + uD(DD, JD)
+     function qI(II) {
+       const [JI, iI, pI] = II, EI = -(0, mI.l)(JI), gI = -(0, mI.l)(iI), wI = (0, mI.l)(pI), MI = rI.d.quaternionFromEulerZYX(EI, gI, wI);
+       return rI.d.eulerYXZFromQuaternion(MI)
```

#### 33. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L944` → after: `L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/325.js#L355) · [Before (L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/325.js#L944)

```diff
-       return Math.max(-kD, Math.min(kD, DD))
+       return [-II[0] * hI, II[1] * hI, II[2] * hI]
```

#### 34. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L947-L949` → after: `L358-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L358-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/325.js#L358-L360) · [Before (L947-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/325.js#L947-L949)

```diff
-     function tD(DD, JD, FD) {
-       const kD = Math.cos(JD);
-       return FD[0] = kD * Math.sin(DD), FD[1] = -Math.sin(JD), FD[2] = kD * Math.cos(DD), FD
+     function KI(II) {
+       const [JI, iI, pI] = II;
+       return [JI >= 0 ? Math.PI - JI : -Math.PI - JI, yI(iI + Math.PI), yI(pI + Math.PI)]
```

#### 35. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L952-L954` → after: `L363-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L363-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/325.js#L363-L364) · [Before (L952-L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/325.js#L952-L954)

```diff
-     function eD(DD, JD, FD, kD) {
-       const sD = Math.sqrt(DD * DD + FD * FD);
-       return sD < xD && Math.abs(JD) < xD || (sD >= xD && (kD.heading = Math.atan2(DD, FD)), kD.pitch = jD(Math.atan2(-JD, sD) + 0)), kD
+     function yI(II) {
+       return rI.d.mod(II + Math.PI, 2 * Math.PI) - Math.PI
```

#### 36. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L958-L962` → after: `L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/325.js#L368) · [Before (L958-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/325.js#L958-L962)

```diff
-       return eD(DD[0], DD[1], DD[2], JD)
-     }
- 
-     function hD(DD, JD, FD) {
-       return eD(JD[0] - DD[0], JD[1] - DD[1], JD[2] - DD[2], FD)
+       return Math.abs(rI.d.computeShortestRotation(II[0], JI[0])) + Math.abs(rI.d.computeShortestRotation(II[1], JI[1])) + Math.abs(rI.d.computeShortestRotation(II[2], JI[2]))
```

#### 37. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L965` → after: `L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/325.js#L372) · [Before (L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/325.js#L965)

```diff
-   43754: (DD, JD, FD) => {
+   42159: (II, JI, iI) => {
```

#### 38. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L967` → after: `L374-L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L374-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/325.js#L374-L377) · [Before (L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/325.js#L967)

```diff
-       c: () => xD
+       e: () => EI,
+       h: () => mI,
+       i: () => pI,
+       j: () => rI
```

#### 39. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L969-L979` → after: `L379-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L379-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/325.js#L379-L390) · [Before (L969-L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/325.js#L969-L979)

```diff
-     var kD = FD(4121),
-       sD = FD(4129);
- 
-     function UD() {
-       document.pointerLockElement && document.exitPointerLock()
-     }
- 
-     function xD() {
-       let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : UD;
-       (0, sD.s)(kD.j.PointerLock, kD.l.Releasing, 0, 0, 0), DD()
-     }
+     let pI = function(II) {
+         return II[II.Linear = 0] = "Linear", II[II.CatmullRomSpline = 1] = "CatmullRomSpline", II
+       }({}),
+       rI = function(II) {
+         return II[II.NoLoop = 0] = "NoLoop", II[II.LoopOnLastFrame = 1] = "LoopOnLastFrame", II[II.HoldOnLastFrame = 2] = "HoldOnLastFrame", II
+       }({}),
+       mI = function(II) {
+         return II[II.Movement = 0] = "Movement", II[II.Action = 1] = "Action", II[II.Emote = 2] = "Emote", II[II.Custom = 3] = "Custom", II
+       }({}),
+       EI = function(II) {
+         return II[II.Start = 0] = "Start", II[II.Stop = 1] = "Stop", II
+       }({})
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/326.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/326.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a)

#### 1. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/326.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/326.js#L4)

```diff
-   44634: (DD, JD, FD) => {
+   42173: (II, JI, iI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/326.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/326.js#L6-L7)

```diff
-       d: () => uD,
-       h: () => dD
+       settleGuestBackupConflict: () => eI
```

#### 3. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L9-L316` → after: `L8-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L8-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/326.js#L8-L34) · [Before (L9-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/326.js#L9-L316)

```diff
-     var kD = FD(4323),
-       sD = FD(1447),
-       UD = FD(41669),
-       xD = FD(1349);
- 
-     function dD(DD) {
-       return `AchievementDifficulty-${DD}`
-     }
- 
-     function uD(DD) {
-       let {
-         difficulty: JD,
-         labelShown: FD = !0
-       } = DD;
-       const {
-         t: uD
- ... (292 more removed lines; see GitHub link above)
+     var pI = iI(1222),
+       rI = iI(2603),
+       mI = iI(1696),
+       EI = iI(2542),
+       gI = iI(12),
+       wI = iI(3e3),
+       MI = iI(1574),
+       uI = iI(1161),
+       xI = iI(1488),
+       kI = iI(3019);
+     async function eI() {
+       try {
+         await EI.b;
+         const JI = await xI.userContextManager.getCurrentUserContext(),
+           iI = uI.e.heldConflict();
+         if (null === iI) return;
+ ... (11 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L318-L590` → after: `L36-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L36-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/326.js#L36-L56) · [Before (L318-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/326.js#L318-L590)

```diff
-       }
-       load() {
-         const DD = this.now();
-         this.mocked || this.fetching || null !== this.fetchedAtMs && DD - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = DD, this.fetchRarities().then((DD => {
-           this.mocked || this.set(UD(DD))
-         }), (DD => {
-           console.error("Failed to load achievement rarities", DD)
-         })).finally((() => {
-           this.fetching = !1
-         })))
-       }
-       setMock(DD) {
-         this.mocked = !0, this.set(UD(DD))
-       }
-       set(DD) {
-         this.rarities = DD;
- ... (257 more removed lines; see GitHub link above)
+         await async function(II, JI) {
+           if ("reason" in JI) {
+             var iI;
+             return "hasProgress" === JI.reason && (null === (iI = uI.e.heldConflict()) || void 0 === iI ? void 0 : iI.pageAccountId) !== II.pageAccountId ? void DI("held", II) : (await uI.e.settle(), void DI("hasProgress" === JI.reason ? "Px" : JI.reason, II))
+           }
+           if (!PI(await xI.userContextManager.getCurrentUserContext(), II)) return void DI("held", II);
+           const {
+             backup: pI
+           } = II;
+           DI("yielded", II);
+           const {
+             gameAccountReleased: rI
+           } = JI, mI = await (0, kI.h)(pI, {
+             leftKeepsGameAccount: !rI,
+             gameAccountReleased: rI
+           });
+ ... (5 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L595-L608` → after: `L61-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L61-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/326.js#L61-L65) · [Before (L595-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/326.js#L595-L608)

```diff
-       var FD, sD, UD;
-       return null !== (FD = (0, kD.b)(null !== (sD = null === (UD = DD.otherPlayer) || void 0 === UD ? void 0 : UD.secrets) && void 0 !== sD ? sD : {}, JD)) && void 0 !== FD ? FD : 0
-     }
- 
-     function rD(DD) {
-       const JD = new Map;
-       for (const {
-           definition: kD
-         }
-         of DD) {
-         var FD;
-         if (kD.hint) JD.set(kD.hint, (null !== (FD = JD.get(kD.hint)) && void 0 !== FD ? FD : 0) + 1)
-       }
-       return [...JD]
+       let {
+         whamm: iI,
+         type: mI
+       } = II;
+       return iI === JI.pageAccountId && null !== mI && (mI === pI.c.ANONYMOUS || (0, rI.d)(mI)) && !(0, gI.e)(gI.d.get("gameState"))
```

#### 6. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L612-L614` → after: `L69-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L69-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/326.js#L69-L79) · [Before (L612-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/326.js#L612-L614)

```diff
-       const FD = (0, UD.j)(JD),
-         kD = FD && DD.shown.getAchievementSet(FD.scope);
-       return kD && Object.hasOwn(kD.achievements, FD.name) ? eD(DD, kD, FD.name) : null
+       let {
+         unread: iI,
+         pageAccountId: pI,
+         backup: rI
+       } = JI;
+       (0, mI.logClientLineFromEveryPage)("guest_backup_conflict", {
+         outcome: II,
+         unread: iI ? "1" : "0",
+         page: pI,
+         backup: rI.accountId
+       })
```

#### 7. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L616-L699` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/326.js#L81) · [Before (L616-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/326.js#L616-L699)

```diff
- 
-     function BD(DD, JD) {
-       return (0, pD.e)(JD) || Object.hasOwn(DD.unlocks, JD)
-     }
- 
-     function LD(DD, JD) {
-       let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
-       return Object.keys(JD.achievements).map((FD => eD(DD, JD, FD))).filter((JD => BD(DD, JD.key) && (!(0, sD.Z)(JD.definition, FD) || null !== JD.unlockedAt)))
-     }
- 
-     function SD(DD, JD) {
-       let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now(),
-         kD = 0,
-         xD = 0,
-         dD = 0;
-       const uD = [];
- ... (68 more removed lines; see GitHub link above)
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/327.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/327.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042)

#### 1. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/327.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/327.js#L4)

```diff
-   42478: (DD, JD, FD) => {
+   44345: (II, JI, iI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L6` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/327.js#L6-L9) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/327.js#L6)

```diff
-       default: () => rD
+       reportLowDroppedToClassic: () => eI,
+       reportShaderPackCouldntRun: () => xI,
+       reportShaderPackFailedInGame: () => kI,
+       reportShaderPackSession: () => PI
```

#### 3. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L8-L17` → after: `L11-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L11-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/327.js#L11-L18) · [Before (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/327.js#L8-L17)

```diff
-     FD(42475);
-     var kD = FD(66),
-       sD = FD(1976),
-       UD = FD(1447),
-       xD = FD(1748),
-       dD = FD(1442),
-       uD = FD(7034),
-       pD = FD(1942),
-       zD = FD(1530);
-     let jD;
+     var pI = iI(765),
+       rI = iI(946),
+       mI = iI(2054),
+       EI = iI(2462),
+       gI = iI(2066),
+       wI = iI(42197),
+       MI = iI(1259),
+       uI = iI(5802);
```

#### 4. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L19-L22` → after: `L20-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/327.js#L20-L21) · [Before (L19-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/327.js#L19-L22)

```diff
-     function tD() {
-       var DD;
-       void 0 === jD && (jD = null !== (DD = window.bloxdGiftCardCode) && void 0 !== DD ? DD : null, delete window.bloxdGiftCardCode);
-       return jD
+     function xI(II) {
+       (0, EI.reportClientError)("matchmake_failed", II, pI.n[pI.n.SHADER_PACK])
```

#### 5. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L26` → after: `L25-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L25-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/327.js#L25-L34) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/327.js#L26)

```diff
-       jD = null
+       xI("shaderPack:failedToCompile"), uI.shaderPackPage.loadActivePreset().then((async II => {
+         if (null !== II && void 0 !== II && II.presetCopy) {
+           const {
+             turnOffFailedPreset: JI
+           } = await iI.e(186).then((() => iI(9891)));
+           await JI(II.presetCopy)
+         }
+       })).catch((II => {
+         console.error("Failed to turn off the shader pack preset", II)
+       }))
```

#### 6. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L32-L55` → after: `L38-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L38-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/327.js#L38-L49) · [Before (L32-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/327.js#L32-L55)

```diff
-       const {
-         t: DD
-       } = (0, UD.I)(), [JD] = (0, kD.useState)(tD);
-       return (0, kD.useEffect)((() => eD), []), (0, hD.jsxs)(uD.d, {
-         children: [(0, hD.jsxs)("main", {
-           className: "GiftCardPageBody GiftCardRedeemPage",
-           children: [(0, hD.jsx)("header", {
-             className: "GiftCardPageHeader",
-             children: (0, hD.jsx)("h1", {
-               className: "FullyFancyText",
-               children: DD("giftCard:heading")
-             })
-           }), (0, hD.jsx)(zD.e, {
-             level: 2,
-             surface: "panel",
-             className: "GiftCardRedeemPanel",
- ... (8 more removed lines; see GitHub link above)
+       xI("shaderPack:lowDroppedToClassic")
+     }
+     async function PI(II, JI) {
+       var iI;
+       const pI = null === (iI = await uI.shaderPackPage.preload()) || void 0 === iI ? void 0 : iI.listing,
+         EI = (0, wI.b)();
+       pI && null !== EI && await gI.e.reportShaderPackSession(II, {
+         packId: pI.packId,
+         sourceHash: pI.sourceHash,
+         game: (0, mI.e)(JI, rI.H, "other"),
+         playSessionId: EI,
+         visitSessionId: (0, MI.getVisitSessionId)()
```

#### 7. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L59` → after: `L53-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L53-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/327.js#L53-L108) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/327.js#L59)

```diff
-   42475: () => {}
+   42197: (II, JI, iI) => {
+     iI.d(JI, {
+       b: () => kI,
+       d: () => uI,
+       e: () => eI,
+       g: () => xI
+     });
+     var pI = iI(468),
+       rI = iI(1167),
+       mI = iI(1265),
+       EI = iI(32);
+     const gI = {
+         idStorageKey: "playSessionId",
+         lastActivityStorageKey: "playSessionLastActivityMs",
+         expiryMs: 3e5
+       },
+ ... (40 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/328.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/328.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81)

#### 1. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L4-L342` → after: `L4-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L4-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/328.js#L4-L135) · [Before (L4-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/328.js#L4-L342)

```diff
-   42601: (DD, JD, FD) => {
-     FD.d(JD, {
-       d: () => pD
-     });
-     var kD = FD(7014);
-     const sD = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"];
- 
-     function UD(DD) {
-       return new Promise(((JD, FD) => {
-         DD.onsuccess = () => {
-           JD(DD.result)
-         }, DD.onerror = () => {
-           FD(DD.error)
-         }
-       }))
-     }
- ... (323 more removed lines; see GitHub link above)
+   56046: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       CLASSIC_MAX_PLAYERS: () => WI.b,
+       DOCS_AGENT_PART_CHARS: () => sJ.d,
+       DOCS_LLMS_FULL_TXT_PATH: () => sJ.e,
+       DOCS_LLMS_TXT_PATH: () => sJ.i,
+       DOCS_LLMS_TXT_URL: () => sJ.j,
+       DOCS_SLUG_PATTERN: () => sJ.n,
+       ROOT_LLMS_TXT_PATH: () => sJ.o,
+       allGamemodeSettings: () => pI.d,
+       arcadeModeStaticConfig: () => DI.c,
+       arenaStaticConfig: () => EJ,
+       backroomsStaticConfig: () => mJ.c,
+       battleBoxStaticConfig: () => uJ,
+       bedwarsStaticConfig: () => AI.e,
+       bloxdAggregatorConfig: () => gI.d,
+ ... (116 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L344-L363` → after: `L137-L414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L137-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/328.js#L137-L414) · [Before (L344-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/328.js#L344-L363)

```diff
-     var kD = FD(42542),
-       sD = FD(1473),
-       UD = FD(42568);
-     const xD = 1024;
- 
-     function dD(DD) {
-       return 6e4 + Math.ceil(DD / 16384 * 1e3)
-     }
- 
-     function uD(DD, JD, FD) {
-       const sD = new FormData;
-       let UD = JD.byteLength + xD;
-       for (const [xD, dD] of Object.entries(DD.fields)) sD.append(xD, dD), UD += (0, kD.f)(xD) + (0, kD.f)(dD);
-       return sD.append("file", new Blob([JD], {
-         type: FD
-       })), {
- ... (4 more removed lines; see GitHub link above)
+     var pI = iI(134),
+       rI = iI(42217),
+       mI = iI(1390),
+       EI = iI(1408),
+       gI = iI(1383),
+       wI = iI(1369),
+       MI = iI(1376),
+       uI = iI(1360),
+       xI = iI(1351),
+       kI = iI(145),
+       eI = iI(172),
+       PI = iI(150),
+       DI = iI(155),
+       LI = iI(158),
+       XI = iI(165),
+       HI = iI(178),
+ ... (262 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L366` → after: `L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/328.js#L417) · [Before (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/328.js#L366)

```diff
-       return new UD.b(`Segment ${DD} failed with ${JD}${null===FD?"":` (${FD})`}`, JD, FD)
+       return `<${II}><h2>${(0,FJ.e)(JI)}</h2>${iI}</${II}>`
```

#### 4. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L370-L491` → after: `L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/328.js#L421) · [Before (L370-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/328.js#L370-L491)

```diff
-       if (DD < 200 || DD > 299) throw pD("POST", DD, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
-     }
- 
-     function jD(DD, JD) {
-       if ((DD < 200 || DD > 299) && (!JD || 412 !== DD)) throw pD("PUT", DD, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
-     }
-     async function tD(DD) {
-       var JD, FD;
-       if (DD.ok) return null;
-       let kD;
-       try {
-         kD = await DD.text()
-       } catch (sD) {
-         return console.warn("Session replay couldn't read storage's error answer", sD), null
-       }
-       return null !== (JD = null === (FD = /<Code>([^<]+)<\/Code>/.exec(kD)) || void 0 === FD ? void 0 : FD[1]) && void 0 !== JD ? JD : null
- ... (106 more removed lines; see GitHub link above)
+       return II.map((II => `<p>${(0,FJ.e)(II)}</p>`)).join("")
```

#### 5. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L575-L579` → after: `L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/328.js#L425) · [Before (L575-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/328.js#L575-L579)

```diff
-       const JD = (new TextEncoder).encode(DD);
-       return {
-         bytes: (0, kD.c)(JD),
-         inflatedBytes: JD.byteLength
-       }
+       return `<ul>${II.map((II=>`<li>${II}</li>`)).join("")}</ul>`
```

#### 6. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L589-L592` → after: `L428-L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L428-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/328.js#L428-L429) · [Before (L589-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/328.js#L589-L592)

```diff
-     function UD() {
-       const DD = performance.now(),
-         JD = Date.now();
-       return Math.abs(JD - (DD + sD)) > kD && (sD = JD - DD), DD + sD
+     function WJ(II) {
+       return bJ(II.map(FJ.e))
```

#### 7. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L603-L612` → after: `L432-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L432-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/328.js#L432-L437) · [Before (L603-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/328.js#L603-L612)

```diff
-     function xD() {
-       return {
-         segmentUploadUrl: `${UD.clientSideServerUrls.indexUrl}${kD.n}`,
-         manifestUrl: `${UD.clientSideServerUrls.indexUrl}${kD.i}`,
-         timeline: {
-           url: `${UD.clientSideServerUrls.indexUrl}${sD.l}`,
-           maxEvents: sD.f,
-           maxBodyBytes: sD.c
-         }
-       }
+     function GJ(II, JI) {
+       return bJ(II.similarGames.map((II => {
+         var iI, rI;
+         const mI = null !== (iI = null === (rI = NJ.e[II]) || void 0 === rI ? void 0 : rI.name) && void 0 !== iI ? iI : JI(pI.d[II].title);
+         return `<a href="${(0,FJ.e)((0,FJ.t)(II))}">${(0,FJ.e)(mI)}</a>`
+       })))
```

#### 8. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L682-L784` → after: `L440-L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L440-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/328.js#L440-L451) · [Before (L682-L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/328.js#L682-L784)

```diff
-       const FD = JSON.stringify(JD);
-       try {
-         const JD = await kD.d.fetch(DD, {
-           method: "POST",
-           headers: {
-             "Content-Type": "text/plain"
-           },
-           body: FD,
-           signal: (0, sD.t)(UD)
-         }, (0, kD.f)(FD));
-         return await async function(DD) {
-           if (!DD.ok) return 413 === DD.status ? "refused" : "retryLater";
-           const JD = await DD.json();
-           return "rejected" in JD ? (console.warn(`Session replay manifest refused: ${JD.reason}`), JD.retryable ? "retryLater" : "refused") : "uploaded"
-         }(JD)
-       } catch (xD) {
- ... (87 more removed lines; see GitHub link above)
+       const iI = (0, FJ.x)(II);
+       if (!iI) return null;
+       const pI = await (0, NJ.k)(iI),
+         rI = (0, NJ.g)(pI),
+         mI = pI.faq.map((II => {
+           let {
+             question: JI,
+             answer: iI
+           } = II;
+           return `<h3>${(0,FJ.e)(JI)}</h3><p>${(0,FJ.e)(iI)}</p>`
+         })).join("");
+       return `<main style="position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)"><article>${[`<header><h1>${(0,FJ.e)(pI.name)}</h1><p>${(0,FJ.e)(pI.description)}</p></header>`,AJ("section",rI.whatIs,VJ(pI.whatIs)),AJ("section",rI.howToPlay,VJ(pI.howToPlay)) … [truncated]
```

#### 9. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L787` → after: `L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/328.js#L457) · [Before (L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/328.js#L787)

```diff
-   42534: (DD, JD, FD) => {
+   42217: (II, JI, iI) => {
```

#### 10. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L789-L808` → after: `L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/328.js#L459) · [Before (L789-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/328.js#L789-L808)

```diff
-       c: () => sD,
-       f: () => UD,
-       i: () => xD,
-       j: () => dD,
-       l: () => kD
-     });
-     const kD = "/index/replay/timeline",
-       sD = 102400,
-       UD = 100,
-       xD = 64,
-       dD = 32768
-   },
-   42525: (DD, JD, FD) => {
-     FD.d(JD, {
-       d: () => dD,
-       f: () => uD,
- ... (4 more removed lines; see GitHub link above)
+       e: () => rI
```

#### 11. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L810-L812` → after: `L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/328.js#L461) · [Before (L810-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/328.js#L810-L812)

```diff
-     const kD = "/index/replay/segment-upload-url",
-       sD = "/index/replay/manifest";
-     const UD = 65536;
+     var pI = iI(134);
```

#### 12. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L815-L818` → after: `L464-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L464-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/328.js#L464-L465) · [Before (L815-L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/328.js#L815-L818)

```diff
-       return {
-         count: Math.ceil(DD.segmentDurationMs / DD.partDurationMs) + 1,
-         maxBytes: Math.ceil(1.5 * DD.bitrate / 8 * (DD.partDurationMs / 1e3)) + 32768
-       }
+       var JI, iI;
+       return null !== (JI = null === (iI = (0, pI.m)(II)) || void 0 === iI ? void 0 : iI.defaultListedVariation) && void 0 !== JI ? JI : II
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/329.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/329.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab)

#### 1. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L4-L17` → after: `L4-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L4-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/329.js#L4-L21) · [Before (L4-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/329.js#L4-L17)

```diff
-   43995: (DD, JD, FD) => {
-     FD.d(JD, {
-       A: () => mD,
-       D: () => YD,
-       F: () => ED,
-       I: () => AD,
-       M: () => RD,
-       N: () => iD,
-       P: () => ND,
-       S: () => MD,
-       T: () => TD,
-       X: () => OD,
-       _: () => lD,
-       ab: () => KD,
+   44585: (II, JI, iI) => {
+     iI.d(JI, {
+       b: () => mI,
+       f: () => EI
+     });
+     var pI = iI(2692);
+     let rI = !1;
+ 
+     function mI() {
+       rI = !0
+     }
+ 
+     function EI() {
+       rI && (rI = !1, (0, pI.e)())
+     }
+   },
+ ... (2 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L19-L35` → after: `L23-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L23-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/329.js#L23-L495) · [Before (L19-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/329.js#L19-L35)

```diff
-       h: () => oD,
-       l: () => VD,
-       n: () => XD,
-       p: () => bD,
-       r: () => aD,
-       v: () => ZD,
-       w: () => HD
-     });
-     var kD = FD(1812),
-       sD = FD(22),
-       UD = FD(1564),
-       xD = FD(4121),
-       dD = FD(7563),
-       uD = FD(7532),
-       pD = FD(6197);
-     let zD, jD = !1,
- ... (1 more removed lines; see GitHub link above)
+       i: () => EI,
+       m: () => gI
+     });
+     let pI = !1;
+     const rI = [];
+ 
+     function mI() {
+       return pI
+     }
+ 
+     function EI(II) {
+       if (pI === II) return !1;
+       pI = II;
+       for (const JI of rI) JI();
+       return !0
+     }
+ ... (457 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L38-L49` → after: `L498-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L498-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/329.js#L498-L501) · [Before (L38-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/329.js#L38-L49)

```diff
-     const hD = 1300,
-       rD = 3e3;
-     let GD = 0,
-       BD = !1,
-       LD = !1,
-       SD = 0;
-     const fD = 2;
-     let nD = !1,
-       qD = !1,
-       ID = !1;
-     const cD = new Set,
-       CD = new Set;
+ 
+     function CI(II) {
+       null === yI ? (KI.length === ZI && KI.shift(), KI.push(II)) : yI(II())
+     }
```

#### 4. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L52-L53` → after: `L504-L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L504-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/329.js#L504-L566) · [Before (L52-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/329.js#L52-L53)

```diff
-       return jD
-     }
+       nI || (nI = !0, (0, eI.g)(EI.lc.PlayerKilled, (II => {
+         const JI = (0, kI.g)(II);
+         (0, kI.b)(JI) && CI((() => PI(JI)))
+       })), (0, eI.g)(EI.lc.CustomKillfeed, (II => {
+         const JI = (0, kI.g)(II);
+         (0, kI.b)(JI) && (0, kI.b)(JI.killer) && (0, kI.b)(JI.victim) && CI((() => DI(JI)))
+       })), (0, eI.c)((() => {
+         KI = []
+       })))
+     }
+     const NI = Object.freeze([0, 0, 0]),
+       AI = [0, 0, 0],
+       VI = [0, 0, 0],
+       bI = {
+         kill: {
+           watch(II) {
+ ... (47 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L56-L404` → after: `L569-L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L569-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/329.js#L569-L617) · [Before (L56-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/329.js#L56-L404)

```diff
-       return LD
-     }
- 
-     function bD() {
-       return ID
-     }
- 
-     function TD() {
-       return (0, UD.B)() && !ID
-     }
- 
-     function iD(DD) {
-       let JD = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-       if (DD !== ID) {
-         ID = DD;
-         for (const DD of [...CD]) DD(ID);
- ... (333 more removed lines; see GitHub link above)
+       mI++
+     }
+     class gI {
+       constructor() {
+         let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => mI;
+         this.menus = II, this.lastShowMs = -1, this.blurAtMs = -1, this.focusAtMs = -1, this.lockLostAtMs = -1, this.menusSeen = void 0, this.unlisten = null, this.menusSeen = II()
+       }
+       blurred(II) {
+         this.blurAtMs = II
+       }
+       focused(II) {
+         this.focusAtMs = II
+       }
+       lockChanged(II, JI, iI) {
+         this.lockLostAtMs = !II && JI ? iI : -1, II && (this.menusSeen = this.menus())
+       }
+ ... (33 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/330.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/330.js` (58 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2)

#### 1. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/330.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/330.js#L4)

```diff
-   42615: (DD, JD, FD) => {
+   42458: (II, JI, iI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L6-L7` → after: `L6-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/330.js#L6-L12) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/330.js#L6-L7)

```diff
-       c: () => fp,
-       e: () => Qe
+       d: () => LI,
+       f: () => HI,
+       i: () => eI,
+       l: () => hI,
+       p: () => kI,
+       s: () => qI,
+       v: () => XI
```

#### 3. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L9-L131` → after: `L14-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/330.js#L14-L22) · [Before (L9-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/330.js#L9-L131)

```diff
-     const kD = "0.9.4",
-       sD = {
-         DEBUG: !1,
-         LIB_VERSION: "1.438.7",
-         LIB_NAME: "web",
-         JS_SDK_VERSION: kD
-       };
-     var UD = sD;
-     const xD = "$early_access_features",
-       dD = "$active_feature_flags",
-       uD = "$feature_flag_details",
-       pD = "$feature_flag_errors",
-       zD = "$feature_flag_evaluated_at",
-       jD = "$feature_flag_request_id",
-       tD = "$minimal_flag_called_events",
-       eD = "$enabled_feature_flags",
- ... (107 more removed lines; see GitHub link above)
+     var pI = iI(39038),
+       rI = iI(4411),
+       mI = iI(4420),
+       EI = iI(12267),
+       gI = iI(2002),
+       wI = iI(6727),
+       MI = iI(66),
+       uI = iI(88),
+       xI = iI(1453);
```

#### 4. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L133-L134` → after: `L24-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L24-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/330.js#L24-L28) · [Before (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/330.js#L133-L134)

```diff
-     function tF(DD, JD) {
-       return -1 !== DD.indexOf(JD)
+     function kI() {
+       var II;
+       return (0, gI.h)(rI.d, (0, rI.C)()), (0, xI.jsx)(xI.Fragment, {
+         children: null === (II = (0, rI.C)()) || void 0 === II ? void 0 : II.content
+       })
```

#### 5. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L145-L161` → after: `L33-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L33-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/330.js#L33-L45) · [Before (L145-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/330.js#L145-L161)

```diff
-       const FD = [];
-       return null !== (JD = JSON.stringify(DD, (function(DD, JD) {
-         if ("bigint" == typeof JD) return JD.toString();
-         if ("function" != typeof JD && "symbol" != typeof JD) {
-           if (JD instanceof Error) return {
-             name: JD.name,
-             message: JD.message,
-             stack: JD.stack
-           };
-           if (JD && "object" == typeof JD) {
-             for (; FD.length > 0 && FD[FD.length - 1] !== this;) FD.pop();
-             if (FD.includes(JD)) return "[Circular]";
-             FD.push(JD)
-           }
-           return JD
-         }
- ... (1 more removed lines; see GitHub link above)
+       let {
+         show: iI
+       } = II;
+       (0, gI.h)(rI.d, (0, rI.C)());
+       const wI = null === (JI = (0, rI.C)()) || void 0 === JI ? void 0 : JI.menu;
+       return (0, MI.useEffect)((() => {
+         var II;
+         iI || (null === wI || void 0 === wI || null === (II = wI.onClose) || void 0 === II || II.call(wI), (0, mI.q)())
+       }), [iI, wI]), (0, MI.useEffect)((() => iI ? (0, EI.g)(mI.y, mI.g) : void 0), [iI]), (0, xI.jsx)(pI.e, {
+         showing: iI,
+         globallyUniqueKey: "clientGameMenu",
+         children: null === wI || void 0 === wI ? void 0 : wI.content
+       })
```

#### 6. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L163-L188` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/330.js#L47) · [Before (L163-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/330.js#L163-L188)

```diff
-     const rF = Object.prototype,
-       GF = rF.hasOwnProperty,
-       BF = rF.toString,
-       LF = Array.isArray || function(DD) {
-         return "[object Array]" === BF.call(DD)
-       },
-       SF = DD => "function" == typeof DD,
-       fF = DD => DD === Object(DD) && !LF(DD),
-       nF = DD => {
-         if (fF(DD)) {
-           for (const JD in DD)
-             if (GF.call(DD, JD)) return !1;
-           return !0
-         }
-         return !1
-       },
- ... (10 more removed lines; see GitHub link above)
+     const PI = new Map;
```

#### 7. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L191` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/330.js#L50-L51) · [Before (L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/330.js#L191)

```diff
-       return null === DD || "object" != typeof DD
+       let JI = PI.get(II);
+       return JI || (JI = new wI.d, PI.set(II, JI)), JI
```

#### 8. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L194-L195` → after: `L54-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L54-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/330.js#L54-L65) · [Before (L194-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/330.js#L194-L195)

```diff
-     function EF(DD, JD) {
-       return {}.toString.call(DD) === `[object ${JD}]`
+     function LI(II) {
+       let {
+         placement: JI = "bottom"
+       } = II;
+       const iI = (0, MI.useRef)(null);
+       return (0, MI.useLayoutEffect)((() => DI(JI).claim(iI.current)), [JI]), (0, xI.jsx)("div", {
+         ref: iI,
+         id: `clientGameHud-${JI}`,
+         style: {
+           display: "contents"
+         }
+       })
```

#### 9. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L199-L208` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/330.js#L69) · [Before (L199-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/330.js#L199-L208)

```diff
-       switch ({}.toString.call(DD)) {
-         case "[object Error]":
-         case "[object Exception]":
-         case "[object DOMException]":
-         case "[object DOMError]":
-         case "[object WebAssembly.Exception]":
-           return !0;
-         default:
-           return NF(DD, Error)
-       }
+       return (0, wI.g)(DI(II))
```

#### 10. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L212` → after: `L73-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L73-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/330.js#L73-L78) · [Before (L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/330.js#L212)

```diff
-       return "u" > typeof Event && NF(DD, Event)
+       let {
+         children: JI,
+         placement: iI = "bottom"
+       } = II;
+       const pI = XI(iI);
+       return pI ? (0, uI.createPortal)(JI, pI) : null
```

#### 11. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L215-L220` → after: `L82-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L82-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/330.js#L82-L92) · [Before (L215-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/330.js#L215-L220)

```diff
-     function NF(DD, JD) {
-       try {
-         return DD instanceof JD
-       } catch (DD) {
-         return !1
-       }
+     function hI() {
+       const II = (0, wI.g)(qI);
+       return (0, xI.jsx)("div", {
+         className: "ClientGameTopCentre",
+         style: null === II ? void 0 : {
+           "--top-hud-floor": `${II}px`
+         },
+         children: (0, xI.jsx)(LI, {
+           placement: "topCentre"
+         })
+       })
```

#### 12. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L222-L224` → after: `L94-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L94-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/330.js#L94-L122) · [Before (L222-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/330.js#L222-L224)

```diff
-     const aF = [!0, "true", 1, "1", "yes"],
-       RF = DD => tF(aF, DD),
-       HF = [!1, "false", 0, "0", "no"];
+   },
+   42251: (II, JI, iI) => {
+     iI.d(JI, {
+       d: () => NI,
+       e: () => nI,
+       i: () => CI,
+       l: () => yI,
+       m: () => cI
+     });
+     var pI = iI(66),
+       rI = iI(1427),
+       mI = iI.n(rI),
+       EI = iI(5109),
+       gI = iI(453),
+       wI = iI(4376),
+       MI = iI(6497),
+ ... (13 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L226-L233` → after: `L124-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L124-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/330.js#L124-L129) · [Before (L226-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/330.js#L226-L233)

```diff
-     function oF(DD, JD, FD, kD, sD, UD, xD) {
-       try {
-         var dD = DD[UD](xD),
-           uD = dD.value
-       } catch (DD) {
-         return void FD(DD)
-       }
-       dD.done ? JD(uD) : Promise.resolve(uD).then(kD, sD)
+     function yI() {
+       const {
+         loadingOverlayVisible: II,
+         menuStack: JI
+       } = (0, PI.o)(["loadingOverlayVisible", "menuStack"]), iI = (0, MI.g)();
+       return II || JI.length > 0 || iI
```

#### 14. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L236-L245` → after: `L132-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L132-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/330.js#L132-L200) · [Before (L236-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/330.js#L236-L245)

```diff
-     function gF(DD) {
-       return function() {
-         var JD = this,
-           FD = arguments;
-         return new Promise((function(kD, sD) {
-           var UD = DD.apply(JD, FD);
- 
-           function xD(DD) {
-             oF(UD, kD, sD, xD, dD, "next", DD)
-           }
+     function cI(II, JI, iI) {
+       const rI = (0, pI.useRef)(iI);
+       rI.current = iI;
+       const mI = (0, pI.useRef)({
+         card: II,
+         ms: 0
+       });
+       (0, pI.useEffect)((() => {
+         if (JI || null === II) return;
+         mI.current.card !== II && (mI.current = {
+           card: II,
+           ms: 0
+         });
+         const iI = mI.current,
+           pI = performance.now(),
+           EI = setTimeout((() => {
+ ... (53 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L247-L252` → after: `L202-L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L202-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/330.js#L202-L228) · [Before (L247-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/330.js#L247-L252)

```diff
-           function dD(DD) {
-             oF(UD, kD, sD, xD, dD, "throw", DD)
-           }
-           xD(void 0)
-         }))
-       }
+     function CI() {
+       const II = (0, LI.D)();
+       return (0, ZI.jsxs)("div", {
+         className: "KeyControlDiv",
+         children: [(0, ZI.jsx)("div", {
+           className: "KeyHeader",
+           children: "Move"
+         }), II && (0, ZI.jsx)(DI.d, {
+           noaAction: "forward"
+         }), !II && (0, ZI.jsxs)(ZI.Fragment, {
+           children: [(0, ZI.jsx)("div", {
+             className: "WasdKeysTopRow",
+             children: (0, ZI.jsx)(DI.d, {
+               noaAction: "forward"
+             })
+           }), (0, ZI.jsxs)("div", {
+ ... (11 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L274-L275` → after: `L231-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L231-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/330.js#L231-L255) · [Before (L274-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/330.js#L274-L275)

```diff
-     function OF(DD, JD, FD, kD, sD) {
-       return JD > FD && (kD.warn("min cannot be greater than max."), JD = FD), VF(DD) ? DD > FD ? (kD.warn(" cannot be  greater than max: " + FD + ". Using max value instead."), FD) : JD > DD ? (kD.warn(" cannot be less than min: " + JD + ". Using min value instead."), JD) : DD : … [truncated]
+     function FI(II) {
+       let {
+         covered: JI
+       } = II;
+       const {
+         t: iI
+       } = (0, qI.D)(), pI = (0, wI.m)("useInventory");
+       return (0, ZI.jsxs)("div", {
+         className: mI()("ControlsTutorialDiv", {
+           Covered: JI
+         }),
+         children: [(0, ZI.jsx)(NI, {
+           header: iI("controller:tutorialMine"),
+           noaAction: "primary-fire"
+         }), (0, ZI.jsx)(NI, {
+           header: iI("controller:tutorialPlace"),
+ ... (9 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L477-L486` → after: `L259-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L259-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/330.js#L259-L271) · [Before (L477-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/330.js#L477-L486)

```diff
-       let JD = "";
-       for (let FD = 0; DD.length > FD; FD++) {
-         const kD = DD.charCodeAt(FD);
-         if (55296 > kD || kD > 56319) JD += 56320 > kD || kD > 57343 ? DD[FD] : "\ufffd";
-         else {
-           const kD = DD.charCodeAt(FD + 1);
-           56320 > kD || kD > 57343 ? JD += "\ufffd" : (JD += DD[FD] + DD[FD + 1], FD++)
-         }
-       }
-       return JD
+       let {
+         header: JI,
+         noaAction: iI
+       } = II;
+       return (0, ZI.jsxs)("div", {
+         className: "KeyControlDiv",
+         children: [(0, ZI.jsx)("div", {
+           className: "KeyHeader",
+           children: JI
+         }), (0, ZI.jsx)(DI.d, {
+           noaAction: iI
+         })]
+       })
```

#### 18. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L489-L497` → after: `L274-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L274-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/330.js#L274-L283) · [Before (L489-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/330.js#L489-L497)

```diff
-     function xs(DD, JD) {
-       if (!JD) return DD;
-       let FD = [];
-       try {
-         FD = Object.keys(JD)
-       } catch (DD) {
-         FD = []
-       }
-       for (const kD of FD) {
+     function AI(II) {
+       let {
+         showingMovementControls: JI
+       } = II;
+       const {
+         isTouchScreen: iI
+       } = (0, PI.o)(["isTouchScreen"]), rI = (0, LI.D)(), mI = (0, HI.d)("OpenShop"), [EI, gI] = (0, pI.useState)(!1), MI = `SeenShopControls|${(0,eI.l)("connectedGame",(II=>II.gameNameWithVariation))}`, DI = () => (!(0, LI.l)() || null !== (0, XI.c)("OpenShop")) && !kI.g.getItem … [truncated]
+         gI(!1)
+       }), 7e3));
+       (0, pI.useEffect)((() => {
```

#### 19. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L499-L502` → after: `L285-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L285-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/330.js#L285-L308) · [Before (L499-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/330.js#L499-L502)

```diff
-         try {
-           FD = JD[kD]
-         } catch (DD) {
-           FD = ss
+         const JI = uI.p.subscribe("showShopTutorial", (() => {
+           DI() && (II = qI())
+         }));
+         return () => {
+           clearTimeout(II), uI.p.unsubscribe(JI)
+         }
+       }), [JI]);
+       const hI = (0, pI.useRef)();
+       return (0, wI.i)("currencyAmounts", (II => {
+         if (DI()) {
+           let iI = !1;
+           const pI = xI.d.get("shopInfo");
+           for (const rI in pI) {
+             for (const mI in pI[rI].items) {
+               var JI;
+               const EI = pI[rI].items[mI];
+ ... (8 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L504-L508` → after: `L310-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L310-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/330.js#L310-L316) · [Before (L504-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/330.js#L504-L508)

```diff
-         Object.defineProperty(DD, kD, {
-           value: FD,
-           enumerable: !0,
-           writable: !0,
-           configurable: !0
+       })), (0, pI.useEffect)((() => () => {
+         clearTimeout(hI.current)
+       }), [JI]), !EI || rI && !mI ? null : (0, ZI.jsx)("div", {
+         className: "ControlsTutorialDiv",
+         children: iI && !rI ? null : (0, ZI.jsx)(NI, {
+           header: "Shop",
+           noaAction: "OpenShop"
```

#### 21. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L510-L511` → after: `L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/330.js#L318) · [Before (L510-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/330.js#L510-L511)

```diff
-       }
-       return DD
+       })
```

#### 22. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L513-L546` → after: `L320-L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L320-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/330.js#L320-L346) · [Before (L513-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/330.js#L513-L546)

```diff
-     Date, Date;
-     const ds = 3e5;
-     var us = class {
-       record(DD) {
-         if ("too-large" === DD.kind) return;
-         if ("retry-later" !== DD.kind) return void this.reset();
-         if (!DD.retryAfterMs) return;
-         const JD = this.isOpen(),
-           FD = Date.now(),
-           kD = Math.min(DD.retryAfterMs, ds);
-         if (!JD) return this._installedAt = FD, void(this._until = FD + kD);
-         this._until = Math.max(this._until, Math.min(FD + kD, this._installedAt + ds))
-       }
-       remainingMs() {
-         const DD = Date.now();
-         if (this._installedAt - 5e3 > DD) return this.reset(), 0;
- ... (18 more removed lines; see GitHub link above)
+   },
+   42442: (II, JI, iI) => {
+     iI.d(JI, {
+       e: () => DI,
+       f: () => PI,
+       j: () => qI,
+       k: () => XI,
+       l: () => HI,
+       n: () => LI,
+       p: () => eI
+     });
+     var pI = iI(66),
+       rI = iI(1427),
+       mI = iI.n(rI),
+       EI = iI(42437),
+       gI = iI(19),
+ ... (11 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L548-L556` → after: `L348-L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L348-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/330.js#L348-L386) · [Before (L548-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/330.js#L548-L556)

```diff
- 
-     function ts(DD, JD) {
-       const FD = new Error(JD);
-       try {
-         Object.defineProperty(FD, "name", {
-           value: DD,
-           writable: !0,
-           enumerable: !0,
-           configurable: !0
+     const PI = {
+         Crouch: "C",
+         Jump: "J",
+         Use: "U",
+         Primary: "P",
+         Attack: "A",
+         Game: "G",
+         Context: "X",
+         Zoom: "Z",
+         Drop: "D"
+       },
+       DI = (0, pI.forwardRef)((function(II, JI) {
+         let {
+           slot: iI,
+           canvasZone: rI = !1,
+           lit: EI = !1,
+ ... (23 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L558-L560` → after: `L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/330.js#L388) · [Before (L558-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/330.js#L558-L560)

```diff
-       } catch (DD) {}
-       return FD
-     }
+       }));
```

#### 25. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L562-L563` → after: `L390-L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L390-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/330.js#L390-L396) · [Before (L562-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/330.js#L562-L563)

```diff
-     function es(DD) {
-       return DD ? DD.split("#")[0] : DD
+     function LI(II, JI) {
+       (0, pI.useEffect)((() => () => {
+         JI.current && (JI.current = !1, (0, wI.z)(II, !1, {
+           isTrusted: !0,
+           timeStamp: performance.now()
+         }))
+       }), [])
```

#### 26. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L567-L570` → after: `L400-L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L400-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/330.js#L400-L406) · [Before (L567-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/330.js#L567-L570)

```diff
-       try {
-         return DD()
-       } catch (DD) {
-         return
+       const JI = JI => iI => {
+         (0, MI.m)(iI.currentTarget, JI), II(JI, iI.nativeEvent)
+       };
+       return {
+         onPointerDown: JI(!0),
+         onPointerUp: JI(!1),
+         onPointerCancel: JI(!1)
```

#### 27. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L575-L576` → after: `L411-L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L411-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/330.js#L411-L435) · [Before (L575-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/330.js#L575-L576)

```diff
-       const FD = setTimeout(DD, JD);
-       return null != FD && FD.unref && (null == FD || FD.unref()), FD
+       const iI = (0, pI.useRef)(!1);
+       LI(II, iI);
+       const rI = (0, pI.useRef)(null),
+         mI = (JI, pI) => {
+           JI && iI.current && (0, wI.z)(II, !1, pI), iI.current = JI, (0, wI.z)(II, JI, pI)
+         },
+         EI = () => {
+           iI.current && (rI.current && (0, MI.m)(rI.current, !1), mI(!1, {
+             isTrusted: !0,
+             timeStamp: performance.now()
+           }))
+         };
+       (0, pI.useEffect)((() => {
+         JI || EI()
+       }), [JI]);
+       const gI = (0, xI.d)(EI, {
+ ... (9 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L579-L580` → after: `L438-L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L438-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/330.js#L438-L444) · [Before (L579-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/330.js#L579-L580)

```diff
-     function rs(DD, JD, FD) {
-       return Gs.apply(this, arguments)
+     function qI(II, JI) {
+       return II.filter((II => null !== II)).slice(0, JI.length).map(((II, iI) => {
+         const rI = JI[iI];
+         return (0, kI.jsx)(pI.Fragment, {
+           children: II.render(rI)
+         }, `${II.id}:${rI}`)
+       }))
```

#### 29. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L584-L599` → after: `L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/330.js#L458) · [Before (L584-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/330.js#L584-L599)

```diff
-       return (Gs = gF((function*(DD, JD, FD) {
-         let kD;
-         try {
-           return yield Promise.race([DD, new Promise(((DD, sD) => {
-             kD = hs((() => {
-               try {
-                 null == FD || FD(), DD()
-               } catch (DD) {
-                 sD(DD)
-               }
-             }), JD)
-           }))])
-         } finally {
-           clearTimeout(kD)
-         }
-       }))).apply(this, arguments)
+       for (const II of mI) II()
```

#### 30. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L603-L628` → after: `L462-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L462-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/330.js#L462-L473) · [Before (L603-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/330.js#L603-L628)

```diff
-       return Bs = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
-         return typeof DD
-       } : function(DD) {
-         return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
-       }, Bs(DD)
-     }
- 
-     function Ls(DD, JD, FD) {
-       return (JD = function(DD) {
-         var JD = function(DD) {
-           if ("object" != Bs(DD) || !DD) return DD;
-           var JD = DD[Symbol.toPrimitive];
-           if (void 0 !== JD) {
-             var FD = JD.call(DD, "string");
-             if ("object" != Bs(FD)) return FD;
-             throw new TypeError("@@toPrimitive must return a primitive value.")
- ... (10 more removed lines; see GitHub link above)
+       let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+         iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       (0, pI.useEffect)((() => II ? function() {
+         const II = {
+           element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
+         };
+         return rI.add(II), EI(), () => {
+           rI.delete(II) && EI()
+         }
+       }(JI) : void 0), [II, JI]), (0, pI.useEffect)((() => {
+         II && EI()
+       }), [II, iI])
```

#### 31. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L631-L637` → after: `L476-L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L476-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/330.js#L476-L492) · [Before (L631-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/330.js#L631-L637)

```diff
-     function Ss(DD, JD) {
-       var FD = Object.keys(DD);
-       if (Object.getOwnPropertySymbols) {
-         var kD = Object.getOwnPropertySymbols(DD);
-         JD && (kD = kD.filter((function(JD) {
-           return Object.getOwnPropertyDescriptor(DD, JD).enumerable
-         }))), FD.push.apply(FD, kD)
+     function wI() {
+       const II = [];
+       for (const {
+           element: iI
+         }
+         of rI) {
+         var JI;
+         if (null === iI) return {
+           anywhere: !0,
+           boxes: []
+         };
+         const pI = null === (JI = iI.current) || void 0 === JI ? void 0 : JI.getBoundingClientRect();
+         pI && pI.width > 0 && II.push(pI)
+       }
+       return {
+         anywhere: !1,
+ ... (1 more added lines; see GitHub link above)
```
