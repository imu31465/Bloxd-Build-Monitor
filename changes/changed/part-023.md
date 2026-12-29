# Changed — Bundle Modifications Report (Part 023 / 093)

- **Updated at**: `2026-12-30T00:03 JST`
- **Part**: `23 / 93` (**311** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 022](part-022.md) · [Part 024 →](part-024.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/307.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/307.js` (56 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710)

#### 23. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L627` → after: `L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/307.js#L204) · [Before (L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/307.js#L627)

```diff
-       d: () => yZ
+       c: () => Yk
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L629-L692` → after: `L206-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L206-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/307.js#L206-L239) · [Before (L629-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/307.js#L629-L692)

```diff
-     var aZ = QZ(1267),
-       sZ = QZ(1024),
-       GZ = QZ(1018),
-       pZ = QZ(42544);
-     const yZ = new class {
-       constructor(ZZ) {
-         let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
-         this.report = ZZ, this.now = fZ, this.pending = null, this.watched = new WeakSet, this.gameInView = () => !1
-       }
-       setGameInView(ZZ) {
-         this.gameInView = ZZ
-       }
-       watch(ZZ, fZ) {
-         this.watched.has(ZZ) || (this.watched.add(ZZ), ZZ.addEventListener("webglcontextlost", (() => {
-           this.watched.has(ZZ) && this.lost(fZ())
-         })), ZZ.addEventListener("webglcontextrestored", (() => {
- ... (48 more removed lines; see GitHub link above)
+     var Xk = Ck(8612),
+       Sk = Ck(8610),
+       Tk = Ck(44672),
+       wk = Ck(44683);
+     const ik = new Set(Xk.vb),
+       Gk = Xk.vb.map((kk => (new TextEncoder).encode(kk))),
+       Vk = new Map;
+ 
+     function Yk(kk, ek) {
+       var Ck;
+       return null === (Ck = Vk.get(kk)) || void 0 === Ck ? void 0 : Ck[ek]
+     }(0, wk.g)(Xk.Wc.NewOtherEntitySettings, (kk => {
+       kk.payloadKind === Sk.Qc.Msgpack && Gk.some((ek => function(kk, ek) {
+         const Ck = ek[0];
+         for (let Xk = kk.indexOf(Ck); - 1 !== Xk && Xk + ek.length <= kk.length; Xk = kk.indexOf(Ck, Xk + 1)) {
+           let Ck = 1;
+ ... (18 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L695` → after: `L242-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L242-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/307.js#L242-L253) · [Before (L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/307.js#L695)

```diff
-   44795: (ZZ, fZ, QZ) => {
+   45072: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       e: () => Sk
+     });
+     var Xk = Ck(42602);
+ 
+     function Sk(kk) {
+       const ek = (0, Xk.f)();
+       return null !== ek && String(kk) === String(ek.api.localId)
+     }
+   },
+   45063: (kk, ek, Ck) => {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L700` → after: `L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/307.js#L257) · [Before (L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/307.js#L700)

```diff
-       i: () => pZ
+       k: () => Yk
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L702-L703` → after: `L259-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L259-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/307.js#L259-L263) · [Before (L702-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/307.js#L702-L703)

```diff
-     var aZ = QZ(44733),
-       sZ = QZ(42505);
+     var Xk = Ck(2764),
+       Sk = Ck(1631),
+       Tk = Ck(44657),
+       wk = Ck(44664),
+       ik = Ck(44683);
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L706-L709` → after: `L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/307.js#L266) · [Before (L706-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/307.js#L706-L709)

```diff
-         this.page = null, this.session = void 0, this.follower = null, this.isWanted = !1, this.listeners = new Set, this.pageListeners = new Set, this.wantedListeners = new Set
-       }
-       get current() {
-         return void 0 === this.session ? this.page : this.session
+         this.members = new Map
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L711-L728` → after: `L268-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L268-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/307.js#L268-L295) · [Before (L711-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/307.js#L711-L728)

```diff
-       setPageFiles(ZZ) {
-         this.change((() => {
-           this.page = ZZ
-         }))
-       }
-       setSessionFiles(ZZ) {
-         const fZ = void 0 !== this.session && void 0 === ZZ;
-         if (this.change((() => {
-             this.session = ZZ
-           })), fZ)
-           for (const QZ of [...this.pageListeners]) QZ()
-       }
-       showsPage() {
-         return void 0 === this.session
-       }
-       onPageShown(ZZ) {
- ... (2 more removed lines; see GitHub link above)
+       apply(kk) {
+         const ek = {
+           added: [],
+           removed: [],
+           settingChanges: []
+         };
+         for (const Xk of kk.UT) {
+           let kk = this.members.get(Xk.RT);
+           if (kk || (kk = {
+               name: null,
+               settings: {}
+             }, this.members.set(Xk.RT, kk), ek.added.push(Xk.RT)), null !== Xk.lT && (kk.name = Xk.lT), null !== Xk.pT || Xk.nT.length > 0) {
+             const Ck = null === Xk.pT ? {} : JSON.parse(Xk.pT);
+             Object.assign(kk.settings, Ck);
+             for (const ek of Xk.nT) delete kk.settings[ek], Ck[ek] = void 0;
+             ek.settingChanges.push({
+ ... (12 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L731-L732` → after: `L299-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L299-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/307.js#L299-L300) · [Before (L731-L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/307.js#L731-L732)

```diff
-       setFollower(ZZ) {
-         this.follower = ZZ, this.startFollower()
+       has(kk) {
+         return this.members.has(kk)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L734-L737` → after: `L302-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L302-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/307.js#L302-L303) · [Before (L734-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/307.js#L734-L737)

```diff
-       wanted() {
-         this.isWanted = !0;
-         for (const ZZ of [...this.wantedListeners]) ZZ();
-         this.startFollower()
+       ids() {
+         return [...this.members.keys()]
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L739-L742` → after: `L305-L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L305-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/307.js#L305-L307) · [Before (L739-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/307.js#L739-L742)

```diff
-       onWanted(ZZ) {
-         return this.wantedListeners.add(ZZ), () => {
-           this.wantedListeners.delete(ZZ)
-         }
+       getName(kk) {
+         var ek, Ck;
+         return null !== (ek = null === (Ck = this.members.get(kk)) || void 0 === Ck ? void 0 : Ck.name) && void 0 !== ek ? ek : void 0
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L744-L747` → after: `L309-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L309-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/307.js#L309-L311) · [Before (L744-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/307.js#L744-L747)

```diff
-       onChange(ZZ) {
-         return this.listeners.add(ZZ), () => {
-           this.listeners.delete(ZZ)
-         }
+       getSettings(kk) {
+         var ek;
+         return null === (ek = this.members.get(kk)) || void 0 === ek ? void 0 : ek.settings
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L749-L753` → after: `L313-L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L313-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/307.js#L313-L315) · [Before (L749-L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/307.js#L749-L753)

```diff
-       startFollower() {
-         const ZZ = this.follower;
-         this.isWanted && null !== ZZ && (this.follower = null, ZZ((() => {
-           this.follower = ZZ
-         })))
+       getSetting(kk, ek) {
+         var Ck;
+         return null === (Ck = this.members.get(kk)) || void 0 === Ck ? void 0 : Ck.settings[ek]
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L755-L758` → after: `L317-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L317-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/307.js#L317-L318) · [Before (L755-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/307.js#L755-L758)

```diff
-       change(ZZ) {
-         const fZ = this.current;
-         if (ZZ(), this.current !== fZ)
-           for (const QZ of this.listeners) QZ()
+       clear() {
+         this.members.clear()
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L762-L783` → after: `L323-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L323-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/307.js#L323-L324) · [Before (L762-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/307.js#L762-L783)

```diff
-     function pZ(ZZ, fZ) {
-       return {
-         ...ZZ,
-         armourAtlasUrl: () => {
-           var QZ, aZ;
-           return null !== (QZ = null === (aZ = fZ()) || void 0 === aZ ? void 0 : aZ.armourAtlasUrl()) && void 0 !== QZ ? QZ : ZZ.armourAtlasUrl()
-         },
-         lifeformAtlasUrl: QZ => rZ(fZ(), (ZZ => ZZ.LIFEFORM_ATLAS_PATHS[QZ]), (() => ZZ.lifeformAtlasUrl(QZ))),
-         groupAtlasUrl: QZ => rZ(fZ(), (ZZ => ZZ.GROUP_ATLAS_PATHS[QZ]), (() => ZZ.groupAtlasUrl(QZ))),
-         particleItemUrl: aZ => NZ(fZ(), (async () => {
-           const ZZ = await QZ.e(52).then((() => QZ(55994))).catch((() => null));
-           return (null === ZZ || void 0 === ZZ ? void 0 : ZZ.particleItemSprite(aZ)) || null
-         }), (() => ZZ.particleItemUrl(aZ))),
-         blockImageUrl: QZ => NZ(fZ(), (async () => {
-           var ZZ, fZ;
-           return null !== (ZZ = null === (fZ = await yZ()) || void 0 === fZ ? void 0 : fZ.blockImageName(QZ)) && void 0 !== ZZ ? ZZ : null
- ... (6 more removed lines; see GitHub link above)
+     function Yk(kk) {
+       return Vk[kk]
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L786-L801` → after: `L328-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L328-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/307.js#L328-L329) · [Before (L786-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/307.js#L786-L801)

```diff
-     function rZ(ZZ, fZ, QZ) {
-       return NZ(ZZ, (async () => {
-         var ZZ;
-         const QZ = await yZ(),
-           aZ = null === QZ ? null : fZ(QZ),
-           sZ = null !== (ZZ = null === aZ || void 0 === aZ ? void 0 : aZ.slice(aZ.lastIndexOf("/") + 1)) && void 0 !== ZZ ? ZZ : null;
-         return "Player_Atlas" === sZ ? null : sZ
-       }), QZ)
-     }
-     async function NZ(ZZ, fZ, QZ) {
-       if (null !== ZZ) {
-         const QZ = await fZ(),
-           aZ = null === QZ ? null : ZZ.textureUrl(QZ);
-         if (null !== aZ) return aZ
-       }
-       return QZ()
+     function uk(kk) {
+       return dk.add(kk)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L806-L814` → after: `L333-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L333-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/307.js#L333-L358) · [Before (L806-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/307.js#L806-L814)

```diff
-       const fZ = [aZ.e.ArmourAtlas, aZ.e.LifeformAtlas, aZ.e.GroupAtlas, aZ.e.BlockImage, aZ.e.Particle];
-       ZZ.reload(fZ, (ZZ => {
-         switch (ZZ.kind) {
-           case aZ.e.Particle:
-             return ZZ.index === aZ.h.Item;
-           case aZ.e.LifeformAtlas:
-             return ZZ.word !== gZ;
-           default:
-             return !0
+       dk.callEach(kk, "a roster listener")
+     }(0, ik.g)(Tk.$, (kk => {
+       const ek = (0, wk.g)(Tk.$, kk);
+       if (void 0 === ek) return;
+       const Ck = ek.UT.some((kk => {
+           let {
+             RT: ek,
+             lT: Ck
+           } = kk;
+           return null !== Ck && Gk.has(ek) && Gk.getName(ek) !== Ck
+         })),
+         {
+           added: Sk,
+           removed: ik,
+           settingChanges: Vk
+         } = Gk.apply(ek),
+ ... (10 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L816-L817` → after: `L360-L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L360-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/307.js#L360-L393) · [Before (L816-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/307.js#L816-L817)

```diff
-       }))
-     }
+         Xk.e.replaceAll(kk)
+       }(), Kk({
+         kind: "roster",
+         members: dk,
+         settings: Yk
+       })
+     })), (0, ik.g)(Tk.S, (kk => {
+       const ek = (0, wk.g)(Tk.S, kk);
+       if (void 0 !== ek) {
+         for (const {
+             eS: kk,
+             CS: Ck,
+             XS: Xk
+           }
+           of ek) Vk[kk] = {
+           ...Vk[kk],
+ ... (18 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L819` → after: `L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/307.js#L395) · [Before (L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/307.js#L819)

```diff
-   44631: (ZZ, fZ, QZ) => {
+   45085: (kk, ek, Ck) => {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L826-L836` → after: `L402-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L402-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/307.js#L402-L413) · [Before (L826-L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/307.js#L826-L836)

```diff
-     const aZ = 1e3;
- 
-     function sZ() {
-       rZ((() => {
-         window.location.reload()
-       }))
-     }
- 
-     function GZ() {
-       return new Promise((() => {}))
-     }
+     var Xk = Ck(1573),
+       Sk = Ck(422),
+       Tk = Ck(116),
+       wk = Ck(8612),
+       ik = Ck(44626),
+       Gk = Ck(44655),
+       Vk = Ck(42602),
+       Yk = Ck(45075),
+       dk = Ck(45072),
+       uk = Ck(45063),
+       Kk = Ck(44664),
+       Qk = Ck(44683);
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L839-L922` → after: `L416-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L416-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/307.js#L416-L432) · [Before (L839-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/307.js#L839-L922)

```diff
-       rZ((() => {
-         window.location.replace(ZZ(window.location.href))
-       }))
-     }
- 
-     function yZ(ZZ) {
-       Promise.resolve().then((() => QZ(128))).then((fZ => {
-         let {
-           currentUrl: QZ
-         } = fZ;
-         pZ((() => QZ.mergeSearchParamsInto(ZZ)))
-       }), (() => {
-         pZ((() => ZZ))
-       }))
-     }
- 
- ... (68 more removed lines; see GitHub link above)
+       let {
+         deadEId: ek,
+         killerEId: Ck,
+         killerLifeformType: Xk,
+         withItem: Sk,
+         killstreak: Tk
+       } = kk;
+       return {
+         killer: Uk({
+           eId: Ck,
+           lifeformType: Xk
+         }),
+         victim: Uk({
+           eId: ek
+         }),
+         withItem: Sk,
+ ... (1 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L927-L939` → after: `L437-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L437-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/307.js#L437-L447) · [Before (L927-L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/307.js#L927-L939)

```diff
-       ZZ && !CZ && (CZ = !0, KZ = performance.now())
-     }
- 
-     function cZ() {
-       return KZ
-     }
- 
-     function bZ(ZZ) {
-       vZ = ZZ
-     }
- 
-     function AZ() {
-       return vZ
+       let {
+         killer: ek,
+         victim: Ck,
+         withItem: Xk
+       } = kk;
+       return {
+         killer: Uk(ek),
+         victim: Uk(Ck),
+         withItem: Xk,
+         killstreak: 0
+       }
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L943` → after: `L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/307.js#L451) · [Before (L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/307.js#L943)

```diff
-       IZ = ZZ
+       nk && Zk((() => "killed" === kk.kind ? Jk(kk.body) : Pk(kk.body)))
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L946-L947` → after: `L456-L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L456-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/307.js#L456-L458) · [Before (L946-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/307.js#L946-L947)

```diff
-     function SZ() {
-       return NZ > 0
+     function yk(kk, ek) {
+       var Ck;
+       return uk.g.has(kk) ? null === (Ck = uk.g.getSettings(kk)) || void 0 === Ck ? void 0 : Ck[ek] : (0, Yk.c)(kk, ek)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L951-L955` → after: `L462-L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L462-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/307.js#L462-L497) · [Before (L951-L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/307.js#L951-L955)

```diff
-       if ((0, aZ.c)(ZZ), NZ + gZ.length > 0) {
-         const fZ = MZ() ? zZ.length < rZ ? 0 : Math.min(...zZ) : 0;
-         if (IZ || ZZ - uZ < function(ZZ, fZ) {
-             return Math.max(1e3 / ZZ, pZ * fZ)
-           }(Math.min(NZ > 0 ? sZ : 1 / 0, ...gZ.map((ZZ => ZZ.fps))), fZ) - GZ) return !1
+       var ek, Ck, wk, ik, Yk;
+       let {
+         eId: Kk,
+         name: Qk,
+         colour: Jk,
+         lifeformType: Pk
+       } = kk;
+       if (void 0 === Kk || null === Kk || "" === Kk) {
+         const kk = Qk || null;
+         return {
+           id: null,
+           shownName: kk,
+           lifeformType: null === kk && null !== Pk && void 0 !== Pk ? Pk : null,
+           colour: Jk || null,
+           local: !1,
+           realName: null
+ ... (20 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L961-L965` → after: `L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/307.js#L507) · [Before (L961-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/307.js#L961-L965)

```diff
-       return ZZ.costAware
-     }
- 
-     function MZ() {
-       return 0 === NZ && gZ.length > 0 && gZ.every(eZ)
+       null === pk ? (lk.length === Rk && lk.shift(), lk.push(kk)) : pk(kk())
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L969-L979` → after: `L511-L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L511-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/307.js#L511-L558) · [Before (L969-L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/307.js#L969-L979)

```diff
-       const ZZ = {
-         draws: 0,
-         costMs: 0,
-         maxMs: 0
-       };
-       return hZ.push(ZZ), () => (hZ = hZ.filter((fZ => fZ !== ZZ)), ZZ)
-     }
- 
-     function dZ(ZZ) {
-       return qZ.push(ZZ), () => {
-         qZ = qZ.filter((fZ => fZ !== ZZ))
+       fk || (fk = !0, (0, Qk.g)(wk.Wc.PlayerKilled, (kk => {
+         const ek = (0, Kk.j)(kk);
+         (0, Kk.e)(ek) && Zk((() => Jk(ek)))
+       })), (0, Qk.g)(wk.Wc.CustomKillfeed, (kk => {
+         const ek = (0, Kk.j)(kk);
+         (0, Kk.e)(ek) && (0, Kk.e)(ek.killer) && (0, Kk.e)(ek.victim) && Zk((() => Pk(ek)))
+       })), (0, Qk.d)((() => {
+         lk = []
+       })))
+     }
+     const qk = Object.freeze([0, 0, 0]),
+       bk = [0, 0, 0],
+       rk = [0, 0, 0],
+       Mk = {
+         kill: {
+           watch(kk) {
+ ... (32 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L981` → after: `L560-L568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L560-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/307.js#L560-L568) · [Before (L981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/307.js#L981)

```diff
-     }
+   },
+   42255: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       d: () => Xk,
+       g: () => Sk,
+       j: () => Tk
+     });
+     const Xk = 1024,
+       Sk = 1024 * Xk;
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L984-L993` → after: `L571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/307.js#L571) · [Before (L984-L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/307.js#L984-L993)

```diff
-       MZ() && (zZ.push(ZZ), zZ.length > yZ && zZ.shift());
-       for (const aZ of hZ) aZ.draws++, aZ.costMs += ZZ, aZ.maxMs = Math.max(aZ.maxMs, ZZ);
-       if (0 === qZ.length) return;
-       const fZ = qZ;
-       qZ = [];
-       for (const aZ of fZ) try {
-         aZ()
-       } catch (QZ) {
-         console.warn("[bloxd-previews] an after-draw callback threw", QZ)
-       }
+       return (kk / Sk).toFixed(1)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L996` → after: `L574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/307.js#L574) · [Before (L996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/307.js#L996)

```diff
-   44799: (ZZ, fZ, QZ) => {
+   45083: (kk, ek, Ck) => {
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L998` → after: `L576-L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L576-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/307.js#L576-L578) · [Before (L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/307.js#L998)

```diff
-       e: () => GZ
+       d: () => ik,
+       h: () => Sk,
+       j: () => wk
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L1000-L1020` → after: `L580-L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L580-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/307.js#L580-L616) · [Before (L1000-L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/307.js#L1000-L1020)

```diff
-     var aZ = QZ(44805),
-       sZ = QZ(44795);
-     const GZ = new class {
-       constructor(ZZ) {
-         this.pack = ZZ, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, ZZ.onWanted((() => {
-           this.release()
-         }))
-       }
-       setGame(ZZ) {
-         if (void 0 === ZZ && null !== this.hold) return void(this.endedWhileHeld = !0);
-         this.hold = null, this.endedWhileHeld = !1;
-         const fZ = this.inGame();
-         if (this.game = ZZ, this.update(), this.inGame() !== fZ)
-           for (const QZ of this.gameListeners) QZ()
-       }
-       inGame() {
- ... (5 more removed lines; see GitHub link above)
+     var Xk = Ck(44845);
+     const Sk = {
+       reason: "none",
+       blurToHideMs: NaN,
+       lockLossToHideMs: NaN
+     };
+     let Tk = 0;
+ 
+     function wk() {
+       Tk++
+     }
+     class ik {
+       constructor() {
+         let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => Tk;
+         this.menus = kk, this.lastShowMs = -1, this.blurAtMs = -1, this.focusAtMs = -1, this.lockLostAtMs = -1, this.menusSeen = void 0, this.unlisten = null, this.menusSeen = kk()
+       }
+ ... (21 more added lines; see GitHub link above)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L1023-L1040` → after: `L619-L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L619-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/307.js#L619-L632) · [Before (L1023-L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/307.js#L1023-L1040)

```diff
-       unwantedLeave(ZZ) {
-         ZZ && void 0 !== this.game ? this.hold = {
-           game: this.game
-         } : this.release()
-       }
-       rejoinHold() {
-         return this.hold
-       }
-       releaseHold(ZZ) {
-         null !== ZZ && ZZ === this.hold && this.release()
-       }
-       release() {
-         if (null === this.hold) return;
-         const ZZ = this.endedWhileHeld;
-         this.hold = null, this.endedWhileHeld = !1, ZZ && this.setGame(void 0)
-       }
- ... (2 more removed lines; see GitHub link above)
+       listen() {
+         const kk = kk => {
+             this.blurred(kk.timeStamp)
+           },
+           ek = kk => {
+             this.focused(kk.timeStamp)
+           };
+         window.addEventListener("blur", kk), window.addEventListener("focus", ek);
+         const Ck = (0, Xk.G)(((kk, ek) => {
+           this.lockChanged(kk, (0, Xk.f)(), ek)
+         }));
+         this.unlisten = () => {
+           window.removeEventListener("blur", kk), window.removeEventListener("focus", ek), Ck()
+         }
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L1042-L1043` → after: `L634-L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L634-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/307.js#L634-L636) · [Before (L1042-L1043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/307.js#L1042-L1043)

```diff
-       update() {
-         void 0 === this.game ? this.pack.setSessionFiles(void 0) : null !== this.settle && (0, aZ.d)(this.settle.state, this.game) && this.pack.setSessionFiles(this.settle.files)
+       stop() {
+         var kk;
+         null === (kk = this.unlisten) || void 0 === kk || kk.call(this), this.unlisten = null
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L1045-L1060` → after: `L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/307.js#L638) · [Before (L1045-L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/307.js#L1045-L1060)

```diff
-     }(sZ.e)
-   },
-   44789: ZZ => {
-     ZZ.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
-   },
-   44772: ZZ => {
-     ZZ.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAALUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMnBzczN8/PjxHLLPAORwCnfkvOdNAAAAAElFTkSuQmCC"
-   },
-   44779: ZZ => {
-     ZZ.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
-   },
-   44769: ZZ => {
-     ZZ.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAANUlEQVQYGWM8CwQMeAATHjmw1JBQAHLp/wMHDvy/ePHi/4CAgP937tz5Ly6u+5/P3uw/KAgAgjwWhHm22JoAAAAASUVORK5CYII="
-   },
-   44784: ZZ => {
-     ZZ.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/308.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/308.js` (48 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L4-L6` → after: `L4-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/308.js#L4-L12) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/308.js#L4-L6)

```diff
-   44747: (ZZ, fZ, QZ) => {
-     function aZ(ZZ) {
-       return "string" === typeof ZZ ? ZZ : ZZ.key
+   42319: (kk, ek, Ck) => {
+     function Xk(kk, ek, Ck) {
+       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(kk, ek).getContext("2d", Ck);
+       const Xk = document.createElement("canvas");
+       return Xk.width = kk, Xk.height = ek, Xk.getContext("2d", Ck)
+     }
+ 
+     function Sk(kk, ek) {
+       return kk.getContext("2d", ek)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L9-L10` → after: `L15-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L15-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/308.js#L15-L21) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/308.js#L9-L10)

```diff
-       b: () => sZ,
-       d: () => aZ
+       c: () => Sk,
+       e: () => Xk
+     })
+   },
+   42567: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       c: () => ik
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L12-L39` → after: `L23-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L23-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/308.js#L23-L32) · [Before (L12-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/308.js#L12-L39)

```diff
-     class sZ {
-       constructor(ZZ, fZ) {
-         this.layout = fZ, this.layers = new Map;
-         const QZ = ZZ.split("\n"),
-           aZ = fZ.imagesPerAtlas.reduce(((ZZ, fZ) => ZZ + fZ), 0);
-         QZ.length === aZ && fZ.blockAtlasUrls.length === fZ.imagesPerAtlas.length ? QZ.forEach(((ZZ, fZ) => {
-           this.layers.set(ZZ, fZ)
-         })) : console.warn(`[blockIcon] icons draw from texture files: ${QZ.length} texture names for the built atlas's ${aZ} layers`)
-       }
-       cell(ZZ, fZ) {
-         const QZ = this.layers.get(ZZ);
-         if (void 0 === QZ) return null;
-         const {
-           blockAtlasUrls: aZ,
-           imagesPerAtlas: sZ,
-           blockAtlasWidth: GZ
- ... (12 more removed lines; see GitHub link above)
+     const Xk = 1 << 20,
+       Sk = 1 << 21,
+       Tk = 1024,
+       wk = 2048;
+ 
+     function ik(kk, ek, Ck) {
+       const ik = kk + Xk,
+         Gk = ek + Tk,
+         Vk = Ck + Xk;
+       return ik < 0 || ik >= Sk || Vk < 0 || Vk >= Sk || Gk < 0 || Gk >= wk ? -1 : (ik * Sk + Vk) * wk + Gk
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L42` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/308.js#L35) · [Before (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/308.js#L42)

```diff
-   44752: (ZZ, fZ, QZ) => {
+   42562: (kk, ek, Ck) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L44-L45` → after: `L37-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/308.js#L37-L38) · [Before (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/308.js#L44-L45)

```diff
-       c: () => vZ,
-       d: () => KZ,
+       b: () => Xk,
+       e: () => wk,
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L48` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/308.js#L41) · [Before (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/308.js#L48)

```diff
-       k: () => rZ,
+       l: () => Yk,
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L50` → after: `L43-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/308.js#L43-L44) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/308.js#L50)

```diff
-       r: () => yZ
+       q: () => Gk,
+       s: () => ik
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L52-L65` → after: `L46-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L46-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/308.js#L46-L47) · [Before (L52-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/308.js#L52-L65)

```diff
-     var aZ = QZ(2275),
-       sZ = QZ(23);
-     const GZ = {
-       pageDraws: 0,
-       modelPageDraws: 0,
-       textureMs: 0,
-       rasterMs: 0,
-       encodeMs: 0,
-       modelMs: 0,
-       maxMs: 0,
-       workerDraws: 0,
-       workerAskedMs: -1,
-       workerStartedMs: -1
-     };
+     Ck(6452);
+     Ck(42567);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L67-L69` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/308.js#L49) · [Before (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/308.js#L67-L69)

```diff
-     function pZ() {
-       return (0, aZ.l)("frame")
-     }
+     function Xk(kk) {}
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L71-L80` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/308.js#L51) · [Before (L71-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/308.js#L71-L80)

```diff
-     function yZ(ZZ, fZ) {
-       if (!pZ()) return fZ();
-       const QZ = performance.now();
-       try {
-         return fZ()
-       } finally {
-         const fZ = performance.now() - QZ;
-         GZ[ZZ] += fZ, GZ.maxMs = Math.max(GZ.maxMs, fZ)
-       }
-     }
+     function Sk(kk) {}
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L82-L84` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/308.js#L53) · [Before (L82-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/308.js#L82-L84)

```diff
-     function rZ(ZZ) {
-       pZ() && (ZZ ? GZ.modelPageDraws++ : GZ.pageDraws++)
-     }
+     function Tk(kk) {}
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L86-L88` → after: `L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/308.js#L55) · [Before (L86-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/308.js#L86-L88)

```diff
-     function NZ() {
-       pZ() && GZ.workerDraws++
-     }
+     function wk(kk) {}
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L90-L92` → after: `L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/308.js#L57) · [Before (L90-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/308.js#L90-L92)

```diff
-     function gZ() {
-       pZ() && GZ.workerAskedMs < 0 && (GZ.workerAskedMs = performance.now())
-     }
+     function ik(kk) {}
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L94-L97` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/308.js#L59) · [Before (L94-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/308.js#L94-L97)

```diff
-     function IZ() {
-       pZ() && GZ.workerStartedMs < 0 && (GZ.workerStartedMs = performance.now())
-     }
-     let CZ = null;
+     function Gk(kk, ek, Ck) {}
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L99-L101` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/308.js#L61) · [Before (L99-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/308.js#L99-L101)

```diff
-     function KZ() {
-       return CZ
-     }
+     function Vk(kk) {}
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L103-L113` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/308.js#L63) · [Before (L103-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/308.js#L103-L113)

```diff
-     function vZ() {
-       return {
-         ...GZ
-       }
-     }
-     sZ.l.subscribe("gameJoined", (() => {
-       pZ() && (GZ.maxMs = 0, CZ = {
-         atJoin: vZ(),
-         joinedMs: performance.now()
-       })
-     }))
+     function Yk(kk) {}
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L115` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/308.js#L65) · [Before (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/308.js#L115)

```diff
-   44742: (ZZ, fZ, QZ) => {
+   42551: (kk, ek, Ck) => {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L119-L121` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/308.js#L69) · [Before (L119-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/308.js#L119-L121)

```diff
-       h: () => MZ,
-       j: () => VZ,
-       l: () => SZ,
+       k: () => rk,
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L123-L129` → after: `L71-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L71-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/308.js#L71-L81) · [Before (L123-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/308.js#L123-L129)

```diff
-       o: () => XZ
-     });
-     var aZ = QZ(806),
-       sZ = QZ(116);
-     const GZ = new(QZ(42108).d)(new URL(QZ.p + QZ.u(2), QZ.b), {
-       name: "blockIconWorker",
-       type: "module"
+       o: () => zk,
+       p: () => Rk,
+       s: () => yk,
+       w: () => Uk,
+       A: () => bk,
+       D: () => vk,
+       E: () => fk,
+       G: () => Ik,
+       K: () => Bk,
+       M: () => hk,
+       P: () => Ek
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L131-L150` → after: `L83-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L83-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/308.js#L83-L181) · [Before (L131-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/308.js#L131-L150)

```diff
-     var pZ = QZ(1149),
-       yZ = QZ(3071),
-       rZ = QZ(44747),
-       NZ = QZ(44752);
-     const gZ = 1e4,
-       IZ = 3e4,
-       CZ = 2e3,
-       KZ = 1e4;
-     let vZ = null,
-       uZ = null,
-       qZ = null,
-       zZ = 0,
-       hZ = !1,
-       oZ = 0;
-     const nZ = new Map;
-     let JZ = null;
- ... (4 more removed lines; see GitHub link above)
+     var Xk = Ck(8610),
+       Sk = Ck(42553),
+       Tk = (Ck(42562), Ck(6));
+     class wk {
+       constructor(kk, ek) {
+         this.memory = kk, this.access = ek, this.cursor = 0, this.dropped = 0, this.buffer = null, this.ptr = 0, this.capacity = 0, this.u32 = new Tk.n(0), this.f32 = new Tk.h(0), this.u8 = new Tk.d(0), this.dataView = new Tk.l(new ArrayBuffer(0)), this.refresh()
+       }
+       refresh() {
+         this.ptr = this.access.ptr(), this.capacity = this.access.capacity(), this.buffer = (0, Tk.K)(this.memory()), this.u32 = new Tk.n(this.buffer, this.ptr, this.capacity >>> 2), this.f32 = new Tk.h(this.buffer, this.ptr, this.capacity >>> 2), this.u8 = new Tk.d(this.buffer,  … [truncated]
+       }
+       ensureViews() {
+         (0, Tk.K)(this.memory()) !== this.buffer && this.refresh()
+       }
+       get view() {
+         return this.ensureViews(), this.dataView
+       }
+ ... (83 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L153-L161` → after: `L184-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L184-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/308.js#L184-L211) · [Before (L153-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/308.js#L153-L161)

```diff
-       const fZ = new Promise(((fZ, QZ) => {
-         const aZ = new Image;
-         aZ.crossOrigin = "anonymous", aZ.fetchPriority = "high", aZ.onload = () => {
-           fZ(aZ)
-         }, aZ.onerror = () => {
-           QZ(new Error(`A block icon's texture did not load: ${ZZ.slice(0,100)}`))
-         }, aZ.src = ZZ
-       }));
-       return (0, yZ.f)(fZ)
+       if (0 === kk) return ik;
+       const ek = new Tk.d(Xk.yc);
+       for (let Ck = 0; Ck < Xk.yc; Ck++) ek[Ck] = kk >>> 8 * Ck & 255;
+       return ek
+     }
+     class Vk {
+       constructor(kk, ek) {
+         this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new wk(ek, {
+           ptr: () => kk.Bu(),
+           capacity: () => kk.Y1(),
+           reserve: ek => kk.Akk(ek)
+         }), this.net = new wk(ek, {
+           ptr: () => kk.okk(),
+           capacity: () => kk.Skk(),
+           reserve: ek => kk.ykk(ek)
+         }), this.worker = new wk(ek, {
+ ... (12 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L164-L171` → after: `L240-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L240-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/308.js#L240-L263) · [Before (L164-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/308.js#L164-L171)

```diff
-     function LZ(ZZ) {
-       let fZ = WZ.get(ZZ);
-       if (void 0 === fZ) {
-         fZ = (0, pZ.i)(SZ(ZZ), KZ, "the block atlas sheet timed out"), WZ.set(ZZ, fZ);
-         const QZ = () => {
-           WZ.delete(ZZ)
-         };
-         fZ.then(QZ, QZ)
+     function hk(kk, ek) {
+       kk.forEachWorkerOut(((Ck, Sk, Tk) => {
+         if ((0, Xk.Ye)(Ck)) try {
+           var wk;
+           null === (wk = ek.worldgen) || void 0 === wk || wk.take(Ck, Tk)
+         } catch (Gk) {
+           kk.crash(fk, Gk)
+         } else try {
+           var ik;
+           null === (ik = ek.mesh) || void 0 === ik || ik.take(Ck, Sk, Tk)
+         } catch (Gk) {
+           kk.crash(zk, Gk)
+         }
+       }))
+     }
+     const Dk = 1048576;
+ ... (8 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L177-L180` → after: `L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/308.js#L269) · [Before (L177-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/308.js#L177-L180)

```diff
-       var fZ, QZ;
-       hZ || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${ZZ}`), hZ = !0, null === (fZ = vZ) || void 0 === fZ || fZ.terminate(), vZ = null, uZ = null, cZ.clear(), AZ.clear(), bZ.clear();
-       for (const aZ of nZ.values()) aZ(null);
-       nZ.clear(), null === (QZ = JZ) || void 0 === QZ || QZ()
+       return jk.has(kk.site) ? kk.error instanceof WebAssembly.RuntimeError || (0, Sk.m)(kk.error) : !sk.has(kk.site) && kk.error instanceof Error
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L183-L184` → after: `L280-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L280-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/308.js#L280-L294) · [Before (L183-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/308.js#L183-L184)

```diff
-     function MZ() {
-       return null !== uZ
+     function Bk(kk, ek) {
+       const {
+         site: Ck,
+         error: Sk,
+         header: Tk
+       } = kk, wk = Tk ? (0, Xk.Te)(Tk.lastError) : "noFrame", ik = `CORE-${Ck===Ak?wk:Ck}`, Gk = null === Sk || void 0 === Sk ? "" : ` ${(0,Kk.h)(Sk)}`, Vk = {
+         site: Ck,
+         wasmBuild: ek.wasm,
+         clientVersion: ek.client
+       };
+       return Tk && (Vk.status = String(Tk.status), Vk.lastError = wk, Vk.lastErrorCode = String(Tk.lastError), Vk.lastErrorDetail = String(Tk.lastErrorDetail), Vk.errorCount = String(Tk.errorCount), Vk.frameIndex = String(Tk.frameIndex), Vk.tickIndex = String(Tk.tickIndex)), {
+         code: ik,
+         message: `core ${Ck}, last error ${wk};${Gk}`,
+         details: Vk
+       }
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L186-L190` → after: `L296-L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L296-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/308.js#L296-L333) · [Before (L186-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/308.js#L186-L190)

```diff
- 
-     function XZ() {
-       return (0, NZ.g)(), qZ ??= async function() {
-         if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
-         if ("page" === aZ.c.ios_icon_worker_v1 && (0, sZ.isWebKit)()) return;
+     class Fk {
+       constructor(kk, ek, Ck) {
+         let Xk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         this.core = kk, this.memory = ek, this.handlers = Ck, this.webGpu = Xk, this.rings = void 0, this.lastHeader = null, this.lastFrameKind = "none", this.coreReturnedMs = 0, this.timesEvents = !1, this.eventsReadMs = 0, this.stopped = !1, this.netKept = 0, this.keptFrames =  … [truncated]
+           ptr: 0,
+           len: 0,
+           net: Wk,
+           netOffsets: this.netOffsets,
+           kind: "none"
+         }, this.unsentEnvPrefs = null, this.unsentLookPrefs = null, this.envEvents = [], this.graceEvents = [], this.unsentOptions = [], this.optionsDropped = 0, this.drawsHeld = !1, this.gameHost = null, this.atSendsStop = !1, this.rings = new Vk(kk, ek)
+       }
+       get netKeptFrames() {
+         return this.keptFrames
+       }
+       get netWrittenSinceFrame() {
+         return this.rings.net.cursor - this.netKept
+ ... (22 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L192-L194` → after: `L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/308.js#L335) · [Before (L192-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/308.js#L192-L194)

```diff
-           vZ = await async function() {
-             return await GZ.ready(), GZ.start()
-           }()
+           return this.core.Xkk(kk)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L196` → after: `L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/308.js#L337) · [Before (L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/308.js#L196)

```diff
-           return void eZ(`did not start (${String(yZ)})`)
+           return this.crash(ck, ek), xk
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L198-L211` → after: `L339-L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L339-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/308.js#L339-L373) · [Before (L198-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/308.js#L198-L211)

```diff
-         let ZZ = () => {};
-         const fZ = new Promise((fZ => {
-           ZZ = fZ
-         }));
-         vZ.onmessage = fZ => {
-           let {
-             data: QZ
-           } = fZ;
-           if ("started" === QZ.type) uZ = vZ, (0, NZ.j)(), ZZ();
-           else if ("failed" === QZ.type) eZ(`failed a draw (${QZ.message})`);
-           else {
-             var aZ;
-             const ZZ = nZ.get(QZ.id);
-             ZZ && ("drawn" === QZ.type && (0, NZ.n)(), ZZ(QZ), nZ.delete(QZ.id)), null === (aZ = JZ) || void 0 === aZ || aZ()
+       }
+       get isStopped() {
+         return this.stopped
+       }
+       frame(kk, ek) {
+         var Ck;
+         let Tk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         if (this.stopped) return !1;
+         if (!this.writePendingInput()) return !1;
+         const {
+           input: wk,
+           net: ik,
+           worker: Gk,
+           cmd: Vk
+         } = this.rings, Yk = ik.cursor, dk = ek && !this.drawsHeld;
+         let uk = Xk.fb.Fatal;
+ ... (19 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L213-L218` → after: `L375-L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L375-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/308.js#L375-L516) · [Before (L213-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/308.js#L213-L218)

```diff
-         }, vZ.onerror = fZ => {
-           fZ.preventDefault(), eZ(`stopped (${fZ.message||"its script did not load or run"})`), ZZ()
-         };
-         const QZ = `did not start in ${IZ/1e3} s`;
-         await (0, pZ.i)(fZ, IZ, QZ).catch((() => {
-           eZ(QZ)
+         }
+         this.coreReturnedMs = performance.now(), this.eventsReadMs = 0, this.frameEvents.afterWalkMs = this.timesEvents ? 0 : void 0, yk ??= null === (Ck = this.gameHost) || void 0 === Ck ? void 0 : Ck.takeFault();
+         const pk = this.stopped || null !== Uk || void 0 !== yk;
+         this.rings.reset(pk ? wk.cursor : Kk, pk ? Gk.cursor : Qk, pk ? Vk.cursor : xk);
+         const nk = null === Uk && void 0 === yk,
+           fk = nk && !this.stopped && uk === Xk.fb.Fatal && 0 === this.core.Z2(),
+           qk = nk && !fk ? this.headerView() : null,
+           bk = fk ? {
+             ...null !== (rk = this.lastHeader) && void 0 !== rk ? rk : (0, Xk.hf)(new Uint32Array(Xk.Ib)),
+             status: Xk.fb.Fatal,
+             lastError: Xk.bb.CoreBusy,
+             lastErrorDetail: 0
+           } : null === qk ? null : (0, Xk.hf)(qk);
+         var rk;
+         null !== bk && (this.lastHeader = bk);
+         const Mk = null !== bk && uk !== Xk.fb.Fatal,
+ ... (126 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L220-L233` → after: `L518-L890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L518-L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/308.js#L518-L890) · [Before (L220-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/308.js#L220-L233)

```diff
-       }(), qZ
-     }
- 
-     function dZ() {
-       if (null !== JZ || 0 === nZ.size) return;
-       const ZZ = new Promise((ZZ => {
-           JZ = ZZ
-         })),
-         fZ = `did not answer in ${gZ/1e3} s`;
-       (0, pZ.i)(ZZ, gZ, fZ).then((() => {
-         JZ = null, dZ()
-       }), (() => {
-         JZ = null, eZ(fZ)
-       }))
+       }
+       addDistanceInUse() {
+         const kk = this.callCore("addDistanceInUse", null, (kk => kk.k_()));
+         return 0 === kk ? null : kk
+       }
+       setChunkAddDistance(kk, ek) {
+         return this.callCore("setChunkAddDistance", !1, (Ck => Ck.qkk(kk, ek)))
+       }
+       setGameHost(kk) {
+         return this.callCore("setGameHost", !1, (ek => (ek.m_(kk), this.gameHost = kk, !0)))
+       }
+       setAntiCheatProbes(kk) {
+         return this.callCore("setAntiCheatProbes", !1, (ek => ek.fkk(kk)))
+       }
+       setAmbientOcclusion(kk) {
+         this.callCore("setAmbientOcclusion", void 0, (ek => {
+ ... (357 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L237-L238` → after: `L907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/308.js#L907) · [Before (L237-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/308.js#L237-L238)

```diff
-       let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
-       ZZ.postMessage(fZ, QZ)
+       kk !== Tk.c.Joined ? (ik ??= ek, Vk ||= null !== Gk) : Gk = ek
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L241-L245` → after: `L910-L944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L910-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/308.js#L910-L944) · [Before (L241-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/308.js#L241-L245)

```diff
-     function tZ(ZZ, fZ, QZ) {
-       let aZ = ZZ.get(fZ);
-       return void 0 === aZ && (aZ = QZ(), aZ.catch((() => {
-         ZZ.get(fZ) === aZ && ZZ.delete(fZ)
-       })), ZZ.set(fZ, aZ)), aZ
+     function dk(kk) {
+       const ek = kk.webGpu ? (0, Sk.j)() : null;
+       if (null === ek || null === ik || null === Gk) return;
+       const Ck = Gk - ik;
+       (0, Xk.K)(Vk ? [{
+         value: "warm_rejoined",
+         amount: Ck
+       }] : function(kk, ek, Ck) {
+         if (!kk) return [{
+           value: "warm_app",
+           amount: Ck
+         }];
+         if (0 === ek.length) return [{
+           value: "warm_unstarted",
+           amount: Ck
+         }];
+ ... (19 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L247-L253` → after: `L946-L954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L946-L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/308.js#L946-L954) · [Before (L247-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/308.js#L247-L253)

```diff
-     async function iZ(ZZ, fZ, QZ) {
-       try {
-         const aZ = await createImageBitmap(fZ);
-         EZ(ZZ, QZ(aZ), [aZ])
-       } catch (aZ) {
-         eZ(`could not take an image (${String(aZ)})`)
-       }
+   },
+   42573: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       c: () => Xk
+     });
+     const Xk = {
+       Home: 0,
+       Play: 1,
+       Joined: 2
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L256-L290` → after: `L965-L968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L965-L968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/308.js#L965-L968) · [Before (L256-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/308.js#L256-L290)

```diff
-     function HZ(ZZ, fZ) {
-       const QZ = (0, rZ.d)(fZ);
-       return tZ(cZ, QZ, (async () => {
-         if ("string" !== typeof fZ) try {
-           return void await
-           function(ZZ, fZ) {
-             let {
-               sheetUrl: QZ,
-               key: aZ,
-               top: sZ,
-               size: GZ
-             } = fZ, pZ = AZ.get(QZ);
-             if (void 0 === pZ) {
-               const fZ = [];
-               pZ = {
-                 cells: fZ,
- ... (19 more removed lines; see GitHub link above)
+     function Tk(kk) {
+       Sk = {
+         scanned: !1
+       };
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L292-L297` → after: `L970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/308.js#L970) · [Before (L292-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/308.js#L292-L297)

```diff
-         const aZ = await createImageBitmap(await LZ(fZ));
-         EZ(ZZ, {
-           type: "sheet",
-           bitmap: aZ,
-           cells: QZ
-         }, [aZ])
+         return kk()
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L299` → after: `L972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/308.js#L972) · [Before (L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/308.js#L299)

```diff
-         AZ.delete(fZ)
+         Sk = null
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L302-L303` → after: `L975-L976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L975-L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/308.js#L975-L976) · [Before (L302-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/308.js#L302-L303)

```diff
-     async function UZ(ZZ, fZ) {
-       XZ();
+ 
+     function wk() {
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L305-L308` → after: `L978-L980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L978-L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/308.js#L978-L980) · [Before (L305-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/308.js#L305-L308)

```diff
-       if (null === QZ) return null;
-       if (await ZZ(QZ), uZ !== QZ) return null;
-       const aZ = await kZ(QZ, fZ);
-       return "drawn" === (null === aZ || void 0 === aZ ? void 0 : aZ.type) ? aZ.url : null
+       if (null === kk) return (0, Xk.b)();
+       const ek = (0, Xk.b)(!kk.scanned);
+       return kk.scanned = !0, ek
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L310-L315` → after: `L982-L990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L982-L990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/308.js#L982-L990) · [Before (L310-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/308.js#L310-L315)

```diff
- 
-     function kZ(ZZ, fZ, QZ) {
-       const aZ = ++oZ;
-       return new Promise((sZ => {
-         nZ.set(aZ, sZ), EZ(ZZ, fZ(aZ), QZ), dZ()
-       }))
+   },
+   42721: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       e: () => Xk
+     });
+     const Xk = {
+       webgpu: "rust_webgpu",
+       webgl: "rust_webgl2",
+       webgl1: "rust_webgl1"
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L317-L344` → after: `L992-L1004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L992-L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/308.js#L992-L1004) · [Before (L317-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/308.js#L317-L344)

```diff
-     async function VZ(ZZ, fZ, QZ) {
-       const aZ = XZ();
-       if (hZ) return "no_worker";
-       if (zZ > 0) return "late";
-       let sZ = !1;
-       const GZ = (async () => {
-         var GZ;
-         if (null === uZ && await aZ, null === uZ || sZ) return "no_worker";
-         const pZ = ZZ.slice(),
-           yZ = await kZ(uZ, (ZZ => ({
-             type: "levels",
-             id: ZZ,
-             png: pZ,
-             flipY: fZ,
-             bleed: QZ
-           })), [pZ.buffer]);
- ... (12 more removed lines; see GitHub link above)
+   },
+   42654: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       b: () => Vk,
+       f: () => wk,
+       j: () => ik,
+       n: () => Tk
+     });
+     var Xk = Ck(6484),
+       Sk = Ck(6481);
+ 
+     function Tk(kk) {
+       return null !== kk && void 0 !== kk && kk.sunShadow ? "all" : null !== kk && void 0 !== kk && kk.airShadow ? "air" : "none"
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L347-L354` → after: `L1007-L1010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR1007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L1007-L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/308.js#L1007-L1010) · [Before (L347-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/308.js#L347-L354)

```diff
-     function DZ(ZZ, fZ, QZ) {
-       return UZ((fZ => Promise.all([ZZ.top, ZZ.left, ZZ.right].map((ZZ => HZ(fZ, ZZ))))), (aZ => {
-         const {
-           top: sZ,
-           left: GZ,
-           right: pZ,
-           itemType: yZ
-         } = ZZ;
+     function wk(kk, ek) {
+       if (void 0 === kk.builtIn) return function(kk, ek) {
+         const Ck = kk.filter((kk => (0, Xk.r)([kk], ek))),
+           Sk = kk => Ck.some((ek => ek[kk]));
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L356-L363` → after: `L1012-L1014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR1012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L1012-L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/308.js#L1012-L1014) · [Before (L356-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/308.js#L356-L363)

```diff
-           type: "draw",
-           id: aZ,
-           top: (0, rZ.d)(sZ),
-           left: (0, rZ.d)(GZ),
-           right: (0, rZ.d)(pZ),
-           itemType: yZ,
-           size: fZ,
-           outlineWidth: QZ
+           sceneDepth: Sk("sceneDepth"),
+           sunShadow: Sk("sunShadow"),
+           airShadow: Sk("airShadow")
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L365` → after: `L1016-L1021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR1016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L1016-L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/308.js#L1016-L1021) · [Before (L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/308.js#L365)

```diff
-       }))
+       }(kk.variants, ek);
+       return {
+         sceneDepth: (0, Sk.g)(ek) && Sk.c[kk.builtIn].sceneDepth,
+         sunShadow: !1,
+         airShadow: !1
+       }
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L368-L388` → after: `L1024-L1035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR1024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L1024-L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/308.js#L1024-L1035) · [Before (L368-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/308.js#L368-L388)

```diff
-     function YZ(ZZ, fZ, QZ, aZ) {
-       return UZ((QZ => function(ZZ, fZ, QZ) {
-         return tZ(bZ, fZ, (async () => {
-           const {
-             texture: aZ,
-             ...sZ
-           } = await QZ();
-           await iZ(ZZ, await SZ(aZ), (ZZ => ({
-             type: "model",
-             name: fZ,
-             bitmap: ZZ,
-             geometry: sZ
-           })))
-         }))
-       }(QZ, ZZ, fZ)), (fZ => ({
-         type: "drawModel",
- ... (5 more removed lines; see GitHub link above)
+     function ik(kk, ek) {
+       return ek && function(kk) {
+         return Gk.test(kk)
+       }(kk) ? `${kk}_spot` : kk
+     }
+     const Gk = new RegExp(`^(${["builtin","builtin_plantless"].join("|")})_levers\\d+$`);
+ 
+     function Vk(kk) {
+       if (void 0 === kk.builtIn) return "compiled";
+       const ek = kk.plantless ? "builtin_plantless" : "builtin",
+         Ck = (0, Sk.f)(kk.builtIn);
+       return 0 === Ck ? ek : `${ek}_levers${Ck}`
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L391` → after: `L1038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR1038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/308.js#L1038) · [Before (L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/308.js#L391)

```diff
-   42108: (ZZ, fZ, QZ) => {
+   42258: (kk, ek, Ck) => {
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L393` → after: `L1040-L1042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR1040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L1040-L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/308.js#L1040-L1042) · [Before (L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/308.js#L393)

```diff
-       d: () => sZ
+       d: () => ik,
+       f: () => Tk,
+       h: () => Vk
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L395-L434` → after: `L1044-L1062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR1044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L1044-L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/308.js#L1044-L1062) · [Before (L395-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/308.js#L395-L434)

```diff
-     const aZ = {
-       wait: function(ZZ) {
-         return new Promise((fZ => {
-           setTimeout(fZ, ZZ)
-         }))
-       },
-       stallMs: 2e4
-     };
-     class sZ {
-       constructor(ZZ) {
-         let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-           QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : aZ;
-         this.url = ZZ, this.options = fZ, this.timing = QZ, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = ZZ
-       }
-       ready() {
-         if (null === this.fetched) {
- ... (24 more removed lines; see GitHub link above)
+     var Xk = Ck(6);
+     const Sk = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;
+ 
+     function Tk(kk) {
+       if (kk instanceof WebAssembly.RuntimeError) return !0;
+       const ek = kk instanceof Error ? kk.stack : void 0;
+       return "string" === typeof ek && Sk.test(ek)
+     }
+     const wk = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;
+ 
+     function ik(kk) {
+       var ek;
+       let Ck = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
+       if (!(kk instanceof Error) || !wk.test(kk.message)) return {};
+       if (!("detached" in Ck)) return {
+         arrayBufferDetached: "absent"
+ ... (3 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L436-L469` → after: `L1064-L1077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR1064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L1064-L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/308.js#L1064-L1077) · [Before (L436-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/308.js#L436-L469)

```diff
-       async fetchWhole(ZZ, fZ) {
-         const QZ = new AbortController;
-         let aZ;
-         const sZ = () => {
-             clearTimeout(aZ), aZ = setTimeout((() => {
-               QZ.abort()
-             }), this.timing.stallMs)
-           },
-           GZ = () => {
-             QZ.abort()
-           };
-         fZ.addEventListener("abort", GZ, {
-           once: !0
-         }), sZ();
-         try {
-           var pZ;
- ... (18 more removed lines; see GitHub link above)
+     }
+     const Gk = 500;
+ 
+     function Vk(kk) {
+       let ek = "[object Object]";
+       try {
+         ek = String(kk)
+       } catch {}
+       if ("[object Object]" !== ek) return ek;
+       try {
+         var Ck, Xk;
+         return null !== (Ck = null === (Xk = JSON.stringify(kk)) || void 0 === Xk ? void 0 : Xk.slice(0, Gk)) && void 0 !== Ck ? Ck : ek
+       } catch {
+         return ek
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/309.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/309.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/309.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/309.js#L4)

```diff
-   42114: (ZZ, fZ, QZ) => {
+   42269: (kk, ek, Ck) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L6` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/309.js#L6-L10) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/309.js#L6)

```diff
-       rasterNametag: () => pZ
+       ITEM_FILES_WITHOUT_SPRITE: () => ik,
+       ITEM_SPRITES: () => Tk,
+       ITEM_SPRITES_WITHOUT_FILE: () => wk,
+       ITEM_SPRITE_RUNS: () => Sk,
+       MAX_SPRITE_ITEM_ID: () => Xk
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L8-L50` → after: `L12-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L12-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/309.js#L12-L16) · [Before (L8-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/309.js#L8-L50)

```diff
-     var aZ = QZ(42120),
-       sZ = QZ(42129),
-       GZ = QZ(42205);
-     async function pZ(ZZ) {
-       var fZ;
-       await GZ.l.load();
-       const QZ = {
-           name: ZZ.name,
-           info: null,
-           colour: null !== (fZ = ZZ.nameColour) && void 0 !== fZ ? fZ : "default",
-           ranks: ZZ.ranks,
-           effects: [],
-           health: null,
-           lg: null,
-           hideNameSeed: null,
-           player: !ZZ.isYou && void 0 === ZZ.relation
- ... (27 more removed lines; see GitHub link above)
+     const Xk = 14758,
+       Sk = "$######$################################################%=####################################################################################################################################################$########################################$#################### … [truncated]
+       Tk = "unloaded|dirt|coarse_dirt|sand|clay|gravel|snow|log_maple|log_pine|log_plum|log_cedar|log_aspen|log_jungle|planks_maple|planks_aspen|planks_plum|planks_jungle|planks_pine|planks_cedar|stripped_maple_log|stripped_aspen_log|stripped_plum_log|stripped_jungle_log|stripped … [truncated]
+       wk = "############################################################################################################################################4+##&###############%####$##3########################0######&#####&####$%###############<#####$#&###%##########'*######G%#####-$ … [truncated]
+       ik = "amethite_armour_2|astral_armour_2|beetroot_plant_stage0|beetroot_plant_stage1|beetroot_plant_stage2|berry_bush_stage0|book_page|camel_painting_option2|carrot_plant_stage0|carrot_plant_stage1|carrot_plant_stage2|crimson_trapdoor|cursemetal_armour_2|date_pudding_option2 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/310.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/310.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/310.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/310.js#L4-L6)

```diff
-   44970: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => yZ
+   42306: (kk, ek, Ck) => {
+     Ck.r(ek), Ck.d(ek, {
+       rasterNametag: () => wk
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L8-L26` → after: `L8-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L8-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/310.js#L8-L33) · [Before (L8-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/310.js#L8-L26)

```diff
-     var aZ = QZ(42589),
-       sZ = QZ(2662),
-       GZ = QZ(5046);
-     const pZ = 1e3;
- 
-     function yZ(ZZ) {
-       let fZ;
-       const QZ = () => {
-           clearTimeout(fZ);
-           const ZZ = (0, GZ.x)(),
-             QZ = (0, aZ.i)(ZZ);
-           null !== QZ && (fZ = setTimeout(yZ, Math.min(QZ - ZZ + pZ, sZ.c)))
-         },
-         yZ = () => {
-           ZZ(), QZ()
-         },
- ... (3 more removed lines; see GitHub link above)
+     var Xk = Ck(42309),
+       Sk = Ck(42312),
+       Tk = Ck(42399);
+     async function wk(kk) {
+       var ek;
+       await Tk.j.load();
+       const Ck = {
+           name: kk.name,
+           info: null,
+           colour: null !== (ek = kk.nameColour) && void 0 !== ek ? ek : "default",
+           ranks: kk.ranks,
+           effects: [],
+           health: null,
+           ki: null,
+           hideNameSeed: null,
+           player: !kk.isYou && void 0 === kk.relation
+ ... (10 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L30-L34` → after: `L37-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L37-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/310.js#L37-L43) · [Before (L30-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/310.js#L30-L34)

```diff
-   44962: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => GZ,
-       g: () => pZ,
-       h: () => sZ
+   42277: (kk, ek, Ck) => {
+     Ck.r(ek), Ck.d(ek, {
+       holdPreviewsLow: () => Tk.f,
+       openLiveFigure: () => fk,
+       pageRenderBackend: () => yk.R,
+       rasterNametag: () => Ak.rasterNametag,
+       yoursOnly: () => Uk
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L36-L75` → after: `L45-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L45-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/310.js#L45-L55) · [Before (L36-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/310.js#L36-L75)

```diff
-     var aZ = QZ(42144);
- 
-     function sZ(ZZ) {
-       const fZ = new Map;
-       for (const aZ of ZZ) {
-         var QZ;
-         if (aZ) fZ.set(aZ.currency, (null !== (QZ = fZ.get(aZ.currency)) && void 0 !== QZ ? QZ : 0) + aZ.amount)
-       }
-       return [...fZ].map((ZZ => {
-         let [fZ, QZ] = ZZ;
-         return {
-           currency: fZ,
-           amount: QZ
-         }
-       }))
-     }
- ... (24 more removed lines; see GitHub link above)
+     var Xk = Ck(5027),
+       Sk = Ck(40190),
+       Tk = Ck(42283),
+       wk = Ck(42290),
+       ik = Ck(6314),
+       Gk = Ck(7119);
+     var Vk = Ck(42292),
+       Yk = Ck(42296);
+     const dk = 16,
+       uk = 40;
+     let Kk = null;
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L78-L83` → after: `L58-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L58-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/310.js#L58-L73) · [Before (L78-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/310.js#L78-L83)

```diff
-       const QZ = [ZZ.newLevel, fZ.newLevel].filter((ZZ => null !== ZZ));
-       return {
-         keys: [...ZZ.keys, ...fZ.keys],
-         xp: ZZ.xp + fZ.xp,
-         rewards: sZ([...ZZ.rewards, ...fZ.rewards]),
-         newLevel: 0 === QZ.length ? null : Math.max(...QZ)
+       let {
+         canvas: Ck,
+         x: Xk,
+         width: Sk
+       } = kk;
+       if (0 === Sk || 0 === Ck.height) return null;
+       if (Kk ??= document.createElement("canvas").getContext("2d", {
+           willReadFrequently: !0
+         }), null === Kk) return null;
+       const Tk = Kk.canvas;
+       Tk.height = Math.min(Ck.height, ek), Tk.width = Math.max(1, Math.round(Sk * Tk.height / Ck.height));
+       const wk = Kk;
+       return wk.imageSmoothingQuality = "high", wk.drawImage(Ck, Xk, 0, Sk, Ck.height, 0, 0, Tk.width, Tk.height), {
+         cols: Tk.width,
+         rows: Tk.height,
+         pixels: wk.getImageData(0, 0, Tk.width, Tk.height).data
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L86-L124` → after: `L76-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L76-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/310.js#L76-L143) · [Before (L86-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/310.js#L86-L124)

```diff
-   },
-   44931: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => qZ
-     });
-     var aZ = QZ(4768),
-       sZ = QZ(4775),
-       GZ = QZ(42574),
-       pZ = QZ(42606),
-       yZ = QZ(44939),
-       rZ = QZ(39965),
-       NZ = QZ(42589),
-       gZ = QZ(42144),
-       IZ = QZ(44946),
-       CZ = QZ(4761);
-     class KZ {
- ... (23 more removed lines; see GitHub link above)
+     var Jk = Ck(758),
+       Pk = Ck(5199);
+     const xk = 30,
+       ck = 1e4;
+     var Ak = Ck(42306),
+       yk = Ck(42433);
+     const Uk = !1,
+       Rk = (lk = {
+         joinedAt: Tk.H,
+         playable: Tk.I
+       }, {
+         minGapMs: () => {
+           const kk = lk.joinedAt();
+           return null !== kk && pk() - kk >= 1500 && !lk.playable() ? 1e3 : 250
+         },
+         now: pk = () => performance.now()
+ ... (52 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L126-L148` → after: `L145-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L145-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/310.js#L145-L207) · [Before (L126-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/310.js#L126-L148)

```diff
-           return this.isUnclaimed(fZ) && (null === ZZ || (null === (QZ = (0, aZ.i)(fZ)) || void 0 === QZ ? void 0 : QZ.scope) === ZZ)
-         })).sort(((ZZ, fZ) => this.record.unlocks[ZZ] - this.record.unlocks[fZ]))
-       }
-       getClaimableKeys(ZZ) {
-         let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-         return this.getUnclaimedKeys(fZ).filter((fZ => this.pC.givesClaimAt(fZ, ZZ)))
-       }
-       getCounter(ZZ, fZ) {
-         var QZ;
-         return ZZ === sZ.pb && sZ.G.includes(fZ) ? this.getDerivedCounters()[fZ] : null !== (QZ = this.record.counters[(0, aZ.e)(ZZ, fZ)]) && void 0 !== QZ ? QZ : 0
-       }
-       getDerivedCounters() {
-         const {
-           shown: ZZ
-         } = this.release;
-         let fZ = 0;
- ... (7 more removed lines; see GitHub link above)
+           kk.setCosmetic(wk, null !== (Xk = ek.cosmetics[wk]) && void 0 !== Xk ? Xk : (0, Pk.d)(wk))
+         }
+         const Sk = Promise.all(Jk.s.map((ek => kk.untilDrawn(ek)))).then((() => {
+             var ek;
+             return null === (ek = kk.untilShown) || void 0 === ek ? void 0 : ek.call(kk)
+           })).then((() => !0)),
+           Tk = new Promise((kk => {
+             setTimeout((() => {
+               Ck((() => {
+                 kk(!1)
+               }))
+             }), ck)
+           }));
+         return Promise.race([Sk, Tk])
+       }(Kk, ek, Tk.e))).then((async kk => {
+         if (!Ak && Kk.isReady() && (Zk = kk, await qk() && kk)) return (0, Vk.d)(Kk.dev.canvas(), (() => !Ak && Kk.isReady()), Gk, xk, ak(!1))
+ ... (47 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L350-L714` → after: `L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/310.js#L212) · [Before (L350-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/310.js#L350-L714)

```diff
-   44959: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       AchievementClientState: () => hZ,
-       achievementClientState: () => JZ
-     });
-     var aZ = QZ(155),
-       sZ = QZ(23),
-       GZ = QZ(42574),
-       pZ = QZ(43044),
-       yZ = QZ(42606),
-       rZ = QZ(4768),
-       NZ = QZ(44946),
-       gZ = QZ(44944),
-       IZ = QZ(44962),
-       CZ = QZ(44970),
-       KZ = QZ(44931),
- ... (349 more removed lines; see GitHub link above)
+   42290: (kk, ek, Ck) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L717-L719` → after: `L215-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L215-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/310.js#L215-L216) · [Before (L717-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/310.js#L717-L719)

```diff
-       f: () => uZ,
-       i: () => vZ,
-       m: () => IZ
+       d: () => Sk,
+       f: () => wk
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L721-L847` → after: `L218-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L218-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/310.js#L218-L220) · [Before (L721-L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/310.js#L721-L847)

```diff
-     var aZ = QZ(39965);
-     const sZ = !1,
-       GZ = 12e3,
-       pZ = 101,
-       yZ = aZ.b,
-       rZ = (() => {
-         const ZZ = (GZ / 1e3) ** (1 / (pZ - 2)),
-           fZ = 1e3 / yZ,
-           QZ = [0, 0];
-         for (let aZ = 2; aZ <= pZ; aZ++) QZ.push(QZ[aZ - 1] + Math.round(fZ * ZZ ** (aZ - 2)) * yZ);
-         return QZ
-       })();
- 
-     function NZ(ZZ) {
-       return ZZ < pZ ? rZ[ZZ + 1] - rZ[ZZ] : GZ
-     }
- ... (111 more removed lines; see GitHub link above)
+     const Xk = 4e5,
+       Sk = 16e5,
+       Tk = 2;
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L850-L948` → after: `L223-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L223-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/310.js#L223-L225) · [Before (L850-L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/310.js#L850-L948)

```diff
-       return rZ(ZZ).filter((aZ => {
-         const sZ = ZZ.achievements[aZ].progress;
-         return (null === sZ || void 0 === sZ ? void 0 : sZ.counter) === fZ && sZ.target > QZ
-       }))
-     }
- 
-     function IZ(ZZ) {
-       const fZ = fZ => (0, sZ.g)(ZZ.scope, fZ),
-         QZ = fZ => (0, sZ.g)(ZZ.scope, fZ, "counter");
-       return Object.keys(ZZ.achievements).every(fZ) && Object.keys(ZZ.counters).every(QZ) ? ZZ : {
-         ...ZZ,
-         achievements: (0, aZ.n)(ZZ.achievements, fZ),
-         counters: (0, aZ.n)(ZZ.counters, QZ)
-       }
-     }
-     class CZ {
- ... (83 more removed lines; see GitHub link above)
+       let [Sk, wk] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [kk, ek], ik = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Xk, Gk = Math.min(Number.isFinite(Ck) && Ck > 0 ? Ck : 1, Tk);
+       const Vk = Math.max(0, Sk, kk) * Math.max(0, wk, ek) * Gk * Gk;
+       return Vk > ik && (Gk *= Math.sqrt(ik / Vk)), [Math.max(1, Math.floor(Math.max(0, kk) * Gk)), Math.max(1, Math.floor(Math.max(0, ek) * Gk))]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/311.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/311.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L4` → after: `L4-L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L4-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/311.js#L4-L785) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/311.js#L4)

```diff
-   42213: (ZZ, fZ, QZ) => {
+   45039: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       c: () => dk
+     });
+     var Xk = Ck(1644),
+       Sk = Ck(1244);
+     const Tk = "canvas gave no texture",
+       wk = 8,
+       ik = 5,
+       Gk = "canvasTextureLines",
+       Vk = /^(game|preview) (missing|back|long) (none|threw|stuck) (\d+) (\d+)$/;
+ 
+     function Yk(kk) {
+       try {
+         var ek;
+         const Ck = Number(null !== (ek = sessionStorage.getItem(Gk)) && void 0 !== ek ? ek : 0);
+ ... (766 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L6-L15` → after: `L787-L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L787-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/311.js#L787-L823) · [Before (L6-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/311.js#L6-L15)

```diff
-       return QZ(42221)
-     }
- 
-     function sZ() {
-       return QZ(42230)
-     }
- 
-     function GZ(ZZ) {
-       return ["pl", "ru", "tr", "uk", "vi"].includes(ZZ)
-     }
+       return (0, Sk.q)().catch((() => null))
+     }
+ 
+     function Gk(kk, ek, Ck) {
+       return Vk(kk, (async () => {
+         var kk;
+         const Ck = await ik(),
+           Xk = null === Ck ? null : ek(Ck),
+           Sk = null !== (kk = null === Xk || void 0 === Xk ? void 0 : Xk.slice(Xk.lastIndexOf("/") + 1)) && void 0 !== kk ? kk : null;
+         return "Player_Atlas" === Sk ? null : Sk
+       }), Ck)
+     }
+     async function Vk(kk, ek, Ck) {
+       if (null !== kk) {
+         const Ck = await ek(),
+           Xk = null === Ck ? null : kk.textureUrl(Ck);
+ ... (21 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L18-L26` → after: `L826-L1064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L826-L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/311.js#L826-L1064) · [Before (L18-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/311.js#L18-L26)

```diff
-       g: () => aZ,
-       h: () => sZ
-     })
-   },
-   42221: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
-   },
-   42230: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
+       e: () => ik,
+       i: () => Sk,
+       m: () => Tk
+     });
+     const Xk = 1e3;
+ 
+     function Sk() {
+       Gk((() => {
+         window.location.reload()
+       }))
+     }
+ 
+     function Tk() {
+       return new Promise((() => {}))
+     }
+ 
+ ... (223 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/312.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/312.js` (54 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5)

#### 1. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L4-L958` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/312.js#L4) · [Before (L4-L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/312.js#L4-L958)

```diff
-   42259: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => aZ,
-       d: () => sZ
-     });
-     const aZ = "renderer",
-       sZ = "bloxdRenderer"
-   },
-   42254: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => nQ,
-       f: () => hf,
-       h: () => Nf,
-       l: () => AQ,
-       n: () => Lf,
-       o: () => Vf,
- ... (939 more removed lines; see GitHub link above)
+   44960: (kk, ek, Ck) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L960-L1002` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/312.js#L6) · [Before (L960-L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/312.js#L960-L1002)

```diff
-       const fZ = ZZ instanceof dZ.b ? ZZ.trap : ZZ,
-         {
-           name: QZ,
-           message: aZ
-         } = null !== fZ && void 0 !== fZ ? fZ : {};
-       return "InvalidStateError" === QZ && "string" === typeof aZ && (aZ.startsWith("GPUDevice.") || uQ.test(aZ))
-     }
- 
-     function zQ(ZZ, fZ) {
-       return ZZ === nQ ? vQ(fZ) ? "start_failed" : null : qQ(fZ) ? "frames_refused" : null
-     }
- 
-     function hQ(ZZ) {
-       const fZ = ZZ;
-       return "function" === typeof fZ.rT && "function" === typeof fZ.jT ? fZ : null
-     }
- ... (27 more removed lines; see GitHub link above)
+       return `hidden ${kk.changes} changes, ${Math.round(kk.hiddenMs)} ms`
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1108-L1110` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/312.js#L10) · [Before (L1108-L1110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/312.js#L1108-L1110)

```diff
-       e: () => pZ,
-       h: () => sZ,
-       j: () => GZ
+       g: () => Xk
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1122-L1132` → after: `L13-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/312.js#L13-L14) · [Before (L1122-L1132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/312.js#L1122-L1132)

```diff
-       constructor(ZZ) {
-         var fZ, QZ;
-         this.lossSeen = !1, this.restoredSeen = !1, this.wake = null, this.target = void 0, this.onLost = ZZ => {
-           var fZ;
-           ZZ.preventDefault(), this.lossSeen = !0, this.restoredSeen = !1, null === (fZ = this.wake) || void 0 === fZ || fZ.call(this)
-         }, this.onRestored = () => {
-           var ZZ;
-           this.restoredSeen = !0, null === (ZZ = this.wake) || void 0 === ZZ || ZZ.call(this)
-         };
-         const aZ = ZZ;
-         this.target = "function" === typeof(null === aZ || void 0 === aZ ? void 0 : aZ.addEventListener) && "function" === typeof aZ.removeEventListener ? aZ : null, null === (fZ = this.target) || void 0 === fZ || fZ.addEventListener("webglcontextlost", this.onLost), null === (QZ … [truncated]
+       constructor() {
+         this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1134-L1150` → after: `L16-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/312.js#L16-L17) · [Before (L1134-L1150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/312.js#L1134-L1150)

```diff
-       waitForRestore() {
-         if (null === this.target) return Promise.resolve("no_loss_event");
-         const ZZ = Date.now();
-         return new Promise((fZ => {
-           let QZ = null;
-           const sZ = ZZ => {
-               this.wake = null, null !== QZ && clearTimeout(QZ), fZ(ZZ)
-             },
-             GZ = () => {
-               if (this.restoredSeen) return void sZ("restored");
-               null !== QZ && clearTimeout(QZ);
-               const fZ = Date.now() - ZZ,
-                 pZ = this.lossSeen ? aZ : 1e3;
-               fZ >= pZ ? sZ(this.lossSeen ? "not_restored" : "no_loss_event") : QZ = setTimeout(GZ, pZ - fZ)
-             };
-           this.wake = GZ, GZ()
- ... (1 more removed lines; see GitHub link above)
+       changed(kk) {
+         this.changes++, document.hidden ? this.hiddenSinceMs = kk : this.hiddenSinceMs >= 0 && (this.hiddenMs += kk - this.hiddenSinceMs, this.hiddenSinceMs = -1)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1152-L1154` → after: `L19-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L19-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/312.js#L19-L23) · [Before (L1152-L1154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/312.js#L1152-L1154)

```diff
-       stop() {
-         var ZZ, fZ;
-         this.wake = null, null === (ZZ = this.target) || void 0 === ZZ || ZZ.removeEventListener("webglcontextlost", this.onLost), null === (fZ = this.target) || void 0 === fZ || fZ.removeEventListener("webglcontextrestored", this.onRestored)
+       totals(kk) {
+         return {
+           changes: this.changes,
+           hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? kk - this.hiddenSinceMs : 0)
+         }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1157-L1218` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/312.js#L26-L27) · [Before (L1157-L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/312.js#L1157-L1218)

```diff
-   },
-   42316: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => rZ,
-       g: () => gZ,
-       h: () => NZ
-     });
-     var aZ = QZ(1631),
-       sZ = QZ(1018);
-     const GZ = "wasmNoContextWaited",
-       pZ = "wasmNoContextBlockedAt",
-       yZ = sZ.c + 1e4;
- 
-     function rZ(ZZ, fZ) {
-       return ZZ && (0, aZ.f)(pZ, fZ, aZ.c), (0, aZ.f)(GZ, fZ, aZ.c) ? "full" : ZZ && NZ(fZ) > 0 ? "blockLeft" : null
-     }
- ... (46 more removed lines; see GitHub link above)
+   },
+   44964: (kk, ek, Ck) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1220-L1226` → after: `L29-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L29-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/312.js#L29-L62) · [Before (L1220-L1226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/312.js#L1220-L1226)

```diff
-       var fZ;
-       const QZ = (0, sZ.pageOperatingSystem)();
-       return null !== (fZ = function(ZZ, fZ, QZ) {
-         return "android" !== fZ || QZ || "webgl" !== ZZ ? void 0 : GZ
-       }(ZZ, QZ, (0, sZ.isMobileApp)())) && void 0 !== fZ ? fZ : function(ZZ, fZ, QZ) {
-         return "windows" !== fZ || "webgl" !== ZZ && "webgpu" !== ZZ || "capped" !== QZ ? void 0 : pZ
-       }(ZZ, QZ, aZ.c.cpu_warm_links_v1)
+       return "string" === typeof kk ? kk : kk.key
+     }
+     Ck.d(ek, {
+       c: () => Sk,
+       d: () => Xk
+     });
+     class Sk {
+       constructor(kk, ek) {
+         this.layout = ek, this.layers = new Map;
+         const Ck = kk.split("\n"),
+           Xk = ek.imagesPerAtlas.reduce(((kk, ek) => kk + ek), 0);
+         Ck.length === Xk && ek.blockAtlasUrls.length === ek.imagesPerAtlas.length ? Ck.forEach(((kk, ek) => {
+           this.layers.set(kk, ek)
+         })) : console.warn(`[blockIcon] icons draw from texture files: ${Ck.length} texture names for the built atlas's ${Xk} layers`)
+       }
+       cell(kk, ek) {
+ ... (18 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1229` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/312.js#L65) · [Before (L1229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/312.js#L1229)

```diff
-   42249: (ZZ, fZ, QZ) => {
+   44972: (kk, ek, Ck) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1236-L1237` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/312.js#L71) · [Before (L1236-L1237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/312.js#L1236-L1237)

```diff
-       l: () => Cf,
-       n: () => wZ,
+       m: () => Gk,
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1239-L1253` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/312.js#L73) · [Before (L1239-L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/312.js#L1239-L1253)

```diff
-       q: () => lZ,
-       u: () => sf,
-       x: () => pf,
-       z: () => Af,
-       A: () => bf,
-       C: () => If,
-       F: () => Qf,
-       H: () => Nf,
-       I: () => Sf,
-       L: () => Wf,
-       P: () => gf,
-       R: () => zf,
-       T: () => Kf,
-       U: () => yf,
-       W: () => Lf
+       r: () => ik
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1255-L1323` → after: `L75-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L75-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/312.js#L75-L88) · [Before (L1255-L1323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/312.js#L1255-L1323)

```diff
-     var aZ = QZ(155),
-       sZ = QZ(20),
-       GZ = QZ(6982),
-       pZ = QZ(116),
-       yZ = QZ(796),
-       rZ = QZ(6311),
-       NZ = QZ(2475),
-       gZ = QZ(1024),
-       IZ = QZ(1018),
-       CZ = QZ(34),
-       KZ = QZ(2466),
-       vZ = QZ(1003),
-       uZ = QZ(42254),
-       qZ = QZ(42310),
-       zZ = QZ(42316),
-       hZ = QZ(42282),
- ... (53 more removed lines; see GitHub link above)
+     var Xk = Ck(2417),
+       Sk = Ck(26);
+     const Tk = {
+       pageDraws: 0,
+       modelPageDraws: 0,
+       textureMs: 0,
+       rasterMs: 0,
+       encodeMs: 0,
+       modelMs: 0,
+       maxMs: 0,
+       workerDraws: 0,
+       workerAskedMs: -1,
+       workerStartedMs: -1
+     };
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1326-L1346` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/312.js#L91) · [Before (L1326-L1346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/312.js#L1326-L1346)

```diff
-       let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
-           ...(0, uZ.n)(),
-           override: () => (0, uZ.Z)(!1)
-         },
-         fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : PZ;
-       try {
-         const QZ = fZ();
-         if (null === QZ) return !1;
-         const aZ = (0, uZ.Vb)(ZZ);
-         if (!("gpu" in aZ) || aZ.heldBack && (!ZZ.windows() || !(0, uZ.x)(QZ.family))) return !1;
-         if ("windows" === QZ.os && "qualcomm" === QZ.vendor && void 0 === (0, uZ.o)(ZZ, aZ)) return !1;
-         const sZ = "windows" === QZ.os && "intel_gen9" === QZ.family,
-           GZ = {
-             intelGen9: sZ,
-             webGlArm: sZ ? null : (0, uZ.w)(QZ.gpuClass, QZ.family, tZ.siteUsed),
-             webGlDefaultFamily: (0, uZ.Qb)(QZ.os, QZ.family)
- ... (5 more removed lines; see GitHub link above)
+       return (0, Xk.n)("frame")
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1353-L1365` → after: `L95-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L95-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/312.js#L95-L101) · [Before (L1353-L1365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/312.js#L1353-L1365)

```diff
-       let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
-       switch (ZZ) {
-         case "override":
-           return `override:${null!==fZ&&void 0!==fZ?fZ:"unknown"}`;
-         case "setting":
-           return `setting:${(0,DZ.l)(!1,QZ)}`;
-         case "claim":
-           return "claim:diag";
-         case "pack":
-         case "default":
-           return ZZ;
-         default:
-           return ZZ
+       if (!wk()) return ek();
+       const Ck = performance.now();
+       try {
+         return ek()
+       } finally {
+         const ek = performance.now() - Ck;
+         Tk[kk] += ek, Tk.maxMs = Math.max(Tk.maxMs, ek)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1375` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/312.js#L106) · [Before (L1375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/312.js#L1375)

```diff
-       mZ = ZZ
+       wk() && (kk ? Tk.modelPageDraws++ : Tk.pageDraws++)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1380` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/312.js#L110) · [Before (L1380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/312.js#L1380)

```diff
-       xZ = !0
+       wk() && Tk.workerDraws++
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1384` → after: `L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/312.js#L114) · [Before (L1384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/312.js#L1384)

```diff
-       return xZ
+       wk() && Tk.workerAskedMs < 0 && (Tk.workerAskedMs = performance.now())
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1389` → after: `L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/312.js#L118) · [Before (L1389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/312.js#L1389)

```diff
-       BZ = !0
+       wk() && Tk.workerStartedMs < 0 && (Tk.workerStartedMs = performance.now())
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1397` → after: `L127-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L127-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/312.js#L127-L129) · [Before (L1397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/312.js#L1397)

```diff
-       return mZ
+       return {
+         ...Tk
+       }
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1400-L1407` → after: `L174-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L174-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/312.js#L174-L188) · [Before (L1400-L1407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/312.js#L1400-L1407)

```diff
- 
-     function sf(ZZ) {
-       af = ZZ, (0, gZ.e)(ZZ), KZ.b.noteOpened()
-     }
-     const Gf = "wasmClientRenderLost";
- 
-     function pf() {
-       CZ.m.setItem(Gf, !0)
+     const nk = new Map,
+       fk = new Map,
+       Zk = new Map,
+       ak = new Map;
+ 
+     function qk(kk) {
+       const ek = new Promise(((ek, Ck) => {
+         const Xk = new Image;
+         Xk.crossOrigin = "anonymous", Xk.fetchPriority = "high", Xk.onload = () => {
+           ek(Xk)
+         }, Xk.onerror = () => {
+           Ck(new Error(`A block icon's texture did not load: ${kk.slice(0,100)}`))
+         }, Xk.src = kk
+       }));
+       return (0, Gk.f)(ek)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1410-L1411` → after: `L191-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L191-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/312.js#L191-L200) · [Before (L1410-L1411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/312.js#L1410-L1411)

```diff
-     function yf() {
-       return !0 === CZ.m.getItem(Gf)
+     function bk(kk) {
+       let ek = ak.get(kk);
+       if (void 0 === ek) {
+         ek = (0, ik.g)(qk(kk), Qk, "the block atlas sheet timed out"), ak.set(kk, ek);
+         const Ck = () => {
+           ak.delete(kk)
+         };
+         ek.then(Ck, Ck)
+       }
+       return ek
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1414-L1415` → after: `L203-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L203-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/312.js#L203-L210) · [Before (L1414-L1415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/312.js#L1414-L1415)

```diff
-     function rf() {
-       af = null
+     function rk(kk) {
+       var ek, Ck;
+       Ak || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${kk}`), Ak = !0, null === (ek = Jk) || void 0 === ek || ek.terminate(), Jk = null, Pk = null, nk.clear(), Zk.clear(), fk.clear();
+       for (const {
+           answer: Xk
+         }
+         of lk.values()) Xk(null);
+       lk.clear(), null === (Ck = pk) || void 0 === Ck || Ck()
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1419` → after: `L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/312.js#L214) · [Before (L1419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/312.js#L1419)

```diff
-       return af
+       return null !== Pk
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1423-L1424` → after: `L218-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L218-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/312.js#L218-L222) · [Before (L1423-L1424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/312.js#L1423-L1424)

```diff
-       if (null === TZ) {
-         CZ.j.removeItem("wasmLastPick"), CZ.j.removeItem("wasmGuessVerdict");
+       return (0, Yk.g)(), xk ??= async function() {
+         if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
+         if ("page" === Xk.c.ios_icon_worker_v1 && (0, Sk.isWebKit)()) return;
+         const kk = performance.now();
+         Uk = kk;
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1426-L1436` → after: `L224-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L224-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/312.js#L224-L234) · [Before (L1426-L1436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/312.js#L1426-L1436)

```diff
-           localStorage.removeItem("wasmClientMisdrawnGpu"), localStorage.removeItem("wasmClientGameGpu")
-         } catch {}(0, gZ.m)(), TZ = (0, vZ.m)().then((() => (0, uZ.S)(MZ.f))).then((ZZ => (KZ.b.notePick(ZZ, (0, pZ.pageOperatingSystem)()), function(ZZ) {
-           if (null !== ZZ && !("missing" in ZZ) && "not_requested" === ZZ.reason) try {
-             (0, VZ.g)({
-               id: "device.webgpu_not_requested",
-               value: YZ(ZZ.source, (0, uZ.X)())
-             })
-           } catch (fZ) {
-             console.error("Failed to report device.webgpu_not_requested", fZ)
-           }
-         }(ZZ), QZ.e(353).then((() => QZ(45787))).then((ZZ => {
+           Jk = await async function() {
+             return await Tk.ready(), Tk.start()
+           }()
+         } catch (Vk) {
+           return void rk(`did not start (${String(Vk)})`)
+         }
+         let ek = () => {};
+         const Ck = new Promise((kk => {
+           ek = kk
+         }));
+         Jk.onmessage = Ck => {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1438` → after: `L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/312.js#L236) · [Before (L1438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/312.js#L1438)

```diff
-             scheduleWebGpuOffReset: fZ
+             data: Xk
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1440-L1445` → after: `L238-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L238-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/312.js#L238-L252) · [Before (L1440-L1445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/312.js#L1440-L1445)

```diff
-           fZ()
-         }), (ZZ => {
-           console.warn("The WebGPU setting's off reset didn't load", ZZ)
-         })), null === ZZ || (0, uZ.D)(ZZ) && (0, uZ.F)(ZZ) || (0, zZ.g)(), null === ZZ || (0, uZ.D)(ZZ) || (RZ = XZ.d[ZZ.backend], sZ.e.followGameGpu("webgpu" === ZZ.backend ? ZZ.adapter : null), "webgpu" === ZZ.backend && (0, kZ.f)()), ZZ)))
-       }
-       return TZ
+           if ("started" === Xk.type) Pk = Jk, Rk = performance.now() - kk, (0, Yk.j)(), ek();
+           else if ("failed" === Xk.type) rk(`failed a draw (${Xk.message})`);
+           else {
+             var Sk;
+             const kk = lk.get(Xk.id);
+             kk && (kk.icon && ((0, wk.g)(Xk.id), (0, Yk.o)()), kk.answer(Xk), lk.delete(Xk.id)), null === (Sk = pk) || void 0 === Sk || Sk()
+           }
+         }, Jk.onerror = kk => {
+           kk.preventDefault(), rk(`stopped (${kk.message||"its script did not load or run"})`), ek()
+         };
+         const Gk = `did not start in ${uk/1e3} s`;
+         await (0, ik.g)(Ck, uk, Gk).catch((() => {
+           rk(Gk)
+         }))
+       }(), xk
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1449-L1460` → after: `L256-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L256-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/312.js#L256-L268) · [Before (L1449-L1460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/312.js#L1449-L1460)

```diff
-       return RZ
-     }
- 
-     function Cf(ZZ) {
-       return ZZ ? ZZ.load() : Promise.resolve().then((function() {
-         var ZZ = new Error("Cannot find module '@bloxd/wasm/client'");
-         throw ZZ.code = "MODULE_NOT_FOUND", ZZ
-       })).then((ZZ => ZZ.bloxdWasmClient))
-     }
- 
-     function Kf(ZZ) {
-       CZ.j.setItem(FZ, ZZ)
+       return Ak ? {
+         worker: "stopped",
+         workerStartMs: Rk
+       } : null !== Pk ? {
+         worker: "started",
+         workerStartMs: Rk
+       } : null !== Uk ? {
+         worker: "starting",
+         workerStartMs: performance.now() - Uk
+       } : {
+         worker: "none",
+         workerStartMs: Rk
+       }
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1464` → after: `L272-L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L272-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/312.js#L272-L281) · [Before (L1464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/312.js#L1464)

```diff
-       return null !== CZ.j.getItem(FZ)
+       if (null !== pk || 0 === lk.size) return;
+       const kk = new Promise((kk => {
+           pk = kk
+         })),
+         ek = `did not answer in ${dk/1e3} s`;
+       (0, ik.g)(kk, dk, ek).then((() => {
+         pk = null, zk()
+       }), (() => {
+         pk = null, rk(ek)
+       }))
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1468-L1490` → after: `L285-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L285-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/312.js#L285-L286) · [Before (L1468-L1490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/312.js#L1468-L1490)

```diff
-       const QZ = CZ.j.getItem(FZ);
-       return null === QZ ? function(ZZ) {
-         if (!1 === (0, yZ.v)()) return "webgl1";
-         if (void 0 !== (0, aZ.e)(ZZ, "webgpu") && UZ()) return "webgpu";
-         return function() {
-           try {
-             return (0, uZ.Rb)((0, pZ.getOperatingSystem)(), yZ.n)
-           } catch (ZZ) {
-             return console.warn("[bloxd-wasm-client] the WebGL1 guess failed: guessing WebGL2", ZZ), !1
-           }
-         }() ? "webgl1" : "webgl"
-       }(ZZ) : "none" === QZ ? null : "string" === typeof QZ && void 0 !== (0, aZ.e)(ZZ, QZ) ? QZ : (fZ && console.warn(`[bloxd-wasm-client] the last join's build, ${JSON.stringify(QZ)}, is none of this client's: guessing WebGL2's`), "webgl")
-     }
-     async function qf() {
-       if (null === MZ.f) return Cf(null);
-       const ZZ = uf(MZ.f, !0);
- ... (7 more removed lines; see GitHub link above)
+       let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
+       kk.postMessage(ek, Ck)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1497-L1526` → after: `L289-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L289-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/312.js#L289-L293) · [Before (L1497-L1526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/312.js#L1497-L1526)

```diff
-     function bf() {
-       return hf ??= gf().then((async ZZ => {
-         const fZ = null !== ZZ && !(0, uZ.D)(ZZ),
-           QZ = fZ ? LZ(ZZ) : void 0,
-           aZ = fZ && (0, NZ.b)(),
-           sZ = {
-             indirectHangs: fZ && await (0, uZ.hb)(ZZ, window.location.search),
-             storagePullBreaks: fZ && (0, uZ.Bb)(ZZ, window.location.search),
-             firstInstanceBreaks: fZ && (0, uZ.gb)(ZZ, window.location.search),
-             splitPassBreaks: fZ && (0, uZ.Ab)(ZZ, window.location.search),
-             earlySky: fZ && (0, uZ.cb)(ZZ, window.location.search),
-             instancedTerrain: fZ ? (0, uZ.kb)(ZZ, window.location.search) : null,
-             cellLight: fZ && await (0, GZ.i)("cellLight"),
-             framesAhead: (0, uZ.s)(window.location.search, fZ ? ZZ : null),
-             webGpuRestores: !fZ || (0, uZ.Fb)(ZZ, (0, oZ.d)()),
-             bufferCopiesCrash: fZ && (0, uZ._)(ZZ, window.location.search),
- ... (14 more removed lines; see GitHub link above)
+     function Dk(kk, ek, Ck) {
+       let Xk = kk.get(ek);
+       return void 0 === Xk && (Xk = Ck(), Xk.catch((() => {
+         kk.get(ek) === Xk && kk.delete(ek)
+       })), kk.set(ek, Xk)), Xk
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1528-L1530` → after: `L295-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L295-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/312.js#L295-L301) · [Before (L1528-L1530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/312.js#L1528-L1530)

```diff
- 
-     function Af() {
-       return of
+     async function Ek(kk, ek, Ck) {
+       try {
+         const Xk = await createImageBitmap(ek);
+         hk(kk, Ck(Xk), [Xk])
+       } catch (Xk) {
+         rk(`could not take an image (${String(Xk)})`)
+       }
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1533-L1534` → after: `L304-L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L304-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/312.js#L304-L336) · [Before (L1533-L1534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/312.js#L1533-L1534)

```diff
-     function Wf() {
-       return nf
+     function sk(kk, ek) {
+       const Ck = (0, Vk.d)(ek);
+       return Dk(nk, Ck, (async () => {
+         if ("string" !== typeof ek) try {
+           return void await
+           function(kk, ek) {
+             let {
+               sheetUrl: Ck,
+               key: Xk,
+               top: Sk,
+               size: Tk
+             } = ek, wk = Zk.get(Ck);
+             if (void 0 === wk) {
+               const ek = [];
+               wk = {
+                 cells: ek,
+ ... (17 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1536-L1538` → after: `L338-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L338-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/312.js#L338-L348) · [Before (L1536-L1538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/312.js#L1536-L1538)

```diff
- 
-     function Sf() {
-       return Jf
+     async function Ik(kk, ek, Ck) {
+       try {
+         const Xk = await createImageBitmap(await bk(ek));
+         hk(kk, {
+           type: "sheet",
+           bitmap: Xk,
+           cells: Ck
+         }, [Xk])
+       } finally {
+         Zk.delete(ek)
+       }
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1540-L1542` → after: `L350-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L350-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/312.js#L350-L356) · [Before (L1540-L1542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/312.js#L1540-L1542)

```diff
-     async function Lf() {
-       const ZZ = null === TZ ? null : await TZ;
-       return null !== ZZ && (0, uZ.D)(ZZ) && (TZ = null, hf = null, of = null, nf = null), gf()
+     async function tk(kk, ek) {
+       jk();
+       const Ck = Pk;
+       if (null === Ck) return null;
+       if (await kk(Ck), Pk !== Ck) return null;
+       const Xk = await Wk(Ck, ek);
+       return "drawn" === (null === Xk || void 0 === Xk ? void 0 : Xk.type) ? Xk.url : null
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1553-L1556` → after: `L359-L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L359-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/312.js#L359-L367) · [Before (L1553-L1556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/312.js#L1553-L1556)

```diff
-     function GZ(ZZ, fZ) {
-       if ("webgl" !== ZZ) return;
-       const QZ = new URLSearchParams(fZ).get(sZ);
-       return "first" === QZ || "last" !== QZ && null
+     function Wk(kk, ek, Ck) {
+       const Xk = ++yk;
+       return new Promise((Sk => {
+         const Tk = ek(Xk);
+         lk.set(Xk, {
+           icon: "draw" === Tk.type || "drawModel" === Tk.type,
+           answer: Sk
+         }), hk(kk, Tk, Ck), zk()
+       }))
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1558-L1562` → after: `L369-L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L369-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/312.js#L369-L396) · [Before (L1558-L1562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/312.js#L1558-L1562)

```diff
-     const pZ = new WeakSet;
- 
-     function yZ(ZZ, fZ) {
-       var QZ, sZ;
-       let GZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (QZ = null === (sZ = globalThis.navigator) || void 0 === sZ ? void 0 : sZ.userAgent) && void 0 !== QZ ? QZ : "";
+     async function Hk(kk, ek, Ck) {
+       let Xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
+       const Sk = jk();
+       if (Ak) return "no_worker";
+       if (ck > 0) return "late";
+       let Tk = !1;
+       const Gk = (async () => {
+         var ik;
+         if (null === Pk && await Sk, null === Pk || Tk) return "no_worker";
+         const Gk = kk.slice();
+         if ((0, wk.i)(), null !== Xk) {
+           const kk = [...lk.values()].filter((kk => {
+             let {
+               icon: ek
+             } = kk;
+             return ek
+ ... (12 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1564-L1578` → after: `L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/312.js#L398) · [Before (L1564-L1578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/312.js#L1564-L1578)

```diff
-         !1 === fZ || pZ.has(ZZ) || (pZ.add(ZZ), ZZ.addEventListener("webglcontextrestored", (() => {
-           yZ(ZZ, fZ, GZ)
-         })));
-         const QZ = ZZ.getContext("webgl2");
-         if (null === QZ || QZ.isContextLost()) return !1;
-         if (!(null !== fZ && void 0 !== fZ ? fZ : function(ZZ, fZ) {
-             var QZ, sZ;
-             const GZ = ZZ.getExtension("WEBGL_debug_renderer_info");
-             if (null === GZ) return !1;
-             return function(ZZ, fZ, QZ) {
-               return QZ.includes("Windows") && "adreno_6" === (0, aZ.l)(ZZ, fZ)
-             }(String(null !== (QZ = ZZ.getParameter(GZ.UNMASKED_VENDOR_WEBGL)) && void 0 !== QZ ? QZ : ""), String(null !== (sZ = ZZ.getParameter(GZ.UNMASKED_RENDERER_WEBGL)) && void 0 !== sZ ? sZ : ""), fZ)
-           }(QZ, GZ))) return !1;
-         const sZ = QZ.getExtension("WEBGL_provoking_vertex");
-         return null !== sZ && (sZ.provokingVertexWEBGL(sZ.FIRST_VERTEX_CONVENTION_WEBGL), console.info("WebGL2 draws flat varyings from the first vertex (WEBGL_provoking_vertex)"), !0)
+         return await (0, ik.g)(Gk, Kk, `no levels in ${Kk/1e3} s`)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1580` → after: `L400-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L400-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/312.js#L400-L405) · [Before (L1580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/312.js#L1580)

```diff
-         return console.warn("WebGL2's provoking vertex couldn't be set: flat varyings draw from the last vertex", rZ), !1
+         if (!(Vk instanceof ik.e)) throw null === Xk || void 0 === Xk || Xk.markUnsent(), Vk;
+         Tk = !0, ck++;
+         const kk = () => {
+           ck--
+         };
+         return Gk.then(kk, kk), "late"
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1584` → after: `L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/312.js#L453) · [Before (L1584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/312.js#L1584)

```diff
-   42302: (ZZ, fZ, QZ) => {
+   44956: (kk, ek, Ck) => {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1586-L1589` → after: `L455-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L455-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/312.js#L455-L457) · [Before (L1586-L1589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/312.js#L1586-L1589)

```diff
-       c: () => NZ,
-       e: () => yZ,
-       f: () => gZ,
-       h: () => pZ
+       d: () => Kk,
+       g: () => Yk,
+       i: () => dk
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1591-L1593` → after: `L459-L463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L459-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/312.js#L459-L463) · [Before (L1591-L1593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/312.js#L1591-L1593)

```diff
-     var aZ = QZ(1030),
-       sZ = QZ(1043);
-     let GZ;
+     var Xk = Ck(1727),
+       Sk = Ck(44960);
+     const Tk = -1,
+       wk = new Set;
+     let ik = null;
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1596-L1598` → after: `L466-L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L466-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/312.js#L466-L470) · [Before (L1596-L1598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/312.js#L1596-L1598)

```diff
-       var fZ;
-       const QZ = GZ;
-       return GZ = void 0, null !== (fZ = rZ(ZZ)) && void 0 !== fZ ? fZ : QZ
+       let {
+         startTime: ek,
+         duration: Ck
+       } = kk;
+       for (const Xk of wk) Xk.addLongTask(ek, ek + Ck)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1601-L1608` → after: `L473-L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L473-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/312.js#L473-L474) · [Before (L1601-L1608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/312.js#L1601-L1608)

```diff
-     function yZ(ZZ) {
-       let fZ;
-       try {
-         fZ = rZ(ZZ), void 0 !== fZ && (GZ = fZ, (0, sZ.g)((0, aZ.r)(fZ.reason, fZ.message)))
-       } catch (QZ) {
-         console.warn("Couldn't keep the WebGPU loss's cause", QZ)
-       }
-       return fZ
+     function Vk() {
+       for (const kk of wk) kk.noteVisibility()
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1612-L1617` → after: `L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/312.js#L478) · [Before (L1612-L1617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/312.js#L1612-L1617)

```diff
-       var fZ;
-       const QZ = null === ZZ || void 0 === ZZ || null === (fZ = ZZ.bR) || void 0 === fZ ? void 0 : fZ.call(ZZ),
-         aZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.JR();
-       if (void 0 === aZ) return;
-       const sZ = new Error(aZ);
-       return void 0 !== QZ && (sZ.reason = QZ), sZ
+       for (const ek of wk) ek.addIconAnswered(kk)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1620-L1621` → after: `L481-L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L481-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/312.js#L481-L482) · [Before (L1620-L1621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/312.js#L1620-L1621)

```diff
-     function NZ(ZZ) {
-       return ZZ instanceof Error ? ZZ : void 0
+     function dk() {
+       for (const kk of wk) kk.addPictureSent()
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1624-L1625` → after: `L485-L567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L485-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/312.js#L485-L567) · [Before (L1624-L1625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/312.js#L1624-L1625)

```diff
-     function gZ(ZZ, fZ) {
-       return "lost" !== ZZ && "frames_refused" !== ZZ ? {} : (0, aZ.r)("frames_refused" === ZZ ? ZZ : null === fZ || void 0 === fZ ? void 0 : fZ.reason, null === fZ || void 0 === fZ ? void 0 : fZ.message)
+     function uk() {
+       var kk;
+       wk.clear(), document.removeEventListener("visibilitychange", Vk), null === (kk = ik) || void 0 === kk || kk.disconnect(), ik = null
+     }
+     class Kk {
+       constructor() {
+         this.hidden = new Sk.c, this.askedMs = performance.now(), this.stallMs = 0, this.sent = null, 0 === wk.size && (document.addEventListener("visibilitychange", Vk), ik = (0, Xk.e)("longtask", Gk)), wk.add(this)
+       }
+       markSent(kk, ek, Ck) {
+         this.sent = {
+           atMs: performance.now(),
+           lastId: kk,
+           iconsAhead: ek,
+           iconsAheadLeft: ek,
+           iconsAheadMs: Tk,
+           iconsDrawn: 0,
+ ... (67 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1628` → after: `L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/312.js#L570) · [Before (L1628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/312.js#L1628)

```diff
-   42356: (ZZ, fZ, QZ) => {
+   42298: (kk, ek, Ck) => {
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1630-L1631` → after: `L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/312.js#L572) · [Before (L1630-L1631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/312.js#L1630-L1631)

```diff
-       b: () => pZ,
-       f: () => GZ
+       d: () => Sk
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1636-L1657` → after: `L575-L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L575-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/312.js#L575-L578) · [Before (L1636-L1657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/312.js#L1636-L1657)

```diff
-         webgpu: async () => (function() {
-           let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : globalThis.GPUAdapter;
-           if (void 0 === ZZ || sZ.has(ZZ.prototype)) return;
-           sZ.add(ZZ.prototype);
-           const fZ = ZZ.prototype.requestDevice;
-           ZZ.prototype.requestDevice = function(ZZ) {
-             var QZ;
-             const sZ = null !== (QZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.requiredLimits) && void 0 !== QZ ? QZ : {},
-               GZ = Object.keys(sZ).filter((ZZ => !(ZZ in this.limits)));
-             if (0 === GZ.length) return fZ.call(this, ZZ);
-             const pZ = Object.fromEntries(Object.entries(sZ).filter((ZZ => {
-               let [fZ] = ZZ;
-               return fZ in this.limits
-             })));
-             return console.warn(`WebGPU: dropped required limits this browser doesn't name: ${GZ.join(", ")}`), (0, aZ.reportDroppedRequiredLimits)(GZ), fZ.call(this, {
-               ...ZZ,
- ... (6 more removed lines; see GitHub link above)
+       wait: function(kk) {
+         return new Promise((ek => {
+           setTimeout(ek, kk)
+         }))
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1659-L1673` → after: `L580-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L580-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/312.js#L580-L628) · [Before (L1659-L1673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/312.js#L1659-L1673)

```diff
-       pZ = async () => (await QZ.e(4).then((() => QZ(45848)))).compileAnimationPackInWasm
-   },
-   42347: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => NZ
-     });
-     var aZ = QZ(965),
-       sZ = QZ(116),
-       GZ = QZ(796);
-     const pZ = new Set(["android", "ios"]);
-     let yZ = null;
- 
-     function rZ() {
-       return yZ ??= function() {
-         let ZZ = null;
+       stallMs: 2e4
+     };
+     class Sk {
+       constructor(kk) {
+         let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+           Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Xk;
+         this.url = kk, this.options = ek, this.timing = Ck, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = kk
+       }
+       ready() {
+         if (null === this.fetched) {
+           const kk = new AbortController;
+           this.fetchAbort = kk, this.fetched = this.fetchWithRetries(kk.signal).then((ek => (this.fetchAbort === kk && (this.fetchAbort = null), ek)))
+         }
+         return this.fetched
+       }
+       cancel() {
+ ... (33 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1675-L1684` → after: `L630-L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L630-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/312.js#L630-L643) · [Before (L1675-L1684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/312.js#L1675-L1684)

```diff
-           var fZ, QZ, sZ;
-           const pZ = document.createElement("canvas"),
-             yZ = {
-               powerPreference: GZ.d
-             };
-           if (ZZ = null !== (fZ = pZ.getContext("webgl2", yZ)) && void 0 !== fZ ? fZ : pZ.getContext("webgl", yZ), !ZZ) return null;
-           const rZ = ZZ.getExtension("WEBGL_debug_renderer_info");
-           if (!rZ) return "unknown";
-           const NZ = String(null !== (QZ = ZZ.getParameter(rZ.UNMASKED_RENDERER_WEBGL)) && void 0 !== QZ ? QZ : "");
-           return "" === NZ ? "unknown" : (0, aZ.l)(String(null !== (sZ = ZZ.getParameter(rZ.UNMASKED_VENDOR_WEBGL)) && void 0 !== sZ ? sZ : ""), NZ)
+           var wk;
+           const ek = await fetch(kk, {
+             signal: Ck.signal
+           });
+           if (!ek.ok) return !1;
+           const Xk = null === (wk = ek.body) || void 0 === wk ? void 0 : wk.getReader();
+           if (!Xk) return !1;
+           for (;;) {
+             const {
+               done: kk
+             } = await Xk.read();
+             if (kk) return !0;
+             Sk()
+           }
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1686` → after: `L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/312.js#L645) · [Before (L1686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/312.js#L1686)

```diff
-           return null
+           return !1
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1688-L1691` → after: `L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/312.js#L647) · [Before (L1688-L1691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/312.js#L1688-L1691)

```diff
-           try {
-             var pZ, yZ;
-             null === (pZ = ZZ) || void 0 === pZ || null === (yZ = pZ.getExtension("WEBGL_lose_context")) || void 0 === yZ || yZ.loseContext()
-           } catch {}
+           clearTimeout(Xk), ek.removeEventListener("abort", Tk)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/313.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/313.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207)

#### 1. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4-L12` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/313.js#L4-L6) · [Before (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/313.js#L4-L12)

```diff
-   42321: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => MZ,
-       e: () => mZ,
-       i: () => RZ,
-       j: () => TZ,
-       k: () => UZ,
-       l: () => FZ,
-       m: () => YZ
+   42306: (kk, ek, Ck) => {
+     Ck.r(ek), Ck.d(ek, {
+       rasterNametag: () => wk
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L14-L77` → after: `L8-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/313.js#L8-L33) · [Before (L14-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/313.js#L14-L77)

```diff
-     var aZ = QZ(913),
-       sZ = QZ(116),
-       GZ = QZ(826),
-       pZ = QZ(977),
-       yZ = QZ(6341),
-       rZ = QZ(7295),
-       NZ = QZ(1224),
-       gZ = QZ(1631),
-       IZ = QZ(7301),
-       CZ = QZ(3180),
-       KZ = QZ(7313),
-       vZ = QZ(42326),
-       uZ = QZ(42335),
-       qZ = QZ(42338);
-     const zZ = 1048576,
-       hZ = 1024 * zZ,
- ... (48 more removed lines; see GitHub link above)
+     var Xk = Ck(42309),
+       Sk = Ck(42312),
+       Tk = Ck(42399);
+     async function wk(kk) {
+       var ek;
+       await Tk.j.load();
+       const Ck = {
+           name: kk.name,
+           info: null,
+           colour: null !== (ek = kk.nameColour) && void 0 !== ek ? ek : "default",
+           ranks: kk.ranks,
+           effects: [],
+           health: null,
+           ki: null,
+           hideNameSeed: null,
+           player: !kk.isYou && void 0 === kk.relation
+ ... (10 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L80-L98` → after: `L36-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L36-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/313.js#L36-L41) · [Before (L80-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/313.js#L80-L98)

```diff
- 
-     function LZ(ZZ) {
-       var fZ;
-       return oZ + (0, uZ.f)(null !== (fZ = ZZ.jsFloor) && void 0 !== fZ ? fZ : null) - uZ.e
-     }
- 
-     function eZ(ZZ) {
-       return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : oZ) + ZZ * nZ
-     }
- 
-     function MZ() {
-       let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : HZ(),
-         fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : GZ.siteUsed;
-       if ("android" !== ZZ.os || "mobileAndroid" === fZ) return !0;
-       const {
-         footprintBytes: QZ,
- ... (3 more removed lines; see GitHub link above)
+   },
+   42319: (kk, ek, Ck) => {
+     function Xk(kk, ek, Ck) {
+       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(kk, ek).getContext("2d", Ck);
+       const Xk = document.createElement("canvas");
+       return Xk.width = kk, Xk.height = ek, Xk.getContext("2d", Ck)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L102-L103` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/313.js#L45) · [Before (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/313.js#L102-L103)

```diff
-       const QZ = Math.min(ZZ, eZ(vZ.c, fZ));
-       return fZ + Math.max(0, QZ - fZ) / 2
+       return kk.getContext("2d", ek)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L227-L297` → after: `L49-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/313.js#L49-L50) · [Before (L227-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/313.js#L227-L297)

```diff
-       e: () => pZ,
-       f: () => gZ,
-       h: () => NZ
-     });
-     var aZ = QZ(42048);
-     const sZ = 216 * aZ.f,
-       GZ = 92 * aZ.e,
-       pZ = 64 * aZ.f,
-       yZ = 136 * aZ.f,
-       rZ = 16 * aZ.f;
- 
-     function NZ() {
-       var ZZ, fZ;
-       return null !== (ZZ = null === (fZ = performance.memory) || void 0 === fZ ? void 0 : fZ.mJ) && void 0 !== ZZ ? ZZ : null
-     }
- 
- ... (55 more removed lines; see GitHub link above)
+       e: () => Xk
+     })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/314.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/314.js` (35 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/314.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/314.js#L4)

```diff
-   42560: (ZZ, fZ, QZ) => {
+   45165: (kk, ek, Ck) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/314.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/314.js#L6)

```diff
-       d: () => uZ
+       e: () => ik
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L8-L18` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/314.js#L8-L11) · [Before (L8-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/314.js#L8-L18)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(1360),
-       GZ = QZ.n(sZ),
-       pZ = QZ(42574),
-       yZ = QZ(4768),
-       rZ = QZ(42565),
-       NZ = QZ(1829),
-       gZ = QZ(1395);
-     const IZ = new Map;
-     const CZ = 128;
-     let KZ = 0;
+     var Xk = Ck(42762),
+       Sk = Ck(2787),
+       Tk = Ck(5091);
+     const wk = 1e3;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L21-L76` → after: `L14-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L14-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/314.js#L14-L27) · [Before (L21-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/314.js#L21-L76)

```diff
-       let {
-         src: fZ,
-         silhouette: QZ
-       } = ZZ;
-       const [sZ] = (0, aZ.useState)((() => KZ++)), [GZ, pZ] = (0, aZ.useState)(!1);
-       if (GZ) return null;
-       const yZ = `AchievementArtOutline${sZ}${QZ?"Silhouette":""}`;
-       return (0, gZ.jsxs)("svg", {
-         className: "AchievementIconArt",
-         viewBox: "-8 -8 144 144",
-         children: [(0, gZ.jsxs)("filter", {
-           id: yZ,
-           colorInterpolationFilters: "sRGB",
-           children: [(0, gZ.jsx)("feComponentTransfer", {
-             in: QZ ? "SourceAlpha" : "SourceGraphic",
-             result: "art",
- ... (40 more removed lines; see GitHub link above)
+       let ek;
+       const Ck = () => {
+           clearTimeout(ek);
+           const kk = (0, Tk.B)(),
+             Ck = (0, Xk.h)(kk);
+           null !== Ck && (ek = setTimeout(ik, Math.min(Ck - kk + wk, Sk.c)))
+         },
+         ik = () => {
+           kk(), Ck()
+         },
+         Gk = (0, Tk.v)(ik);
+       return Ck(), () => {
+         clearTimeout(ek), Gk()
+       }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L131` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/314.js#L30) · [Before (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/314.js#L131)

```diff
-   42565: (ZZ, fZ, QZ) => {
+   45159: (kk, ek, Ck) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L133-L134` → after: `L32-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L32-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/314.js#L32-L34) · [Before (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/314.js#L133-L134)

```diff
-       e: () => GZ,
-       i: () => pZ
+       d: () => Tk,
+       h: () => wk,
+       k: () => Sk
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L136-L139` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/314.js#L36) · [Before (L136-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/314.js#L136-L139)

```diff
-     var aZ = QZ(4775);
-     const sZ = new Map([
-       [aZ.pb, () => QZ.e(355).then((() => QZ(54719))).then((ZZ => ZZ.default))]
-     ]);
+     var Xk = Ck(42333);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L142` → after: `L39-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L39-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/314.js#L39-L50) · [Before (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/314.js#L142)

```diff
-       return sZ.has(ZZ)
+       const ek = new Map;
+       for (const Xk of kk) {
+         var Ck;
+         if (Xk) ek.set(Xk.currency, (null !== (Ck = ek.get(Xk.currency)) && void 0 !== Ck ? Ck : 0) + Xk.amount)
+       }
+       return [...ek].map((kk => {
+         let [ek, Ck] = kk;
+         return {
+           currency: ek,
+           amount: Ck
+         }
+       }))
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L144-L146` → after: `L52-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L52-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/314.js#L52-L84) · [Before (L144-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/314.js#L144-L146)

```diff
-     async function pZ(ZZ) {
-       const fZ = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sZ).get(ZZ);
-       return fZ ? fZ().catch((fZ => (console.error(`Failed to load achievement art for ${ZZ}`, fZ), null))) : null
+ 
+     function Tk(kk) {
+       let ek = 0;
+       for (const Ck of kk.achClaims) ek += Ck.achXp;
+       return {
+         keys: kk.achClaims.map((kk => {
+           let {
+             achKey: ek
+           } = kk;
+           return ek
+         })),
+         xp: ek,
+         rewards: Sk(kk.achClaims.map((kk => {
+           let {
+             achReward: ek
+           } = kk;
+ ... (17 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L149` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/314.js#L87) · [Before (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/314.js#L149)

```diff
-   42598: (ZZ, fZ, QZ) => {
+   45123: (kk, ek, Ck) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L151-L169` → after: `L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/314.js#L89) · [Before (L151-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/314.js#L151-L169)

```diff
-       B: () => JZ,
-       C: () => LZ,
-       D: () => nZ,
-       H: () => gZ,
-       J: () => qZ,
-       L: () => hZ,
-       P: () => KZ,
-       Q: () => zZ,
-       R: () => MZ,
-       V: () => CZ,
-       c: () => WZ,
-       g: () => SZ,
-       j: () => NZ,
-       m: () => cZ,
-       n: () => oZ,
-       q: () => eZ,
- ... (3 more removed lines; see GitHub link above)
+       c: () => Pk
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L171-L177` → after: `L91-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L91-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/314.js#L91-L300) · [Before (L171-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/314.js#L171-L177)

```diff
-     var aZ = QZ(4775),
-       sZ = QZ(4768),
-       GZ = QZ(42589),
-       pZ = QZ(5046);
- 
-     function yZ(ZZ, fZ) {
-       return ZZ(`achievements:set_${fZ}`)
+     var Xk = Ck(4974),
+       Sk = Ck(4981),
+       Tk = Ck(42752),
+       wk = Ck(42773),
+       ik = Ck(45130),
+       Gk = Ck(40283),
+       Vk = Ck(42762),
+       Yk = Ck(42333),
+       dk = Ck(45144),
+       uk = Ck(4971);
+     class Kk {
+       constructor(kk, ek) {
+         let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0,
+           Xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, ik.c)(ek, "all");
+         this.record = kk, this.Yd = ek, this.isScopeUnlockable = Ck, this.releaseNow = Xk
+       }
+ ... (194 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L179-L187` → after: `L302-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L302-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/314.js#L302-L303) · [Before (L179-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/314.js#L179-L187)

```diff
-     const rZ = {
-       anyLobby: "achievements:countsInAnyLobby",
-       publicLobbies: "achievements:countsInPublicLobbies",
-       publicGames: "achievements:countsInPublicGames",
-       publicNonCreativeGames: "achievements:countsInPublicNonCreativeGames",
-       publicGameVisits: "achievements:countsInPublicGameVisits",
-       publicGamesPlayed: "achievements:countsInPublicGamesPlayed",
-       everywhere: "achievements:countsEverywhere"
-     };
+     var Qk = Ck(5091);
+     const Jk = (0, Xk.h)(Sk.ib, "modes_played");
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L189-L198` → after: `L305-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L305-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/314.js#L305-L347) · [Before (L189-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/314.js#L189-L198)

```diff
-     function NZ(ZZ, fZ, QZ) {
-       let sZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
-       const GZ = ZZ(rZ[fZ], {
-         game: yZ(ZZ, QZ),
-         minutes: aZ.n
-       });
-       return null === sZ ? GZ : ZZ("achievements:countsInWithMaxPerMinute", {
-         where: GZ,
-         max: sZ
-       })
+     function Pk(kk) {
+       let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Tk.g,
+         Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, Qk.B)();
+       const Xk = {
+           ...(0, wk.m)(),
+           unlocks: {
+             ...kk.unlocks
+           },
+           claims: {
+             ...kk.claims
+           },
+           counters: {
+             ...kk.counters
+           }
+         },
+         Sk = (0, ik.c)(ek, kk.releasedScopes),
+ ... (27 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L200-L202` → after: `L349-L600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L349-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/314.js#L349-L600) · [Before (L200-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/314.js#L200-L202)

```diff
- 
-     function gZ(ZZ, fZ, QZ, GZ) {
-       const pZ = GZ.filter((ZZ => {
+   },
+   45155: (kk, ek, Ck) => {
+     Ck.r(ek), Ck.d(ek, {
+       AchievementClientState: () => ck,
+       achievementClientState: () => Uk
+     });
+     var Xk = Ck(145),
+       Sk = Ck(26),
+       Tk = Ck(42752),
+       wk = Ck(43201),
+       ik = Ck(42773),
+       Gk = Ck(4974),
+       Vk = Ck(45144),
+       Yk = Ck(45135),
+       dk = Ck(45159),
+       uk = Ck(45165),
+ ... (236 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L204-L215` → after: `L602-L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L602-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/314.js#L602-L619) · [Before (L204-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/314.js#L204-L215)

```diff
-         return (null === (fZ = (0, sZ.i)(ZZ)) || void 0 === fZ ? void 0 : fZ.scope) === QZ
-       })).length;
-       if (QZ === aZ.pb) return 1 === pZ ? ZZ("achievements:toastBackfillAccountOne") : ZZ("achievements:toastBackfillAccountMany", {
-         count: pZ.toLocaleString(fZ)
-       });
-       const rZ = yZ(ZZ, QZ);
-       return 1 === pZ ? ZZ("achievements:toastBackfillOne", {
-         game: rZ
-       }) : ZZ("achievements:toastBackfillMany", {
-         count: pZ.toLocaleString(fZ),
-         game: rZ
-       })
+         const {
+           creatorGames: Xk,
+           creatorSet: Sk
+         } = this.snapshot, Tk = null === (Ck = (0, Gk.m)(kk)) || void 0 === Ck ? void 0 : Ck.scope;
+         if (!Sk || Tk !== Sk.game.scope) return Xk;
+         const wk = Xk.filter((kk => kk.scope !== Tk));
+         return [{
+           scope: Tk,
+           name: Sk.game.name,
+           playedAt: ek
+         }, ...wk].slice(0, ik.n)
+       }
+       buildSnapshot(kk) {
+         return (0, Kk.c)(kk, this.Yd)
+       }
+       notify() {
+ ... (2 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L218-L224` → after: `L622-L635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L622-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/314.js#L622-L635) · [Before (L218-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/314.js#L218-L224)

```diff
-     function IZ(ZZ, fZ, QZ) {
-       const aZ = QZ.amount.toLocaleString(fZ);
-       return 1 === QZ.amount ? ZZ(`achievements:reward_${QZ.currency}_one`, {
-         count: aZ
-       }) : ZZ(`achievements:reward_${QZ.currency}_many`, {
-         count: aZ
-       })
+     function Ak() {
+       return {
+         hasRecord: !1,
+         releasedScopes: Yk.b.releasedSets,
+         scopes: [],
+         rewardScopes: [],
+         unlocks: (0, Xk.j)(),
+         claims: (0, Xk.j)(),
+         counters: (0, Xk.j)(),
+         showcase: [],
+         creatorGames: [],
+         creatorSet: null,
+         companions: (0, Xk.j)()
+       }
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L227-L229` → after: `L638-L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L638-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/314.js#L638-L641) · [Before (L227-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/314.js#L227-L229)

```diff
-     function CZ() {
-       let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
-       return (0, GZ.l)((0, pZ.x)(ZZ))
+     function yk(kk) {
+       const ek = (0, Xk.j)();
+       for (const Ck in kk) ek[Ck] = kk[Ck];
+       return ek
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L232-L233` → after: `L691-L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L691-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/314.js#L691-L692) · [Before (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/314.js#L232-L233)

```diff
-     function KZ(ZZ, fZ, QZ) {
-       return CZ(arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now()) ? vZ(ZZ, fZ, QZ) : null
+     function ik(kk) {
+       return (0, Sk.g)() || Xk.h.includes(kk)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L236-L239` → after: `L695-L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L695-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/314.js#L695-L697) · [Before (L236-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/314.js#L236-L239)

```diff
-     function vZ(ZZ, fZ, QZ) {
-       return QZ > 0 ? ZZ("achievements:seasonPassXp", {
-         xp: QZ.toLocaleString(fZ)
-       }) : null
+     function Gk(kk, ek) {
+       let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
+       return (0, Sk.g)() || (0, Xk.f)(kk, ek, Ck)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L242-L245` → after: `L700-L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L700-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/314.js#L700-L701) · [Before (L242-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/314.js#L242-L245)

```diff
-     function uZ(ZZ, fZ, QZ, aZ) {
-       const sZ = null === QZ ? [] : [QZ];
-       for (const GZ of aZ) sZ.push(IZ(ZZ, fZ, GZ));
-       return sZ
+     function Vk(kk, ek) {
+       return ek === wk.ib || (0, Tk.k)(ek) || ("all" === kk || kk.includes(ek)) && ik(ek)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L248-L249` → after: `L734-L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L734-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/314.js#L734-L735) · [Before (L248-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/314.js#L248-L249)

```diff
-     function qZ(ZZ, fZ, QZ, aZ) {
-       return uZ(ZZ, fZ, KZ(ZZ, fZ, QZ), aZ)
+     function Vk(kk) {
+       return kk < wk ? Gk[kk + 1] - Gk[kk] : Tk
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L252-L253` → after: `L738-L739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L738-L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/314.js#L738-L739) · [Before (L252-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/314.js#L252-L253)

```diff
-     function zZ(ZZ, fZ, QZ, aZ) {
-       return uZ(ZZ, fZ, vZ(ZZ, fZ, QZ), aZ)
+     function Yk(kk) {
+       return kk <= wk ? Gk[Math.max(kk, 1)] : Gk[wk] + (kk - wk) * Tk
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L256-L266` → after: `L742-L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L742-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/314.js#L742-L751) · [Before (L256-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/314.js#L256-L266)

```diff
-     function hZ(ZZ, fZ, QZ, aZ, sZ) {
-       const GZ = qZ(ZZ, fZ, QZ, aZ);
-       if (0 === GZ.length) return null;
-       const pZ = 1 === GZ.length ? GZ[0] : ZZ("achievements:claimAnd", {
-         first: GZ.slice(0, -1).join(", "),
-         last: GZ.at(-1)
-       });
-       return null === sZ ? pZ : ZZ("achievements:toastClaimIn", {
-         what: pZ,
-         game: yZ(ZZ, sZ)
-       })
+     function dk(kk) {
+       let ek;
+       if (kk >= Gk[wk]) ek = wk + Math.floor((kk - Gk[wk]) / Tk);
+       else
+         for (ek = 1; Gk[ek + 1] <= kk;) ek++;
+       return {
+         level: ek,
+         xpIntoLevel: kk - Yk(ek),
+         xpForNextLevel: Vk(ek)
+       }
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L269-L270` → after: `L774-L781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L774-L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/314.js#L774-L781) · [Before (L269-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/314.js#L269-L270)

```diff
-     function oZ(ZZ, fZ) {
-       return ZZ(`achievements:difficulty_${fZ}`)
+     function Qk(kk) {
+       return Kk[function(kk) {
+         var ek;
+         return (null !== (ek = uk.findLast((ek => {
+           let [, Ck] = ek;
+           return kk >= Ck
+         }))) && void 0 !== ek ? ek : uk[0])[0]
+       }(kk)]
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L273-L274` → after: `L804-L819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L804-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/314.js#L804-L819) · [Before (L273-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/314.js#L273-L274)

```diff
-     function nZ(ZZ, fZ) {
-       return fZ.hidden ? ZZ("achievements:secretTitle") : fZ.definition.title
+     function uk() {
+       return {
+         unlocks: (0, Xk.j)(),
+         claims: (0, Xk.j)(),
+         counters: (0, Xk.j)(),
+         modesPlayed: [],
+         showcase: [],
+         showcaseChosenAt: 0,
+         creatorGames: [],
+         seeds: (0, Xk.j)(),
+         companions: (0, Xk.j)(),
+         announcedOutOfGame: [],
+         allowanceFullAt: (0, Xk.j)(),
+         schema: dk,
+         unknownFields: (0, Xk.j)()
+       }
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L277-L280` → after: `L822-L828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L822-L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/314.js#L822-L828) · [Before (L277-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/314.js#L277-L280)

```diff
-     function JZ(ZZ, fZ) {
-       return ZZ("achievements:tier", {
-         tier: `${fZ.index}/${fZ.count}`
-       })
+     function Kk(kk) {
+       const ek = new Set(kk.filter((kk => {
+           var ek;
+           return "string" === typeof kk && (null === (ek = (0, Sk.m)(kk)) || void 0 === ek ? void 0 : ek.scope) === Tk.ib
+         }))),
+         Ck = wk.g.filter((kk => ek.has(kk)));
+       return [...new Set([...Ck, ...ek])].slice(0, Yk)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L283-L286` → after: `L841-L842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L841-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/314.js#L841-L842) · [Before (L283-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/314.js#L283-L286)

```diff
-     function cZ(ZZ, fZ) {
-       return fZ.hidden ? fZ.definition.hint ? ZZ("achievements:secretHint", {
-         hint: fZ.definition.hint
-       }) : "" : fZ.definition.description
+     function Gk(kk) {
+       return (0, ik.fb)(kk, Number.POSITIVE_INFINITY)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L289-L290` → after: `L845-L846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L845-L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/314.js#L845-L846) · [Before (L289-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/314.js#L289-L290)

```diff
-     function bZ(ZZ, fZ) {
-       return null !== fZ.unlockedAt || fZ.hidden || null === fZ.progressLimit ? null : ZZ(`achievements:progressLimit_${fZ.progressLimit}`)
+     function Vk(kk) {
+       return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Gk(kk)).reduce(((ek, Ck) => ek + (0, ik.bb)(kk.achievements[Ck])), 0)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L294-L304` → after: `L850-L853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L850-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/314.js#L850-L853) · [Before (L294-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/314.js#L294-L304)

```diff
-       const aZ = ZZ(`achievements:rarity_${QZ.tier}`);
-       if (QZ.percent > 0 && QZ.percent < .1) return ZZ("achievements:rarityUnderTenth", {
-         tier: aZ
-       });
-       const sZ = QZ.percent < 1 ? 1 : 0;
-       return ZZ("achievements:rarityLine", {
-         tier: aZ,
-         percent: (Math.floor(QZ.percent * 10 ** sZ) / 10 ** sZ).toLocaleString(fZ, {
-           maximumFractionDigits: sZ
-         })
-       })
+       return Gk(kk).filter((Xk => {
+         const Sk = kk.achievements[Xk].progress;
+         return (null === Sk || void 0 === Sk ? void 0 : Sk.counter) === ek && Sk.target > Ck
+       }))
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L307-L312` → after: `L856-L912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L856-L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/314.js#L856-L912) · [Before (L307-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/314.js#L307-L312)

```diff
-     function WZ(ZZ, fZ) {
-       return new Date(1e3 * fZ).toLocaleDateString(ZZ, {
-         day: "numeric",
-         month: "short",
-         year: "numeric"
-       })
+     function dk(kk) {
+       const ek = ek => (0, Sk.f)(kk.scope, ek),
+         Ck = ek => (0, Sk.f)(kk.scope, ek, "counter");
+       return Object.keys(kk.achievements).every(ek) && Object.keys(kk.counters).every(Ck) ? kk : {
+         ...kk,
+         achievements: (0, Xk.l)(kk.achievements, ek),
+         counters: (0, Xk.l)(kk.counters, Ck)
+       }
+     }
+     class uk {
+       constructor(kk, ek) {
+         this.shown = void 0, this.scopes = void 0, this.isScopeShown = kk => (0, Tk.k)(kk) || null !== this.shown.getAchievementSet(kk), this.isKeyShown = kk => {
+           var ek;
+           const Ck = null === (ek = (0, Tk.m)(kk)) || void 0 === ek ? void 0 : ek.scope;
+           return void 0 !== Ck && ((0, Tk.k)(Ck) || null !== this.shown.getDefinition(kk))
+         }, this.isCounterShown = kk => {
+ ... (41 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L316-L320` → after: `L918-L922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L918-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/314.js#L918-L922) · [Before (L316-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/314.js#L316-L320)

```diff
-       return new Date(fZ).toLocaleDateString(ZZ, {
-         month: "short",
-         year: "numeric",
-         timeZone: "UTC"
-       })
+       const Ck = "all" === ek ? "*" : [...ek].sort().join(",");
+       let Xk = Kk.get(kk);
+       Xk || (Xk = new Map, Kk.set(kk, Xk));
+       let Sk = Xk.get(Ck);
+       return Sk || (Xk.size >= Qk && Xk.clear(), Sk = new uk(kk, ek), Xk.set(Ck, Sk)), Sk
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L323-L326` → after: `L932-L937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L932-L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/314.js#L932-L937) · [Before (L323-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/314.js#L323-L326)

```diff
-     function LZ(ZZ, fZ, QZ) {
-       return ZZ(`achievements:timeLeft_${QZ.unit}`, {
-         count: QZ.count.toLocaleString(fZ)
-       })
+     function Tk(kk, ek) {
+       var Ck, Tk;
+       const wk = (0, Xk.m)(ek),
+         ik = wk && kk.getAchievementSet(wk.scope),
+         Gk = null === (Ck = kk.getDefinition(ek)) || void 0 === Ck || null === (Tk = Ck.progress) || void 0 === Tk ? void 0 : Tk.counter;
+       return ik && void 0 !== Gk ? (0, Sk.$)(ik, Gk).map((kk => (0, Xk.h)(ik.scope, kk))) : []
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L330-L332` → after: `L941-L942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L941-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/314.js#L941-L942) · [Before (L330-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/314.js#L330-L332)

```diff
-       return ZZ("achievements:endsIn", {
-         time: LZ(ZZ, fZ, QZ)
-       })
+       const Xk = kk.indexOf(ek);
+       return Xk >= 0 && Xk < kk.indexOf(Ck) ? Ck : ek
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L336-L340` → after: `L946-L948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L946-L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/314.js#L946-L948) · [Before (L336-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/314.js#L336-L340)

```diff
-       return ZZ("achievements:levelProgress", {
-         value: QZ.xpIntoLevel.toLocaleString(fZ),
-         target: QZ.xpForNextLevel.toLocaleString(fZ),
-         next: (QZ.level + 1).toLocaleString(fZ)
-       })
+       const Xk = Tk(kk, ek),
+         Sk = Ck.map((kk => wk(Xk, kk, ek)));
+       return [...new Set(Sk)]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/315.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/315.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L4-L18` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/315.js#L4-L7) · [Before (L4-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/315.js#L4-L18)

```diff
-   42560: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => uZ
-     });
-     var aZ = QZ(74),
-       sZ = QZ(1360),
-       GZ = QZ.n(sZ),
-       pZ = QZ(42574),
-       yZ = QZ(4768),
-       rZ = QZ(42565),
-       NZ = QZ(1829),
-       gZ = QZ(1395);
-     const IZ = new Map;
-     const CZ = 128;
-     let KZ = 0;
+   42405: (kk, ek, Ck) => {
+     function Xk() {
+       return Ck(42412)
+     }
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L20-L164` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/315.js#L9-L10) · [Before (L20-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/315.js#L20-L164)

```diff
-     function vZ(ZZ) {
-       let {
-         src: fZ,
-         silhouette: QZ
-       } = ZZ;
-       const [sZ] = (0, aZ.useState)((() => KZ++)), [GZ, pZ] = (0, aZ.useState)(!1);
-       if (GZ) return null;
-       const yZ = `AchievementArtOutline${sZ}${QZ?"Silhouette":""}`;
-       return (0, gZ.jsxs)("svg", {
-         className: "AchievementIconArt",
-         viewBox: "-8 -8 144 144",
-         children: [(0, gZ.jsxs)("filter", {
-           id: yZ,
-           colorInterpolationFilters: "sRGB",
-           children: [(0, gZ.jsx)("feComponentTransfer", {
-             in: QZ ? "SourceAlpha" : "SourceGraphic",
- ... (129 more removed lines; see GitHub link above)
+     function Sk() {
+       return Ck(42420)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L168-L169` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/315.js#L14) · [Before (L168-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/315.js#L168-L169)

```diff
-       var fZ, QZ;
-       return null !== (fZ = null === (QZ = aZ.e.getDefinition(ZZ)) || void 0 === QZ ? void 0 : QZ.description) && void 0 !== fZ ? fZ : null
+       return ["pl", "ru", "tr", "uk", "vi"].includes(kk)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L171-L187` → after: `L16-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L16-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/315.js#L16-L26) · [Before (L171-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/315.js#L171-L187)

```diff
- 
-     function gZ(ZZ) {
-       const fZ = (0, sZ.i)(ZZ);
-       return null !== fZ && void 0 !== aZ.e.getDefinition(ZZ) && (0, pZ.e)(fZ.scope)
-     }
- 
-     function IZ(ZZ) {
-       let {
-         achievementKey: fZ
-       } = ZZ;
-       const QZ = (0, sZ.i)(fZ);
-       return QZ && aZ.e.getDefinition(fZ) ? (0, yZ.jsx)(GZ.d, {
-         scope: QZ.scope,
-         id: QZ.name,
-         locked: !1
-       }) : null
- ... (1 more removed lines; see GitHub link above)
+     Ck.d(ek, {
+       d: () => Tk,
+       e: () => Xk,
+       i: () => Sk
+     })
+   },
+   42412: (kk, ek, Ck) => {
+     kk.exports = Ck.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
+   },
+   42420: (kk, ek, Ck) => {
+     kk.exports = Ck.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/316.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/316.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/316.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/316.js#L4)

```diff
-   42582: (ZZ, fZ, QZ) => {
+   42553: (kk, ek, Ck) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L8` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/316.js#L8-L11) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/316.js#L8)

```diff
-       k: () => IZ
+       i: () => wk,
+       m: () => Sk,
+       n: () => ik,
+       r: () => Vk
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L10` → after: `L13-L1469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L13-L1469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/316.js#L13-L1469) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/316.js#L10)

```diff
-     var aZ = QZ(4775);
+     class Xk extends Error {
+       constructor() {
+         super(...arguments), this.name = "CoreCorruption"
+       }
+     }
+ 
+     function Sk(kk) {
+       return kk instanceof RangeError && /call stack/i.test(kk.message) || kk instanceof Error && "InternalError" === kk.name && /recursion/i.test(kk.message)
+     }
+     const Tk = /wasm:\/\/|wasm-function\[|\[wasm code\]/;
+ 
+     function wk(kk) {
+       var ek;
+       return kk instanceof WebAssembly.RuntimeError || kk instanceof Xk || Sk(kk) && Tk.test(null !== (ek = kk.stack) && void 0 !== ek ? ek : "")
+     }
+ 
+ ... (1441 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L13` → after: `L1472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/316.js#L1472) · [Before (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/316.js#L13)

```diff
-       return Number.isInteger(ZZ) && ZZ > 0 && ZZ <= aZ.v
+       Fk = kk
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L16-L18` → after: `L1476-L1490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1476-L1490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/316.js#L1476-L1490) · [Before (L16-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/316.js#L16-L18)

```diff
-     function GZ(ZZ, fZ, QZ, GZ) {
-       const rZ = (0, aZ.Ab)(fZ);
-       return void 0 === fZ.reward || GZ && sZ(fZ.reward) || rZ.push(`reward must be an integer 1-${aZ.v}, in a set with a reward`), (0, aZ.tb)(ZZ) || rZ.push(`id must match ${aZ.j} and not be a prototype key`), fZ.progress && (Object.hasOwn(QZ, fZ.progress.counter) || rZ.push(`pr … [truncated]
+     function Ce() {
+       ee = !0
+     }
+ 
+     function Xe() {
+       return ee
+     }
+     let Se = !1;
+ 
+     function oe() {
+       Se = !0
+     }
+ 
+     function Te() {
+       return Se
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L20` → after: `L1492-L1496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1492-L1496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/316.js#L1492-L1496) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/316.js#L20)

```diff
-     const pZ = "retiresAt must be an ISO time with a time zone, such as 2026-12-14T16:00:00Z";
+ 
+     function we() {
+       return Fk
+     }
+     let ie = null;
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L23` → after: `L1499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/316.js#L1499) · [Before (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/316.js#L23)

```diff
-       return void 0 === ZZ || /(Z|[+-]\d\d:\d\d)$/.test(ZZ) && !Number.isNaN(Date.parse(ZZ))
+       ie = kk, (0, dk.c)(kk), Qk.b.noteOpened()
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L26-L152` → after: `L1503-L1531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1503-L1531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/316.js#L1503-L1531) · [Before (L26-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/316.js#L26-L152)

```diff
-     function rZ(ZZ, fZ) {
-       return void 0 === fZ || void 0 !== ZZ.retiresAt && Date.parse(ZZ.retiresAt) <= Date.parse(fZ) ? ZZ : {
-         ...ZZ,
-         retiresAt: fZ
-       }
-     }
-     const NZ = function(ZZ) {
-         var fZ, QZ, NZ, gZ, IZ;
-         const CZ = null !== (fZ = ZZ.counters) && void 0 !== fZ ? fZ : {},
-           KZ = function(ZZ) {
-             const fZ = [],
-               QZ = ZZ.scope === aZ.pb;
-             (0, aZ.tb)(ZZ.scope) || fZ.push(`scope must match ${aZ.j} and not be a prototype key`), QZ !== (ZZ.games === aZ.D) ? fZ.push(`games is "${aZ.D}" exactly for the ${aZ.pb} set`) : 0 === ZZ.games.length && fZ.push("games must list at least one analytics id"), Number.isNa … [truncated]
-             const {
-               seedVersion: sZ = null
-             } = ZZ;
- ... (111 more removed lines; see GitHub link above)
+     function Ye() {
+       Kk.g.setItem(Ve, !0)
+     }
+ 
+     function de() {
+       return !0 === Kk.g.getItem(Ve)
+     }
+ 
+     function ue() {
+       ie = null
+     }
+ 
+     function Ke() {
+       return ie
+     }
+ 
+ ... (13 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L154-L684` → after: `L1533-L1573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1533-L1573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/316.js#L1533-L1573) · [Before (L154-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/316.js#L154-L684)

```diff
-         },
-         achievements: {
-           welcome: {
-             title: "Welcome to Bloxd",
-             description: "Join your first game",
-             category: "general"
-           },
-           games_10: {
-             title: "Regular",
-             description: "Play 10 games",
-             category: "general",
-             progress: {
-               counter: "games_played",
-               target: 10
-             }
-           },
- ... (515 more removed lines; see GitHub link above)
+         }(kk), Ck.e(356).then((() => Ck(45969))).then((kk => {
+           let {
+             scheduleWebGpuOffReset: ek
+           } = kk;
+           ek()
+         }), (kk => {
+           console.warn("The WebGPU setting's off reset didn't load", kk)
+         })), null === kk || (0, Pk.H)(kk) && (0, Pk.K)(kk) || (0, ck.g)(), null === kk || (0, Pk.H)(kk) || (Bk = Lk.e[kk.backend], (0, Yk.o)(kk), Sk.b.followGameGpu("webgpu" === kk.backend ? kk.adapter : null), "webgpu" === kk.backend && (0, Wk.i)()), kk)))
+       }
+       return Nk
+     }
+ 
+     function Je() {
+       return Bk
+     }
+ 
+ ... (25 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L686-L696` → after: `L1575-L1651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1575-L1651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/316.js#L1575-L1651) · [Before (L686-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/316.js#L686-L696)

```diff
-         }
-       }),
-       gZ = [{
-         set: NZ
-       }],
-       IZ = gZ.map((ZZ => {
-         let {
-           set: fZ
-         } = ZZ;
-         return fZ.scope
-       }));
+         }() ? "webgl1" : "webgl"
+       }(kk) : "none" === Ck ? null : "string" === typeof Ck && void 0 !== (0, Xk.e)(kk, Ck) ? Ck : (ek && console.warn(`[bloxd-wasm-client] the last join's build, ${JSON.stringify(Ck)}, is none of this client's: guessing WebGL2's`), "webgl")
+     }
+     async function ye() {
+       if (null === jk.c) return Pe(null);
+       const kk = Ae(jk.c, !0);
+       return "webgl" === kk && (0, xk.e)((0, xk.l)()).catch((() => {})), null === kk ? null : jk.c[kk]()
+     }
+ 
+     function Ue() {
+       if (null !== Nk || null === jk.c) return;
+       const kk = Ae(jk.c, !1);
+       ("webgl" === kk || "webgpu" === kk && (0, ik.s)()) && (0, Ok.b)()
+     }
+     let Re = null,
+       le = null,
+ ... (61 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L699-L702` → after: `L1654-L1681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1654-L1681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/316.js#L1654-L1681) · [Before (L699-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/316.js#L699-L702)

```diff
-       var QZ;
-       let aZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
-       const sZ = null === (QZ = gZ.find((fZ => fZ.set.scope === ZZ))) || void 0 === QZ ? void 0 : QZ.set;
-       return void 0 !== sZ && Object.hasOwn("achievement" === aZ ? sZ.achievements : sZ.counters, fZ)
+       if ("webgl" !== kk) return;
+       const Ck = new URLSearchParams(ek).get(Sk);
+       return "first" === Ck || "last" !== Ck && null
+     }
+     const wk = new WeakSet;
+ 
+     function ik(kk, ek) {
+       var Ck, Sk;
+       let Tk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (Ck = null === (Sk = globalThis.navigator) || void 0 === Sk ? void 0 : Sk.userAgent) && void 0 !== Ck ? Ck : "";
+       try {
+         !1 === ek || wk.has(kk) || (wk.add(kk), kk.addEventListener("webglcontextrestored", (() => {
+           ik(kk, ek, Tk)
+         })));
+         const Ck = kk.getContext("webgl2");
+         if (null === Ck || Ck.isContextLost()) return !1;
+         if (!(null !== ek && void 0 !== ek ? ek : function(kk, ek) {
+ ... (12 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L705` → after: `L1684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/316.js#L1684) · [Before (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/316.js#L705)

```diff
-   42589: (ZZ, fZ, QZ) => {
+   42473: (kk, ek, Ck) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L707` → after: `L1686-L1687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1686-L1687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/316.js#L1686-L1687) · [Before (L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/316.js#L707)

```diff
-       d: () => yZ,
+       b: () => Vk,
+       f: () => ik,
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L712-L713` → after: `L1691-L1693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1691-L1693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/316.js#L1691-L1693) · [Before (L712-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/316.js#L712-L713)

```diff
-     var aZ = QZ(2023),
-       sZ = QZ(4775);
+     var Xk = Ck(1029),
+       Sk = Ck(1041);
+     let Tk;
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L716-L718` → after: `L1696-L1698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1696-L1698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/316.js#L1696-L1698) · [Before (L716-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/316.js#L716-L718)

```diff
-       return null !== function(ZZ) {
-         return (0, aZ.e)(ZZ)
-       }(ZZ)
+       var ek;
+       const Ck = Tk;
+       return Tk = void 0, null !== (ek = Gk(kk)) && void 0 !== ek ? ek : Ck
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L721-L722` → after: `L1701-L1708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1701-L1708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/316.js#L1701-L1708) · [Before (L721-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/316.js#L721-L722)

```diff
-     function pZ(ZZ, fZ) {
-       return GZ(fZ) ? (0, sZ.ib)(ZZ) : 0
+     function ik(kk) {
+       let ek;
+       try {
+         ek = Gk(kk), void 0 !== ek && (Tk = ek, (0, Sk.g)((0, Xk.p)(ek.reason, ek.message)))
+       } catch (Ck) {
+         console.warn("Couldn't keep the WebGPU loss's cause", Ck)
+       }
+       return ek
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L725-L726` → after: `L1711-L1717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1711-L1717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/316.js#L1711-L1717) · [Before (L725-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/316.js#L725-L726)

```diff
-     function yZ(ZZ, fZ, QZ) {
-       return null !== fZ || pZ(ZZ, QZ) > 0
+     function Gk(kk) {
+       var ek;
+       const Ck = null === kk || void 0 === kk || null === (ek = kk.K8) || void 0 === ek ? void 0 : ek.call(kk),
+         Xk = null === kk || void 0 === kk ? void 0 : kk.I6();
+       if (void 0 === Xk) return;
+       const Sk = new Error(Xk);
+       return void 0 !== Ck && (Sk.reason = Ck), Sk
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L730-L737` → after: `L1721-L1725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1721-L1725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/316.js#L1721-L1725) · [Before (L730-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/316.js#L730-L737)

```diff
-       let fZ = null;
-       for (const {
-           startsAtMs: QZ,
-           endsAtMs: sZ
-         }
-         of aZ.l)
-         for (const aZ of [QZ, sZ]) aZ > ZZ && (null === fZ || aZ < fZ) && (fZ = aZ);
-       return fZ
+       return kk instanceof Error ? kk : void 0
+     }
+ 
+     function Yk(kk, ek) {
+       return "lost" !== kk && "frames_refused" !== kk ? {} : (0, Xk.p)("frames_refused" === kk ? kk : null === ek || void 0 === ek ? void 0 : ek.reason, null === ek || void 0 === ek ? void 0 : ek.message)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L740` → after: `L1728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/316.js#L1728) · [Before (L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/316.js#L740)

```diff
-   42574: (ZZ, fZ, QZ) => {
+   42517: (kk, ek, Ck) => {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L743` → after: `L1731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/316.js#L1731) · [Before (L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/316.js#L743)

```diff
-       e: () => rZ
+       c: () => Tk
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L745-L761` → after: `L1733-L1741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1733-L1741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/316.js#L1733-L1741) · [Before (L745-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/316.js#L745-L761)

```diff
-     var aZ = QZ(4768),
-       sZ = QZ(4775),
-       GZ = QZ(42582),
-       pZ = QZ(42589);
-     class yZ {
-       constructor(ZZ) {
-         this.sets = ZZ, this.globalSet = void 0, this.setByScope = new Map, this.setsByGame = new Map;
-         const fZ = ZZ.filter((ZZ => ZZ.games === sZ.D));
-         if (1 !== fZ.length) throw new Error(`Expected one global achievement set, got ${fZ.length}`);
-         this.globalSet = fZ[0];
-         for (const QZ of ZZ) this.add(QZ);
-         for (const QZ of this.setsByGame.values()) QZ.sort(((ZZ, fZ) => ZZ.games.length - fZ.games.length))
-       }
-       add(ZZ) {
-         if (this.setByScope.has(ZZ.scope) || (0, aZ.f)(ZZ.scope)) throw new Error(`Achievement set scope ${ZZ.scope} is taken by another set or reads as a custom game's`);
-         if (this.setByScope.set(ZZ.scope, ZZ), ZZ.games !== sZ.D)
- ... (1 more removed lines; see GitHub link above)
+     var Xk = Ck(42520);
+     const Sk = new WeakSet;
+     const Tk = {
+         webgpu: async () => (function() {
+           let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : globalThis.GPUAdapter;
+           if (void 0 === kk || Sk.has(kk.prototype)) return;
+           Sk.add(kk.prototype);
+           const ek = kk.prototype.requestDevice;
+           kk.prototype.requestDevice = function(kk) {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L763-L764` → after: `L1743-L1753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1743-L1753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/316.js#L1743-L1753) · [Before (L763-L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/316.js#L763-L764)

```diff
-             const aZ = null !== (fZ = this.setsByGame.get(QZ)) && void 0 !== fZ ? fZ : [];
-             aZ.push(ZZ), this.setsByGame.set(QZ, aZ)
+             const Sk = null !== (Ck = null === kk || void 0 === kk ? void 0 : kk.requiredLimits) && void 0 !== Ck ? Ck : {},
+               Tk = Object.keys(Sk).filter((kk => !(kk in this.limits)));
+             if (0 === Tk.length) return ek.call(this, kk);
+             const wk = Object.fromEntries(Object.entries(Sk).filter((kk => {
+               let [ek] = kk;
+               return ek in this.limits
+             })));
+             return console.warn(`WebGPU: dropped required limits this browser doesn't name: ${Tk.join(", ")}`), (0, Xk.reportDroppedRequiredLimits)(Tk), ek.call(this, {
+               ...kk,
+               requiredLimits: wk
+             })
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L766-L800` → after: `L1755-L1823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1755-L1823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/316.js#L1755-L1823) · [Before (L766-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/316.js#L766-L800)

```diff
-       }
-       getAchievementSet(ZZ) {
-         var fZ;
-         return null !== (fZ = this.setByScope.get(ZZ)) && void 0 !== fZ ? fZ : null
-       }
-       getAchievementSetsForGame(ZZ) {
-         var fZ;
-         return null !== (fZ = this.setsByGame.get(ZZ)) && void 0 !== fZ ? fZ : []
-       }
-       getModeKey(ZZ) {
-         var fZ, QZ;
-         return null !== (fZ = null === (QZ = this.getAchievementSetsForGame(ZZ)[0]) || void 0 === QZ ? void 0 : QZ.scope) && void 0 !== fZ ? fZ : ZZ
-       }
-       getDefinition(ZZ) {
-         const fZ = (0, aZ.i)(ZZ),
-           QZ = fZ && this.getAchievementSet(fZ.scope);
- ... (19 more removed lines; see GitHub link above)
+         }(), (await Ck.e(7).then((() => Ck(45975)))).bloxdWasmWebgpu),
+         webgl: async () => (await Ck.e(5).then((() => Ck(45983)))).bloxdWasmWebgl,
+         webgl1: async () => (await Ck.e(6).then((() => Ck(45995)))).bloxdWasmWebgl1
+       },
+       wk = async () => (await Ck.e(4).then((() => Ck(46009)))).compileAnimationPackInWasm
+   },
+   42510: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       e: () => Vk
+     });
+     var Xk = Ck(946),
+       Sk = Ck(116),
+       Tk = Ck(782);
+     const wk = new Set(["android", "ios"]);
+     let ik = null;
+ 
+ ... (53 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L803-L808` → after: `L1826-L1837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1826-L1837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/316.js#L1826-L1837) · [Before (L803-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/316.js#L803-L808)

```diff
-     const rZ = new yZ(GZ.d.map((ZZ => {
-       let {
-         set: fZ
-       } = ZZ;
-       return fZ
-     })).sort(((ZZ, fZ) => Number(fZ.games === sZ.D) - Number(ZZ.games === sZ.D) || (ZZ.scope < fZ.scope ? -1 : ZZ.scope > fZ.scope ? 1 : 0))))
+ 
+     function wk() {
+       "hidden" === document.visibilityState && (Sk = !1, document.removeEventListener("visibilitychange", wk))
+     }
+ 
+     function ik() {
+       Sk || "visible" !== document.visibilityState || !(0, Xk.s)() && !Tk() || (Sk = !0, document.addEventListener("visibilitychange", wk))
+     }
+ 
+     function Gk() {
+       return Sk || Tk()
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/317.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/317.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691)

#### 1. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L4-L9` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/317.js#L4-L6) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/317.js#L4-L9)

```diff
-   42612: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       getPlayerAchievementsRequest: () => JZ,
-       invalidatePlayerAchievements: () => uZ,
-       prefetchPlayerAchievements: () => cZ,
-       usePlayerAchievements: () => bZ
+   42737: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       c: () => Jk
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L11-L12` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/317.js#L8-L9) · [Before (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/317.js#L11-L12)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(2174),
+     var Xk = Ck(62),
+       Sk = Ck(1363),
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L14-L25` → after: `L11-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L11-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/317.js#L11-L225) · [Before (L14-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/317.js#L14-L25)

```diff
-       pZ = QZ(459),
-       yZ = QZ(472),
-       rZ = QZ(2379),
-       NZ = QZ(1957),
-       gZ = QZ(2195),
-       IZ = QZ(2188),
-       CZ = QZ(1422);
-     const KZ = new(GZ())({
-         ttl: 6e4,
-         max: 100
-       }),
-       vZ = new Set;
+       wk = Ck(42752),
+       ik = Ck(4974),
+       Gk = Ck(42745),
+       Vk = Ck(1917),
+       Yk = Ck(1402);
+     const dk = new Map;
+     const uk = 128;
+     let Kk = 0;
+ 
+     function Qk(kk) {
+       let {
+         src: ek,
+         silhouette: Ck
+       } = kk;
+       const [Sk] = (0, Xk.useState)((() => Kk++)), [Tk, wk] = (0, Xk.useState)(!1);
+       if (Tk) return null;
+ ... (199 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L28-L142` → after: `L228-L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L228-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/317.js#L228-L345) · [Before (L28-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/317.js#L28-L142)

```diff
-       KZ.clear();
-       for (const ZZ of vZ) ZZ()
-     }
- 
-     function qZ(ZZ) {
-       var fZ, QZ, aZ;
-       return `${null!==(fZ=ZZ.playerUrlId)&&void 0!==fZ?fZ:""}|${null!==(QZ=ZZ.playerLowerCaseName)&&void 0!==QZ?QZ:""}|${null!==(aZ=ZZ.achScope)&&void 0!==aZ?aZ:""}|${!0===ZZ.achAll}`
-     }
-     const zZ = new Set([420, 435]),
-       hZ = new WeakSet;
-     const oZ = 1500;
- 
-     function nZ(ZZ, fZ) {
-       const QZ = qZ(fZ),
-         aZ = KZ.get(QZ);
-       if ((null === aZ || void 0 === aZ ? void 0 : aZ.userContext) === ZZ) return aZ.response;
- ... (99 more removed lines; see GitHub link above)
+       let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
+       return (0, Tk.i)((0, wk.B)(kk))
+     }
+ 
+     function Kk(kk, ek, Ck) {
+       return uk(arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now()) ? Qk(kk, ek, Ck) : null
+     }
+ 
+     function Qk(kk, ek, Ck) {
+       return Ck > 0 ? kk("achievements:seasonPassXp", {
+         xp: Ck.toLocaleString(ek)
+       }) : null
+     }
+ 
+     function Jk(kk, ek, Ck, Xk) {
+       const Sk = null === Ck ? [] : [Ck];
+ ... (102 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/318.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/318.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73)

#### 1. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/318.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/318.js#L2)

```diff
- export const ids = [317, 318];
+ export const ids = [318];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/318.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/318.js#L4)

```diff
-   44994: (ZZ, fZ, QZ) => {
+   42737: (kk, ek, Ck) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/318.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/318.js#L6-L7)

```diff
-       e: () => rZ,
-       f: () => yZ
+       c: () => Jk
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L9-L12` → after: `L8-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L8-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/318.js#L8-L18) · [Before (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/318.js#L9-L12)

```diff
-     var aZ = QZ(4775),
-       sZ = QZ(1509),
-       GZ = QZ(42598),
-       pZ = QZ(1395);
+     var Xk = Ck(62),
+       Sk = Ck(1363),
+       Tk = Ck.n(Sk),
+       wk = Ck(42752),
+       ik = Ck(4974),
+       Gk = Ck(42745),
+       Vk = Ck(1917),
+       Yk = Ck(1402);
+     const dk = new Map;
+     const uk = 128;
+     let Kk = 0;
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L15` → after: `L21-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L21-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/318.js#L21-L174) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/318.js#L15)

```diff
-       return `AchievementDifficulty-${ZZ}`
+       let {
+         src: ek,
+         silhouette: Ck
+       } = kk;
+       const [Sk] = (0, Xk.useState)((() => Kk++)), [Tk, wk] = (0, Xk.useState)(!1);
+       if (Tk) return null;
+       const ik = `AchievementArtOutline${Sk}${Ck?"Silhouette":""}`;
+       return (0, Yk.jsxs)("svg", {
+         className: "AchievementIconArt",
+         viewBox: "-8 -8 144 144",
+         children: [(0, Yk.jsxs)("filter", {
+           id: ik,
+           colorInterpolationFilters: "sRGB",
+           children: [(0, Yk.jsx)("feComponentTransfer", {
+             in: Ck ? "SourceAlpha" : "SourceGraphic",
+             result: "art",
+ ... (138 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L20-L21` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/318.js#L179) · [Before (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/318.js#L20-L21)

```diff
-         difficulty: fZ,
-         labelShown: QZ = !0
+         achievementKey: ek
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L23-L38` → after: `L181-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L181-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/318.js#L181-L186) · [Before (L23-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/318.js#L23-L38)

```diff
-       const {
-         t: rZ
-       } = (0, sZ.J)(), NZ = aZ.f.indexOf(fZ) + 1;
-       return (0, pZ.jsxs)("span", {
-         className: `AchievementDifficultyPips ${yZ(fZ)}`,
-         children: [(0, pZ.jsx)("span", {
-           className: "AchievementDifficultyPipRow",
-           "aria-hidden": !0,
-           children: aZ.f.map(((ZZ, fZ) => (0, pZ.jsx)("span", {
-             className: fZ < NZ ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
-           }, ZZ)))
-         }), (0, pZ.jsx)("span", {
-           className: QZ ? "AchievementDifficultyLabel" : "VisuallyHidden",
-           children: (0, GZ.n)(rZ, fZ)
-         })]
-       })
+       const Ck = (0, Sk.m)(ek);
+       return Ck && Xk.g.getDefinition(ek) ? (0, ik.jsx)(Tk.c, {
+         scope: Ck.scope,
+         id: Ck.name,
+         locked: !1
+       }) : null
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L40-L839` → after: `L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/318.js#L188) · [Before (L40-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/318.js#L40-L839)

```diff
-   },
-   44979: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => yZ
-     });
-     var aZ = QZ(1360),
-       sZ = QZ.n(aZ),
-       GZ = QZ(1509),
-       pZ = QZ(1395);
- 
-     function yZ(ZZ) {
-       let {
-         value: fZ,
-         target: QZ,
-         compact: aZ = !1
-       } = ZZ;
- ... (784 more removed lines; see GitHub link above)
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/319.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/319.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L4-L546` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/319.js#L4) · [Before (L4-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/319.js#L4-L546)

```diff
-   44679: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => pZ
-     });
-     var aZ = QZ(1866),
-       sZ = QZ(859);
- 
-     function GZ() {
-       return Date.now() - performance.now()
-     }
-     class pZ {
-       constructor() {
-         this.rafs = 0, this.held = 0, this.heldAtRaf = -1, this.heldRunStartMs = 0, this.startMs = performance.now(), this.startClockOffsetMs = GZ(), this.focused = !0, this.blurred = !1, this.resumed = !1, this.viewChanges = [], this.viewObserver = null, this.viewSentinel = null … [truncated]
-           for (const fZ of ZZ) this.viewChanges.push([fZ.time, fZ.isIntersecting]);
-           this.viewChanges.length > 8 && this.viewChanges.splice(0, this.viewChanges.length - 8)
-         }, this.onHeartbeat = () => {
- ... (527 more removed lines; see GitHub link above)
+   42759: (kk, ek, Ck) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L552-L556` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/319.js#L10) · [Before (L552-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/319.js#L552-L556)

```diff
-     var aZ = QZ(8385),
-       sZ = QZ(4543),
-       GZ = QZ(8169);
-     let pZ = !1,
-       yZ = !1;
+     var Xk = Ck(4981);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L559-L564` → after: `L13-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L13-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/319.js#L13-L23) · [Before (L559-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/319.js#L559-L564)

```diff
-       pZ = !0;
-       try {
-         ZZ()
-       } finally {
-         pZ = !1
-       }
+       return Number.isInteger(kk) && kk > 0 && kk <= Xk.q
+     }
+ 
+     function Tk(kk, ek, Ck, Tk) {
+       const Gk = (0, Xk.vb)(ek);
+       return void 0 === ek.reward || Tk && Sk(ek.reward) || Gk.push(`reward must be an integer 1-${Xk.q}, in a set with a reward`), (0, Xk.ob)(kk) || Gk.push(`id must match ${Xk.f} and not be a prototype key`), ek.progress && (Object.hasOwn(Ck, ek.progress.counter) || Gk.push(`pr … [truncated]
+     }
+     const wk = "retiresAt must be an ISO time with a time zone, such as 2026-12-14T16:00:00Z";
+ 
+     function ik(kk) {
+       return void 0 === kk || /(Z|[+-]\d\d:\d\d)$/.test(kk) && !Number.isNaN(Date.parse(kk))
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L568-L583` → after: `L27-L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L27-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/319.js#L27-L696) · [Before (L568-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/319.js#L568-L583)

```diff
-       if (pZ) return !1;
-       switch (ZZ) {
-         case aZ.hb.MouseDown:
-         case aZ.hb.MouseUp:
-         case aZ.hb.TouchStart:
-         case aZ.hb.TouchEnd:
-         case aZ.hb.TouchCancel:
-         case aZ.hb.TouchButton:
-           return !0;
-         case aZ.hb.KeyDown:
-         case aZ.hb.KeyUp:
-           return 0 === (fZ & sZ.h.Repeat) && !(0, GZ.d)(document.activeElement);
-         default:
-           return !1
-       }
-     }
+       return void 0 === ek || void 0 !== kk.retiresAt && Date.parse(kk.retiresAt) <= Date.parse(ek) ? kk : {
+         ...kk,
+         retiresAt: ek
+       }
+     }
+     const Vk = function(kk) {
+         var ek, Ck, Vk, Yk, dk;
+         const uk = null !== (ek = kk.counters) && void 0 !== ek ? ek : {},
+           Kk = function(kk) {
+             const ek = [],
+               Ck = kk.scope === Xk.ib;
+             (0, Xk.ob)(kk.scope) || ek.push(`scope must match ${Xk.f} and not be a prototype key`), Ck !== (kk.games === Xk.y) ? ek.push(`games is "${Xk.y}" exactly for the ${Xk.ib} set`) : 0 === kk.games.length && ek.push("games must list at least one analytics id"), Number.isNa … [truncated]
+             const {
+               seedVersion: Sk = null
+             } = kk;
+             null === Sk || Number.isInteger(Sk) && Sk > 0 || ek.push("seedVersion must be a positive integer");
+ ... (654 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L585-L588` → after: `L698-L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L698-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/319.js#L698-L702) · [Before (L585-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/319.js#L585-L588)

```diff
-     function gZ(ZZ) {
-       yZ || (yZ = !0, queueMicrotask((() => {
-         yZ = !1, ZZ()
-       })))
+     function uk(kk, ek) {
+       var Ck;
+       let Xk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
+       const Sk = null === (Ck = Yk.find((ek => ek.set.scope === kk))) || void 0 === Ck ? void 0 : Ck.set;
+       return void 0 !== Sk && Object.hasOwn("achievement" === Xk ? Sk.achievements : Sk.counters, ek)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L591` → after: `L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/319.js#L705) · [Before (L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/319.js#L591)

```diff
-   44838: (ZZ, fZ, QZ) => {
+   42762: (kk, ek, Ck) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L593-L599` → after: `L707-L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L707-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/319.js#L707-L708) · [Before (L593-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/319.js#L593-L599)

```diff
-       d: () => aZ
-     });
-     const aZ = 2e3
-   },
-   44843: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => pZ,
+       b: () => ik,
+       f: () => wk,
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L603` → after: `L712-L713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L712-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/319.js#L712-L713) · [Before (L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/319.js#L603)

```diff
-     let aZ = null;
+     var Xk = Ck(2126),
+       Sk = Ck(4981);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L606` → after: `L716-L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L716-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/319.js#L716-L726) · [Before (L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/319.js#L606)

```diff
-       aZ = ZZ
+       return null !== function(kk) {
+         return (0, Xk.g)(kk)
+       }(kk)
+     }
+ 
+     function wk(kk, ek) {
+       return Tk(ek) ? (0, Sk.bb)(kk) : 0
+     }
+ 
+     function ik(kk, ek, Ck) {
+       return null !== ek || wk(kk, Ck) > 0
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L610-L615` → after: `L730-L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L730-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/319.js#L730-L737) · [Before (L610-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/319.js#L610-L615)

```diff
-       aZ === ZZ && (aZ = null)
-     }
- 
-     function pZ() {
-       var ZZ;
-       null === (ZZ = aZ) || void 0 === ZZ || ZZ()
+       let ek = null;
+       for (const {
+           startsAtMs: Ck,
+           endsAtMs: Sk
+         }
+         of Xk.o)
+         for (const Xk of [Ck, Sk]) Xk > kk && (null === ek || Xk < ek) && (ek = Xk);
+       return ek
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L618-L620` → after: `L740-L806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L740-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/319.js#L740-L806) · [Before (L618-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/319.js#L618-L620)

```diff
-   44684: (ZZ, fZ, QZ) => {
-     function aZ(ZZ, fZ) {
-       if (!Object.prototype.hasOwnProperty.call(ZZ, fZ)) throw new TypeError("attempted to use private field on non-instance");
+   42752: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       d: () => ik,
+       g: () => Gk
+     });
+     var Xk = Ck(4974),
+       Sk = Ck(4981),
+       Tk = Ck(42759),
+       wk = Ck(42762);
+     class ik {
+       constructor(kk) {
+         this.sets = kk, this.globalSet = void 0, this.setByScope = new Map, this.setsByGame = new Map;
+         const ek = kk.filter((kk => kk.games === Sk.y));
+         if (1 !== ek.length) throw new Error(`Expected one global achievement set, got ${ek.length}`);
+         this.globalSet = ek[0];
+         for (const Ck of kk) this.add(Ck);
+ ... (51 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L622-L635` → after: `L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/319.js#L808) · [Before (L622-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/319.js#L622-L635)

```diff
-     }
-     QZ.d(fZ, {
-       b: () => aZ
-     })
-   },
-   44693: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => sZ
-     });
-     var aZ = 0;
- 
-     function sZ(ZZ) {
-       return "__private_" + aZ++ + "_" + ZZ
-     }
+     })).sort(((kk, ek) => Number(ek.games === Sk.y) - Number(kk.games === Sk.y) || (kk.scope < ek.scope ? -1 : kk.scope > ek.scope ? 1 : 0))))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/320.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/320.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68)

#### 1. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L4-L6` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/320.js#L4-L9) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/320.js#L4-L6)

```diff
-   42640: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       showInterestPopup: () => rZ
+   42782: (kk, ek, Ck) => {
+     Ck.r(ek), Ck.d(ek, {
+       getPlayerAchievementsRequest: () => Uk,
+       invalidatePlayerAchievements: () => Jk,
+       prefetchPlayerAchievements: () => Rk,
+       usePlayerAchievements: () => lk
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L8-L13` → after: `L11-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L11-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/320.js#L11-L25) · [Before (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/320.js#L8-L13)

```diff
-     QZ(7550);
-     var aZ = QZ(74),
-       sZ = QZ(1782),
-       GZ = QZ(7555),
-       pZ = QZ(7175),
-       yZ = QZ(1395);
+     var Xk = Ck(62),
+       Sk = Ck(2317),
+       Tk = Ck.n(Sk),
+       wk = Ck(417),
+       ik = Ck(435),
+       Gk = Ck(2534),
+       Vk = Ck(2058),
+       Yk = Ck(2341),
+       dk = Ck(2334),
+       uk = Ck(1414);
+     const Kk = new(Tk())({
+         ttl: 6e4,
+         max: 100
+       }),
+       Qk = new Set;
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L16-L32` → after: `L28-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/320.js#L28-L29) · [Before (L16-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/320.js#L16-L32)

```diff
-       const ZZ = {
-         saved: !1
-       };
-       return sZ.NotificationProvider.showCustomPopup({
-         body: fZ => (0, yZ.jsx)(NZ, {
-           onSave: QZ => {
-             ZZ.saved = !0, (0, pZ.m)(QZ), fZ()
-           },
-           onSkip: fZ
-         }),
-         middleScreenPopupClassName: "InterestPopup",
-         disableExitButton: !0,
-         ignoreBackgroundPress: !0,
-         onClose: () => {
-           ZZ.saved || (0, pZ.q)("popup")
-         }
- ... (1 more removed lines; see GitHub link above)
+       Kk.clear();
+       for (const kk of Qk) kk()
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L36-L39` → after: `L33-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L33-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/320.js#L33-L97) · [Before (L36-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/320.js#L36-L39)

```diff
-       let {
-         onSave: fZ,
-         onSkip: QZ
-       } = ZZ;
+       var ek, Ck, Xk;
+       return `${null!==(ek=kk.playerUrlId)&&void 0!==ek?ek:""}|${null!==(Ck=kk.playerLowerCaseName)&&void 0!==Ck?Ck:""}|${null!==(Xk=kk.achScope)&&void 0!==Xk?Xk:""}|${!0===kk.achAll}`
+     }
+     const xk = new Set([420, 435]),
+       ck = new WeakSet;
+     const Ak = 1500;
+ 
+     function yk(kk, ek) {
+       const Ck = Pk(ek),
+         Xk = Kk.get(Ck);
+       if ((null === Xk || void 0 === Xk ? void 0 : Xk.userContext) === kk) return Xk.response;
+       const Sk = async function(kk, ek) {
+         try {
+           return await kk()
+         } catch (Xk) {
+           var Ck;
+ ... (49 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L41-L46` → after: `L99-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L99-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/320.js#L99-L141) · [Before (L41-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/320.js#L41-L46)

```diff
-         (0, pZ.l)()
-       }), []), (0, yZ.jsx)(GZ.b, {
-         onSave: fZ,
-         onSkip: QZ,
-         padDefaultFocus: !0
-       })
+         const kk = () => {
+           Kk((kk => kk + 1))
+         };
+         return Qk.add(kk), () => {
+           Qk.delete(kk)
+         }
+       }), []), (0, Xk.useEffect)((() => {
+         if (null === Gk || Ck) return;
+         let kk = !0;
+         return Yk((kk => kk.key === Gk && kk.userContext === ek && "loaded" === kk.state.status ? kk : {
+           key: Gk,
+           userContext: ek,
+           state: {
+             status: "loading"
+           }
+         })), yk(ek, {
+ ... (27 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/321.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/321.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80)

#### 1. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/321.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/321.js#L2)

```diff
- export const ids = [321];
+ export const ids = [320, 321];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L4` → after: `L4-L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L4-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/321.js#L4-L681) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/321.js#L4)

```diff
-   42678: (ZZ, fZ, QZ) => {
+   45184: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       e: () => Gk,
+       f: () => ik
+     });
+     var Xk = Ck(4981),
+       Sk = Ck(1510),
+       Tk = Ck(42769),
+       wk = Ck(1402);
+ 
+     function ik(kk) {
+       return `AchievementDifficulty-${kk}`
+     }
+ 
+     function Gk(kk) {
+       let {
+ ... (662 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L6` → after: `L683-L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L683-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/321.js#L683-L686) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/321.js#L6)

```diff
-       PartyStripFigures: () => nZ
+       getPlayerAchievementsRequest: () => Uk,
+       invalidatePlayerAchievements: () => Jk,
+       prefetchPlayerAchievements: () => Rk,
+       usePlayerAchievements: () => lk
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L8-L87` → after: `L688-L774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L688-L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/321.js#L688-L774) · [Before (L8-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/321.js#L8-L87)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(7618),
-       GZ = QZ(39895),
-       pZ = QZ(42682),
-       yZ = QZ(42698),
-       rZ = QZ(7610),
-       NZ = QZ(42087),
-       gZ = QZ(42100),
-       IZ = QZ(7615);
- 
-     function CZ(ZZ) {
-       return (0, NZ.d)(ZZ)
-     }
-     class KZ {
-       constructor(ZZ, fZ, QZ) {
-         this.container = ZZ, this.onDone = QZ, this.keys = void 0, this.shownSince = new Map, this.frame = 0, this.cancelFrame = void 0, this.timeoutIds = [], this.drawnSeen = !1, this.stopped = !1, this.oC = () => {
- ... (64 more removed lines; see GitHub link above)
+     var Xk = Ck(62),
+       Sk = Ck(2317),
+       Tk = Ck.n(Sk),
+       wk = Ck(417),
+       ik = Ck(435),
+       Gk = Ck(2534),
+       Vk = Ck(2058),
+       Yk = Ck(2341),
+       dk = Ck(2334),
+       uk = Ck(1414);
+     const Kk = new(Tk())({
+         ttl: 6e4,
+         max: 100
+       }),
+       Qk = new Set;
+ 
+ ... (71 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L89-L154` → after: `L776-L802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L776-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/321.js#L776-L802) · [Before (L89-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/321.js#L89-L154)

```diff
-         const ZZ = GZ.current.map((ZZ => ZZ.name)).filter((ZZ => "" !== ZZ));
-         if (!fZ || 0 === ZZ.length) return;
-         const QZ = new Set,
-           aZ = (ZZ, fZ) => {
-             const aZ = setTimeout((() => {
-               QZ.delete(aZ), fZ()
-             }), ZZ);
-             QZ.add(aZ)
-           },
-           pZ = ZZ => {
-             aZ(2e4 + 2e4 * Math.random(), (() => {
-               const fZ = GZ.current.find((fZ => fZ.name === ZZ));
-               if (void 0 === fZ) return;
-               if (document.hidden) return void pZ(ZZ);
-               const QZ = (0, qZ.Yb)(function(ZZ) {
-                 const fZ = (0, vZ.j)(ZZ.cosmetics.emote);
- ... (50 more removed lines; see GitHub link above)
+         const kk = () => {
+           Kk((kk => kk + 1))
+         };
+         return Qk.add(kk), () => {
+           Qk.delete(kk)
+         }
+       }), []), (0, Xk.useEffect)((() => {
+         if (null === Gk || Ck) return;
+         let kk = !0;
+         return Yk((kk => kk.key === Gk && kk.userContext === ek && "loaded" === kk.state.status ? kk : {
+           key: Gk,
+           userContext: ek,
+           state: {
+             status: "loading"
+           }
+         })), yk(ek, {
+ ... (11 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L156-L177` → after: `L804-L819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L804-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/321.js#L804-L819) · [Before (L156-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/321.js#L156-L177)

```diff
-           }
-         }), [qZ]),
-         nZ = void 0 !== NZ,
-         JZ = hZ(fZ, !nZ),
-         cZ = (0, aZ.useMemo)((() => void 0 === JZ ? zZ : {
-           ...zZ,
-           emotes: JZ
-         }), [zZ, JZ]);
-       return (0, yZ.e)(gZ, GZ.g, cZ), (0, aZ.useEffect)((() => {
-         var ZZ;
-         CZ.current = !1, null === (ZZ = IZ.current) || void 0 === ZZ || ZZ.call(IZ, !1)
-       }), [zZ]), (0, aZ.useEffect)((() => {
-         if (!nZ) return;
-         const ZZ = new KZ(gZ.current, fZ, NZ);
-         return CZ.current && ZZ.drawn(), vZ.current = ZZ, () => {
-           ZZ.stop(), vZ.current = null
- ... (6 more removed lines; see GitHub link above)
+           })
+         })).catch((Ck => {
+           console.error("Failed to load player achievements", Ck), kk && Yk({
+             key: Gk,
+             userContext: ek,
+             state: {
+               status: "failed"
+             }
+           })
+         })), () => {
+           kk = !1
+         }
+       }), [Gk, Ck, ek, dk]), Vk.key === Gk ? Vk.state : {
+         status: "loading"
+       }
+     }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L179` → after: `L821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/321.js#L821) · [Before (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/321.js#L179)

```diff
-   42698: (ZZ, fZ, QZ) => {
+   43201: (kk, ek, Ck) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L183-L201` → after: `L827-L836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L827-L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/321.js#L827-L836) · [Before (L183-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/321.js#L183-L201)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(6141);
- 
-     function GZ(ZZ, fZ, QZ) {
-       const GZ = (0, aZ.useRef)(null),
-         {
-           width: pZ,
-           height: yZ
-         } = (0, sZ.b)(ZZ);
-       (0, aZ.useEffect)((() => {
-         const QZ = fZ(ZZ.current);
-         return GZ.current = QZ, () => {
-           QZ.close(), GZ.current = null
-         }
-       }), [ZZ, fZ]), (0, aZ.useEffect)((() => {
-         pZ <= 0 || yZ <= 0 || GZ.current.resize(pZ, yZ)
- ... (3 more removed lines; see GitHub link above)
+     const Xk = "Plugin|Achievements",
+       Sk = 8,
+       Tk = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];
+ 
+     function wk(kk) {
+       return "object" === typeof kk && null !== kk && !Array.isArray(kk)
+     }
+ 
+     function ik(kk) {
+       return wk(kk) && Tk.includes(kk.achKind) ? kk : (console.warn("Ignored a malformed achievements message"), null)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L204-L262` → after: `L839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/321.js#L839) · [Before (L204-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/321.js#L204-L262)

```diff
-   42682: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => CZ,
-       f: () => IZ,
-       g: () => rZ
-     });
-     var aZ = QZ(42695),
-       sZ = QZ(42688);
- 
-     function GZ(ZZ, fZ) {
-       let [QZ, aZ, sZ] = ZZ;
-       return [0, .5, 1].map((ZZ => ({
-         timeFraction: ZZ,
-         rotation: {
-           hG: "catmull-rom-spline",
-           point: [QZ, aZ, sZ + (.5 === ZZ ? fZ : 0)]
- ... (43 more removed lines; see GitHub link above)
+   45176: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/322.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/322.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L4-L18` → after: `L4-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L4-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/322.js#L4-L452) · [Before (L4-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/322.js#L4-L18)

```diff
-   55088: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       PostMatchWinners: () => KZ
-     });
-     var aZ = QZ(74),
-       sZ = QZ(1360),
-       GZ = QZ.n(sZ),
-       pZ = QZ(39895),
-       yZ = QZ(42682),
-       rZ = QZ(42698),
-       NZ = QZ(2696),
-       gZ = QZ(10630),
-       IZ = QZ(10621),
-       CZ = QZ(1395);
-     const KZ = (0, aZ.memo)((function(ZZ) {
+   44871: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       d: () => wk
+     });
+     var Xk = Ck(1964),
+       Sk = Ck(852);
+ 
+     function Tk() {
+       return Date.now() - performance.now()
+     }
+     class wk {
+       constructor() {
+         this.rafs = 0, this.held = 0, this.heldAtRaf = -1, this.heldRunStartMs = 0, this.startMs = performance.now(), this.startClockOffsetMs = Tk(), this.focused = !0, this.blurred = !1, this.resumed = !1, this.viewChanges = [], this.viewObserver = null, this.viewSentinel = null … [truncated]
+           for (const ek of kk) this.viewChanges.push([ek.time, ek.isIntersecting]);
+           this.viewChanges.length > 8 && this.viewChanges.splice(0, this.viewChanges.length - 8)
+         }, this.onHeartbeat = () => {
+ ... (433 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L20-L41` → after: `L454-L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L454-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/322.js#L454-L477) · [Before (L20-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/322.js#L20-L41)

```diff
-       let {
-         view: sZ
-       } = ZZ;
-       const KZ = (0, NZ.i)("players"),
-         vZ = (0, aZ.useRef)(null),
-         uZ = sZ.winners.slice(0, (0, gZ.s)(sZ)),
-         qZ = sZ.winners.length - uZ.length,
-         zZ = (0, aZ.useMemo)((() => uZ.map((ZZ => ({
-           cosmetics: (0, gZ.f)(ZZ, KZ.byId),
-           size: 1.15,
-           WH: null,
-           animation: yZ.g
-         })))), [sZ.report]),
-         hZ = (0, aZ.useMemo)((() => ({
-           figures: zZ,
-           shown: zZ.map((() => !0))
- ... (6 more removed lines; see GitHub link above)
+       return null === (kk = null === (ek = (0, Tk.f)()) || void 0 === ek ? void 0 : ek.localPlayerAlive()) || void 0 === kk || kk
+     }
+ 
+     function dk() {
+       var kk, ek;
+       return null !== (kk = null === (ek = (0, Tk.f)()) || void 0 === ek ? void 0 : ek.localDeaths()) && void 0 !== kk ? kk : null
+     }
+     const uk = {
+         current: Yk,
+         watch: kk => {
+           let ek = Yk(),
+             Ck = dk();
+           return (0, Sk.w)((() => {
+             const Xk = Yk(),
+               Sk = dk(),
+               Tk = null !== Sk && null !== Ck && Sk !== Ck;
+ ... (8 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L43-L70` → after: `L479-L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L479-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/322.js#L479-L549) · [Before (L43-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/322.js#L43-L70)

```diff
-         children: [(0, CZ.jsx)("div", {
-           className: "PostMatchWinnersStage",
-           children: (0, CZ.jsx)("div", {
-             className: "PostMatchWinnersFigures MobPreview",
-             ref: vZ
-           })
-         }), (0, CZ.jsx)("div", {
-           className: "PostMatchWinnersNames",
-           children: uZ.map((ZZ => (0, CZ.jsxs)("div", {
-             className: GZ()("PostMatchWinnersName", {
-               IsLocal: ZZ.isLocal
-             }),
-             children: [(0, CZ.jsx)("span", {
-               className: "PostMatchWinnersNameText SmallTextBold",
-               children: ZZ.name
-             }), (0, CZ.jsx)(IZ.b, {
- ... (12 more removed lines; see GitHub link above)
+         events: {
+           ...Vk("events"),
+           localPlayerAliveSet: {
+             watch: uk.watch
+           }
+         },
+         commands: {
+           ...Vk("commands"),
+           respawn: () => {
+             var kk;
+             null === (kk = (0, Tk.f)()) || void 0 === kk || kk.respawn()
+           },
+           playEmote: kk => {
+             var ek;
+             null === (ek = (0, Tk.f)()) || void 0 === ek || ek.send(ik.c.PlayEmote, (0, ik.G)({
+               QG: kk
+ ... (55 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L73-L95` → after: `L552-L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L552-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/322.js#L552-L599) · [Before (L73-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/322.js#L73-L95)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(6141);
- 
-     function GZ(ZZ, fZ, QZ) {
-       const GZ = (0, aZ.useRef)(null),
-         {
-           width: pZ,
-           height: yZ
-         } = (0, sZ.b)(ZZ);
-       (0, aZ.useEffect)((() => {
-         const QZ = fZ(ZZ.current);
-         return GZ.current = QZ, () => {
-           QZ.close(), GZ.current = null
-         }
-       }), [ZZ, fZ]), (0, aZ.useEffect)((() => {
-         pZ <= 0 || yZ <= 0 || GZ.current.resize(pZ, yZ)
- ... (7 more removed lines; see GitHub link above)
+     var Xk = Ck(8612),
+       Sk = Ck(4728),
+       Tk = Ck(8398);
+     let wk = !1,
+       ik = !1;
+ 
+     function Gk(kk) {
+       wk = !0;
+       try {
+         kk()
+       } finally {
+         wk = !1
+       }
+     }
+ 
+     function Vk(kk, ek) {
+ ... (32 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L97-L102` → after: `L601-L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L601-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/322.js#L601-L618) · [Before (L97-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/322.js#L97-L102)

```diff
-       f: () => IZ,
-       g: () => rZ
-     });
-     var aZ = QZ(42695),
-       sZ = QZ(42688);
- 
+       e: () => Sk
+     });
+     let Xk = null;
+ 
+     function Sk(kk) {
+       Xk = kk
+     }
+ 
+     function Tk(kk) {
+       Xk === kk && (Xk = null)
+     }
+ 
+     function wk() {
+       var kk;
+       null === (kk = Xk) || void 0 === kk || kk()
+     }
+ ... (2 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L104-L151` → after: `L620-L635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L620-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/322.js#L620-L635) · [Before (L104-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/322.js#L104-L151)

```diff
-       let [QZ, aZ, sZ] = ZZ;
-       return [0, .5, 1].map((ZZ => ({
-         timeFraction: ZZ,
-         rotation: {
-           hG: "catmull-rom-spline",
-           point: [QZ, aZ, sZ + (.5 === ZZ ? fZ : 0)]
-         }
-       })))
-     }
- 
-     function pZ(ZZ, fZ, QZ) {
-       return {
-         KG: 3200,
-         loop: !0,
-         uG: {
-           Root: {
- ... (32 more removed lines; see GitHub link above)
+       if (!Object.prototype.hasOwnProperty.call(kk, ek)) throw new TypeError("attempted to use private field on non-instance");
+       return kk
+     }
+     Ck.d(ek, {
+       d: () => Xk
+     })
+   },
+   44883: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       b: () => Sk
+     });
+     var Xk = 0;
+ 
+     function Sk(kk) {
+       return "__private_" + Xk++ + "_" + kk
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/323.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/323.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/323.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/323.js#L4)

```diff
-   42688: (ZZ, fZ, QZ) => {
+   42809: (kk, ek, Ck) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/323.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/323.js#L6-L7)

```diff
-       c: () => sZ,
-       g: () => GZ
+       showInterestPopup: () => Gk
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L9` → after: `L8-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/323.js#L8-L13) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/323.js#L9)

```diff
-     const aZ = new WeakMap;
+     Ck(7794);
+     var Xk = Ck(62),
+       Sk = Ck(1874),
+       Tk = Ck(7801),
+       wk = Ck(7422),
+       ik = Ck(1402);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L11-L12` → after: `L15-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L15-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/323.js#L15-L32) · [Before (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/323.js#L11-L12)

```diff
-     function sZ(ZZ, fZ) {
-       return aZ.set(ZZ, fZ), ZZ
+     function Gk() {
+       const kk = {
+         saved: !1
+       };
+       return Sk.NotificationProvider.showCustomPopup({
+         body: ek => (0, ik.jsx)(Vk, {
+           onSave: Ck => {
+             kk.saved = !0, (0, wk.l)(Ck), ek()
+           },
+           onSkip: ek
+         }),
+         middleScreenPopupClassName: "InterestPopup",
+         disableExitButton: !0,
+         ignoreBackgroundPress: !0,
+         onClose: () => {
+           kk.saved || (0, wk.m)("popup")
+ ... (2 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L16-L17` → after: `L36-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L36-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/323.js#L36-L46) · [Before (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/323.js#L16-L17)

```diff
-       var fZ;
-       return null !== (fZ = aZ.get(ZZ)) && void 0 !== fZ ? fZ : null
+       let {
+         onSave: ek,
+         onSkip: Ck
+       } = kk;
+       return (0, Xk.useEffect)((() => {
+         (0, wk.i)()
+       }), []), (0, ik.jsx)(Tk.e, {
+         onSave: ek,
+         onSkip: Ck,
+         padDefaultFocus: !0
+       })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/324.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/324.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05)

#### 1. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L4` → after: `L4-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L4-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/324.js#L4-L179) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/324.js#L4)

```diff
-   42716: (ZZ, fZ, QZ) => {
+   42854: (kk, ek, Ck) => {
+     Ck.r(ek), Ck.d(ek, {
+       PartyStripFigures: () => yk
+     });
+     var Xk = Ck(62),
+       Sk = Ck(7893),
+       Tk = Ck(40190),
+       wk = Ck(42862),
+       ik = Ck(42872),
+       Gk = Ck(7880),
+       Vk = Ck(42283),
+       Yk = Ck(42292),
+       dk = Ck(7885);
+ 
+     function uk(kk) {
+       return (0, Vk.e)(kk)
+ ... (160 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L6` → after: `L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/324.js#L181) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/324.js#L6)

```diff
-       settleGuestBackupConflict: () => KZ
+       c: () => Tk
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L8-L39` → after: `L183-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L183-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/324.js#L183-L251) · [Before (L8-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/324.js#L8-L39)

```diff
-     var aZ = QZ(1203),
-       sZ = QZ(2559),
-       GZ = QZ(1621),
-       pZ = QZ(2497),
-       yZ = QZ(20),
-       rZ = QZ(3020),
-       NZ = QZ(1514),
-       gZ = QZ(1138),
-       IZ = QZ(1428),
-       CZ = QZ(3031);
-     async function KZ() {
-       try {
-         await pZ.b;
-         const fZ = await IZ.userContextManager.getCurrentUserContext(),
-           QZ = gZ.b.heldConflict();
-         if (null === QZ) return;
- ... (16 more removed lines; see GitHub link above)
+     var Xk = Ck(62),
+       Sk = Ck(6367);
+ 
+     function Tk(kk, ek, Ck) {
+       const Tk = (0, Xk.useRef)(null),
+         {
+           width: wk,
+           height: ik
+         } = (0, Sk.d)(kk);
+       (0, Xk.useEffect)((() => {
+         const Ck = ek(kk.current);
+         return Tk.current = Ck, () => {
+           Ck.close(), Tk.current = null
+         }
+       }), [kk, ek]), (0, Xk.useEffect)((() => {
+         wk <= 0 || ik <= 0 || Tk.current.resize(wk, ik)
+ ... (53 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L41-L80` → after: `L253-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L253-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/324.js#L253-L261) · [Before (L41-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/324.js#L41-L80)

```diff
-           if (!vZ(await IZ.userContextManager.getCurrentUserContext(), ZZ)) return void uZ("held", ZZ);
-           const {
-             backup: aZ
-           } = ZZ;
-           uZ("yielded", ZZ);
-           const {
-             gameAccountReleased: sZ
-           } = fZ, GZ = await (0, CZ.g)(aZ, {
-             leftKeepsGameAccount: !sZ,
-             gameAccountReleased: sZ
-           });
-           if (GZ !== aZ.accountId) return void console.error(`The app's guest backup gave the device ${aZ.accountId}, but it signed in as ${GZ}`);
-           (0, rZ.i)(await IZ.userContextManager.getCurrentUserContext(), "welcomeBack")
-         }(QZ, aZ)
-       } catch (ZZ) {
-         console.error("Failed to settle the app's guest backup's conflict:", ZZ)
- ... (24 more removed lines; see GitHub link above)
+         }
+       }
+     }
+     const ik = wk([0, 0, 0], [0, 0, 0], .07),
+       Gk = (0, Sk.d)((0, Xk.d)(ik), "mobIdle"),
+       Vk = wk([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
+       Yk = wk([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
+       dk = (0, Sk.d)((0, Xk.d)(Vk), "gunReady"),
+       uk = (0, Sk.d)((0, Xk.d)(Yk), "gunAimed")
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/325.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/325.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02)

#### 1. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/325.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/325.js#L4)

```diff
-   44609: (ZZ, fZ, QZ) => {
+   55345: (kk, ek, Ck) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L6-L9` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/325.js#L6) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/325.js#L6-L9)

```diff
-       reportLowDroppedToClassic: () => KZ,
-       reportShaderPackCouldntRun: () => IZ,
-       reportShaderPackFailedInGame: () => CZ,
-       reportShaderPackSession: () => vZ
+       PostMatchWinners: () => Kk
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L11-L18` → after: `L8-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L8-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/325.js#L8-L74) · [Before (L11-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/325.js#L11-L18)

```diff
-     var aZ = QZ(459),
-       sZ = QZ(904),
-       GZ = QZ(1946),
-       pZ = QZ(2379),
-       yZ = QZ(1957),
-       rZ = QZ(42741),
-       NZ = QZ(1230),
-       gZ = QZ(42725);
+     var Xk = Ck(62),
+       Sk = Ck(1363),
+       Tk = Ck.n(Sk),
+       wk = Ck(40190),
+       ik = Ck(42862),
+       Gk = Ck(42872),
+       Vk = Ck(2816),
+       Yk = Ck(10942),
+       dk = Ck(10940),
+       uk = Ck(1402);
+     const Kk = (0, Xk.memo)((function(kk) {
+       var ek, Ck;
+       let {
+         view: Sk
+       } = kk;
+       const Kk = (0, Vk.i)("players"),
+ ... (51 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L20-L21` → after: `L76-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L76-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/325.js#L76-L111) · [Before (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/325.js#L20-L21)

```diff
-     function IZ(ZZ) {
-       (0, pZ.reportClientError)("matchmake_failed", ZZ, aZ.n[aZ.n.SHADER_PACK])
+     function Tk(kk, ek, Ck) {
+       const Tk = (0, Xk.useRef)(null),
+         {
+           width: wk,
+           height: ik
+         } = (0, Sk.d)(kk);
+       (0, Xk.useEffect)((() => {
+         const Ck = ek(kk.current);
+         return Tk.current = Ck, () => {
+           Ck.close(), Tk.current = null
+         }
+       }), [kk, ek]), (0, Xk.useEffect)((() => {
+         wk <= 0 || ik <= 0 || Tk.current.resize(wk, ik)
+       }), [wk, ik]), (0, Xk.useEffect)((() => {
+         Tk.current.show(Ck)
+       }), [Ck])
+ ... (20 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L24-L35` → after: `L114-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L114-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/325.js#L114-L142) · [Before (L24-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/325.js#L24-L35)

```diff
-     function CZ() {
-       IZ("shaderPack:failedToCompile"), gZ.shaderPackPage.loadActivePreset().then((async ZZ => {
-         if (null !== ZZ && void 0 !== ZZ && ZZ.presetCopy) {
-           const {
-             turnOffFailedPreset: fZ
-           } = await QZ.e(201).then((() => QZ(10884)));
-           await fZ(ZZ.presetCopy)
-         } else if (null !== ZZ && void 0 !== ZZ && ZZ.fromTestArm) {
-           const {
-             noteShaderPackPresetV2LowFailed: ZZ
-           } = await Promise.resolve().then((() => QZ(6261)));
-           ZZ()
+     function wk(kk, ek, Ck) {
+       return {
+         MX: 3200,
+         loop: !0,
+         LX: {
+           Root: {
+             timeline: [0, .5, 1].map((kk => ({
+               timeFraction: kk,
+               position: {
+                 DX: "catmull-rom-spline",
+                 point: [0, .5 === kk ? .18 : 0, 0]
+               }
+             })))
+           },
+           HeadMesh: {
+             timeline: [0, .25, .75, 1].map((kk => ({
+ ... (13 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L37-L39` → after: `L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/325.js#L144) · [Before (L37-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/325.js#L37-L39)

```diff
-       })).catch((ZZ => {
-         console.error("Failed to turn off the shader pack preset", ZZ)
-       }))
+       }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L41-L126` → after: `L146-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L146-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/325.js#L146-L151) · [Before (L41-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/325.js#L41-L126)

```diff
- 
-     function KZ() {
-       IZ("shaderPack:lowDroppedToClassic"), gZ.shaderPackPage.loadActivePreset().then((async ZZ => {
-         if (null !== ZZ && void 0 !== ZZ && ZZ.presetCopy) {
-           const {
-             turnOffFailedPreset: fZ
-           } = await QZ.e(201).then((() => QZ(10884)));
-           await fZ(ZZ.presetCopy)
-         } else if (null !== ZZ && void 0 !== ZZ && ZZ.fromTestArm) {
-           const {
-             noteShaderPackPresetV2LowDroppedOnGl: ZZ
-           } = await Promise.resolve().then((() => QZ(6261)));
-           ZZ()
-         }
-       })).catch((ZZ => {
-         console.error("Failed to turn off the Low WebGL2 dropped", ZZ)
- ... (70 more removed lines; see GitHub link above)
+     const ik = wk([0, 0, 0], [0, 0, 0], .07),
+       Gk = (0, Sk.d)((0, Xk.d)(ik), "mobIdle"),
+       Vk = wk([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
+       Yk = wk([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
+       dk = (0, Sk.d)((0, Xk.d)(Vk), "gunReady"),
+       uk = (0, Sk.d)((0, Xk.d)(Yk), "gunAimed")
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/326.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/326.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea)

#### 1. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L4-L138` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/326.js#L4-L7) · [Before (L4-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/326.js#L4-L138)

```diff
-   54711: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       CLASSIC_MAX_PLAYERS: () => tZ.b,
-       DOCS_AGENT_PART_CHARS: () => Df.c,
-       DOCS_LLMS_FULL_TXT_PATH: () => Df.g,
-       DOCS_LLMS_TXT_PATH: () => Df.j,
-       DOCS_LLMS_TXT_URL: () => Df.k,
-       DOCS_SLUG_PATTERN: () => Df.m,
-       ROOT_LLMS_TXT_PATH: () => Df.n,
-       allGamemodeSettings: () => aZ.e,
-       arcadeModeStaticConfig: () => qZ.b,
-       arenaStaticConfig: () => yf,
-       backroomsStaticConfig: () => pf.d,
-       battleBoxStaticConfig: () => If,
-       bedwarsStaticConfig: () => XZ.c,
-       bloxdAggregatorConfig: () => rZ.d,
- ... (119 more removed lines; see GitHub link above)
+   42865: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       d: () => Sk,
+       e: () => Tk
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L140-L409` → after: `L9-L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L9-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/326.js#L9-L270) · [Before (L140-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/326.js#L140-L409)

```diff
-     var aZ = QZ(143),
-       sZ = QZ(1306),
-       GZ = QZ(42753),
-       pZ = QZ(1323),
-       yZ = QZ(1343),
-       rZ = QZ(1317),
-       NZ = QZ(1299),
-       gZ = QZ(1312),
-       IZ = QZ(1291),
-       CZ = QZ(1286),
-       KZ = QZ(502),
-       vZ = QZ(526),
-       uZ = QZ(504),
-       qZ = QZ(511),
-       zZ = QZ(519),
-       hZ = QZ(522),
- ... (254 more removed lines; see GitHub link above)
+     const Xk = new WeakMap;
+ 
+     function Sk(kk, ek) {
+       return Xk.set(kk, ek), kk
+     }
+ 
+     function Tk(kk) {
+       var ek;
+       return null !== (ek = Xk.get(kk)) && void 0 !== ek ? ek : null
+     }
+   },
+   42867: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       d: () => ik
+     });
+     let Xk = function(kk) {
+ ... (246 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L411-L470` → after: `L272-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L272-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/326.js#L272-L316) · [Before (L411-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/326.js#L411-L470)

```diff
-     var bf = QZ(2027),
-       Af = QZ(2044),
-       Wf = QZ(6932),
-       Sf = QZ(6940),
-       Lf = QZ(2036),
-       ef = QZ(5600),
-       Mf = QZ(2003),
-       Xf = QZ(2062);
- 
-     function df(ZZ, fZ, QZ) {
-       return `<${ZZ}><h2>${(0,Mf.e)(fZ)}</h2>${QZ}</${ZZ}>`
-     }
- 
-     function Ef(ZZ) {
-       return ZZ.map((ZZ => `<p>${(0,Mf.e)(ZZ)}</p>`)).join("")
-     }
- ... (44 more removed lines; see GitHub link above)
+       return {
+         EX: Vk,
+         sX: dk
+       }
+     }
+ 
+     function Jk(kk) {
+       return Pk("number" === typeof kk ? [kk, kk, kk] : kk)
+     }
+ 
+     function Pk(kk) {
+       return [xk(kk[0]), xk(kk[1]), xk(kk[2])]
+     }
+ 
+     function xk(kk) {
+       return Number.isFinite(kk) ? Math.min(16, Math.max(-16, kk)) : kk
+ ... (29 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/327.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/327.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/327.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/327.js#L4-L6)

```diff
-   43806: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       default: () => mZ
+   42880: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       settleGuestBackupConflict: () => Kk
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L8-L194` → after: `L8-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L8-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/327.js#L8-L24) · [Before (L8-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/327.js#L8-L194)

```diff
-     QZ(10049);
-     var aZ = QZ(74),
-       sZ = QZ(43811),
-       GZ = QZ(44100),
-       pZ = QZ(44194),
-       yZ = QZ(44229),
-       rZ = QZ(44238),
-       NZ = QZ(44310),
-       gZ = QZ(44319),
-       IZ = QZ(44325),
-       CZ = QZ(44362),
-       KZ = (QZ(44371), QZ(746)),
-       vZ = QZ(913),
-       uZ = QZ(1509),
-       qZ = QZ(20),
-       zZ = QZ(6141),
- ... (171 more removed lines; see GitHub link above)
+     var Xk = Ck(1205),
+       Sk = Ck(2681),
+       Tk = Ck(1644),
+       wk = Ck(2447),
+       ik = Ck(21),
+       Gk = Ck(3139),
+       Vk = Ck(1522),
+       Yk = Ck(1141),
+       dk = Ck(1420),
+       uk = Ck(3153);
+     async function Kk() {
+       try {
+         await wk.d;
+         const ek = await dk.userContextManager.getCurrentUserContext(),
+           Ck = Yk.d.heldConflict();
+         if (null === Ck) return;
+ ... (1 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L197-L247` → after: `L27-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L27-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/327.js#L27-L32) · [Before (L197-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/327.js#L197-L247)

```diff
-           fZ = function(ZZ, fZ) {
-             const QZ = new sZ.d(ZZ, !0, {
-                 stencil: !1
-               }, !0),
-               aZ = new GZ.b(QZ),
-               [KZ, vZ, uZ] = nZ.T;
-             aZ.clearColor = new NZ.e(KZ / 255, vZ / 255, uZ / 255, 1);
-             const qZ = new pZ.e("Heatmap3DCamera", gZ.c.Zero(), aZ);
-             qZ.fov = fZ, qZ.minZ = .05;
-             const zZ = new yZ.e("Heatmap3DLight", new gZ.c(.4, 1, -.6), aZ);
-             zZ.diffuse = NZ.c.White(), zZ.groundColor = NZ.c.Black(), zZ.specular = NZ.c.Black();
-             const hZ = new rZ.d("Heatmap3DCellMaterial", aZ);
-             hZ.diffuseColor = new NZ.c(.4, .4, .4), hZ.emissiveColor = new NZ.c(.62, .62, .62), hZ.specularColor = NZ.c.Black();
-             const oZ = (0, IZ.c)("Heatmap3DCells", {
-               size: 1
-             }, aZ);
- ... (35 more removed lines; see GitHub link above)
+           Xk = await (0, dk.postJsonWithMetricsCookiesAndJsonResponse)(`${Vk.clientSideServerUrls.indexUrl}/index/guest-backup/yield`, {
+             token: Ck.backup.token,
+             unread: Ck.unread
+           }, {
+             retries: 2
+           }, ek.getMetricsCookies())
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L249` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/327.js#L34) · [Before (L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/327.js#L249)

```diff
-           return console.error("Failed to start the 3D heatmap", QZ), void Kf(!0)
+           return console.error("Couldn't ask whether the page's guest gives way to the app's guest backup's:", kk), void Jk("held", Ck)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L251-L300` → after: `L36-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L36-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/327.js#L36-L39) · [Before (L251-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/327.js#L251-L300)

```diff
-         return gf.current = fZ, fZ.engine.runRenderLoop((() => {
-           const ZZ = fZ.camera;
-           ZZ.fov !== fZ.targetFieldOfView && (ZZ.fov += (fZ.targetFieldOfView - ZZ.fov) * (ZZ.fov > fZ.targetFieldOfView ? .3 : .2), Math.abs(fZ.targetFieldOfView - ZZ.fov) < 5e-4 && (ZZ.fov = fZ.targetFieldOfView), fZ.needsRender = !0), fZ.needsRender && (fZ.ip.render(), fZ.need … [truncated]
-         })), () => {
-           gf.current = null, fZ.engine.dispose()
-         }
-       }), []), (0, aZ.useEffect)((() => {
-         const ZZ = Nf.current;
-         if (!ZZ) return;
-         const fZ = () => {
-             hf.current = !1, uf(document.pointerLockElement === ZZ)
-           },
-           QZ = () => {
-             hf.current && (hf.current = !1, zf(!1))
-           },
-           aZ = fZ => {
- ... (34 more removed lines; see GitHub link above)
+         await async function(kk, ek) {
+           if ("reason" in ek) {
+             var Ck;
+             return "hasProgress" === ek.reason && (null === (Ck = Yk.d.heldConflict()) || void 0 === Ck ? void 0 : Ck.pageAccountId) !== kk.pageAccountId ? void Jk("held", kk) : (await Yk.d.settle(), void Jk("hasProgress" === ek.reason ? "od" : ek.reason, kk))
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L302-L336` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/327.js#L41) · [Before (L302-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/327.js#L302-L336)

```diff
-           wZ(ZZ.cells, Float32Array.from(sZ), Float32Array.from(GZ), GZ.length / 4), ZZ.translucent = {
-             RP: Float32Array.from(pZ),
-             colours: Float32Array.from(yZ),
-             count: yZ.length / 4
-           }, ZZ.translucentSortedFrom = null, jZ(ZZ), ZZ.needsRender = !0
-         }(ZZ, tf, QZ, EZ)
-       }), [tf, QZ, EZ]), (0, aZ.useEffect)((() => {
-         const ZZ = gf.current;
-         null !== ZZ && function(ZZ, fZ) {
-           ZZ.chunkGridOrigin = fZ, ZZ.chunkGridCentre = null, xZ(ZZ)
-         }(ZZ, UZ.min)
-       }), [UZ]), (0, aZ.useEffect)((() => {
-         const ZZ = gf.current;
-         null !== ZZ && function(ZZ, fZ, QZ) {
-           const aZ = [],
-             sZ = [];
- ... (19 more removed lines; see GitHub link above)
+           if (!Qk(await dk.userContextManager.getCurrentUserContext(), kk)) return void Jk("held", kk);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L338` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/327.js#L43) · [Before (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/327.js#L338)

```diff
-             camera: aZ
+             backup: Xk
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L340-L609` → after: `L45-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L45-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/327.js#L45-L56) · [Before (L340-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/327.js#L340-L609)

```diff
-           aZ.position.set(fZ.position[0], fZ.position[1], fZ.position[2]), aZ.rotation.set(fZ.pitch, fZ.heading, 0);
-           const sZ = (tZ + 1) * vZ.h.IC * Math.sqrt(3);
-           aZ.maxZ = Math.max(sZ, Math.hypot(...pf(fZ.position, yf(sf({
-             min: [0, 0, 0],
-             max: QZ
-           }), -1))) + 2 * Math.hypot(...QZ)), xZ(ZZ), jZ(ZZ), ZZ.needsRender = !0
-         }(ZZ, Vf, Ef)
-       }), [Vf, Ef]), (0, aZ.useEffect)((() => {
-         const ZZ = gf.current;
-         null !== ZZ && (ZZ.targetOutline.isVisible = null !== Yf, null !== Yf && ZZ.targetOutline.position.set(Yf.x - Mf[0] + .5, Yf.y - Mf[1] + .5, Yf.z - Mf[2] + .5), ZZ.needsRender = !0)
-       }), [Yf, Mf]);
-       return (0, AZ.jsxs)("div", {
-         className: "StudioHeatmapMap StudioHeatmap3D",
-         ref: rf,
-         children: [(0, AZ.jsx)("canvas", {
-           className: "StudioHeatmapMapCanvas",
- ... (254 more removed lines; see GitHub link above)
+           Jk("yielded", kk);
+           const {
+             gameAccountReleased: Sk
+           } = ek, Tk = await (0, uk.g)(Xk, {
+             leftKeepsGameAccount: !Sk,
+             gameAccountReleased: Sk
+           });
+           if (Tk !== Xk.accountId) return void console.error(`The app's guest backup gave the device ${Xk.accountId}, but it signed in as ${Tk}`);
+           (0, Gk.h)(await dk.userContextManager.getCurrentUserContext(), "welcomeBack")
+         }(Ck, Xk)
+       } catch (kk) {
+         console.error("Failed to settle the app's guest backup's conflict:", kk)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L620-L680` → after: `L61-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L61-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/327.js#L61-L65) · [Before (L620-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/327.js#L620-L680)

```diff
-       const QZ = (QZ, aZ, sZ) => new gZ.c(0 === QZ ? ZZ[0] : fZ[0], 0 === aZ ? ZZ[1] : fZ[1], 0 === sZ ? ZZ[2] : fZ[2]),
-         aZ = [];
-       for (const sZ of [0, 1])
-         for (const ZZ of [0, 1]) aZ.push([QZ(0, sZ, ZZ), QZ(1, sZ, ZZ)], [QZ(sZ, 0, ZZ), QZ(sZ, 1, ZZ)], [QZ(sZ, ZZ, 0), QZ(sZ, ZZ, 1)]);
-       return aZ
-     }
- 
-     function Zf(ZZ) {
-       return [Math.sin(ZZ.heading) * Math.cos(ZZ.pitch), -Math.sin(ZZ.pitch), Math.cos(ZZ.heading) * Math.cos(ZZ.pitch)]
-     }
- 
-     function ff(ZZ) {
-       return [Math.cos(ZZ), 0, -Math.sin(ZZ)]
-     }
- 
-     function Qf(ZZ, fZ, QZ) {
- ... (45 more removed lines; see GitHub link above)
+       let {
+         whamm: Ck,
+         type: Tk
+       } = kk;
+       return Ck === ek.pageAccountId && null !== Tk && (Tk === Xk.e.ANONYMOUS || (0, Sk.e)(Tk)) && !(0, ik.f)(ik.b.get("gameState"))
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L684-L771` → after: `L69-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L69-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/327.js#L69-L79) · [Before (L684-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/327.js#L684-L771)

```diff
-       return [ZZ[0] + fZ[0], ZZ[1] + fZ[1], ZZ[2] + fZ[2]]
-     }
- 
-     function yf(ZZ, fZ) {
-       return [ZZ[0] * fZ, ZZ[1] * fZ, ZZ[2] * fZ]
-     }
- 
-     function rf(ZZ, fZ) {
-       return ZZ[0] * fZ[0] + ZZ[1] * fZ[1] + ZZ[2] * fZ[2]
-     }
- 
-     function Nf(ZZ, fZ) {
-       return [ZZ[1] * fZ[2] - ZZ[2] * fZ[1], ZZ[2] * fZ[0] - ZZ[0] * fZ[2], ZZ[0] * fZ[1] - ZZ[1] * fZ[0]]
-     }
-   },
-   42924: (ZZ, fZ, QZ) => {
- ... (72 more removed lines; see GitHub link above)
+       let {
+         unread: Ck,
+         pageAccountId: Xk,
+         backup: Sk
+       } = ek;
+       (0, Tk.logClientLineFromEveryPage)("guest_backup_conflict", {
+         outcome: kk,
+         unread: Ck ? "1" : "0",
+         page: Xk,
+         backup: Sk.accountId
+       })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/328.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/328.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L4-L177` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/328.js#L4) · [Before (L4-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/328.js#L4-L177)

```diff
-   44519: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => aZ,
-       g: () => sZ
-     });
-     const aZ = "The world isn't loaded, so no blocks can be seen.",
-       sZ = "The world isn't loaded, so nothing in it can be seen."
-   },
-   43167: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => cZ,
-       g: () => JZ
-     });
-     var aZ = QZ(4022),
-       sZ = QZ(1900),
-       GZ = QZ(74),
- ... (158 more removed lines; see GitHub link above)
+   44803: (kk, ek, Ck) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L179-L932` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/328.js#L6-L9) · [Before (L179-L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/328.js#L179-L932)

```diff
-       startWasmPadGameplay: () => lf
-     });
-     var aZ = QZ(13510);
-     var sZ = QZ(23),
-       GZ = QZ(13416),
-       pZ = QZ(13428),
-       yZ = QZ(12800),
-       rZ = QZ(12829),
-       NZ = QZ(12812),
-       gZ = QZ(12772);
-     class IZ {
-       constructor() {
-         this.fullTiltSinceMs = null
-       }
-       update(ZZ, fZ, QZ) {
-         const aZ = (0, gZ.j)(ZZ, fZ.lookDeadzone);
- ... (738 more removed lines; see GitHub link above)
+       reportLowDroppedToClassic: () => Kk,
+       reportShaderPackCouldntRun: () => dk,
+       reportShaderPackFailedInGame: () => uk,
+       reportShaderPackSession: () => Qk
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L934-L935` → after: `L11-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L11-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/328.js#L11-L18) · [Before (L934-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/328.js#L934-L935)

```diff
-     var aZ = QZ(44519),
-       sZ = QZ(42990);
+     var Xk = Ck(417),
+       Sk = Ck(891),
+       Tk = Ck(2053),
+       wk = Ck(2534),
+       ik = Ck(2058),
+       Gk = Ck(42911),
+       Vk = Ck(1227),
+       Yk = Ck(42894);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L938-L941` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/328.js#L21) · [Before (L938-L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/328.js#L938-L941)

```diff
-       return {
-         current: () => ZZ,
-         watch: () => () => {}
-       }
+       (0, wk.reportClientError)("matchmake_failed", kk, Xk.k[Xk.k.SHADER_PACK])
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L944-L1178` → after: `L24-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L24-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/328.js#L24-L35) · [Before (L944-L1178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/328.js#L944-L1178)

```diff
-     function pZ() {}
-     const yZ = Object.freeze([0, 0, 0]),
-       rZ = {
-         states: {
-           health: GZ({
-             health: null,
-             maxHealth: null,
-             shield: null,
-             maxShield: null
-           }),
-           inventory: GZ({
-             player: [],
-             chestOrCreative: [],
-             chest: null,
-             creative: !1,
-             selectedSlot: 0,
- ... (219 more removed lines; see GitHub link above)
+     function uk() {
+       dk("shaderPack:failedToCompile"), Yk.shaderPackPage.loadActivePreset().then((async kk => {
+         if (null !== kk && void 0 !== kk && kk.presetCopy) {
+           const {
+             turnOffFailedPreset: ek
+           } = await Ck.e(202).then((() => Ck(11193)));
+           await ek(kk.presetCopy)
+         } else if (null !== kk && void 0 !== kk && kk.fromTestArm) {
+           const {
+             noteShaderPackPresetV2LowFailed: kk
+           } = await Promise.resolve().then((() => Ck(6468)));
+           kk()
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1180-L1195` → after: `L37-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L37-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/328.js#L37-L39) · [Before (L1180-L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/328.js#L1180-L1195)

```diff
-       }
-   },
-   44534: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => pZ,
-       g: () => GZ,
-       k: () => sZ
-     });
-     let aZ = null;
- 
-     function sZ(ZZ) {
-       aZ = ZZ
-     }
- 
-     function GZ(ZZ) {
-       aZ === ZZ && (aZ = null)
+       })).catch((kk => {
+         console.error("Failed to turn off the shader pack preset", kk)
+       }))
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1199-L1383` → after: `L43-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L43-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/328.js#L43-L56) · [Before (L1199-L1383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/328.js#L1199-L1383)

```diff
-       var ZZ;
-       null === (ZZ = aZ) || void 0 === ZZ || ZZ()
-     }
-   },
-   44466: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       $: () => oZ,
-       C: () => LZ,
-       D: () => WZ,
-       H: () => bZ,
-       J: () => MZ,
-       K: () => nZ,
-       L: () => JZ,
-       N: () => qZ,
-       R: () => SZ,
-       U: () => dZ,
- ... (169 more removed lines; see GitHub link above)
+       dk("shaderPack:lowDroppedToClassic"), Yk.shaderPackPage.loadActivePreset().then((async kk => {
+         if (null !== kk && void 0 !== kk && kk.presetCopy) {
+           const {
+             turnOffFailedPreset: ek
+           } = await Ck.e(202).then((() => Ck(11193)));
+           await ek(kk.presetCopy)
+         } else if (null !== kk && void 0 !== kk && kk.fromTestArm) {
+           const {
+             noteShaderPackPresetV2LowDroppedOnGl: kk
+           } = await Promise.resolve().then((() => Ck(6468)));
+           kk()
+         }
+       })).catch((kk => {
+         console.error("Failed to turn off the Low WebGL2 dropped", kk)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1386-L1403` → after: `L59-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L59-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/328.js#L59-L69) · [Before (L1386-L1403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/328.js#L1386-L1403)

```diff
- 
-     function tZ(ZZ) {
-       return pZ(ZZ)
-     }
- 
-     function iZ(ZZ) {
-       return null === (fZ = ZZ) || "object" !== typeof fZ ? fZ : [pZ(fZ.Py), pZ(fZ.Uy)];
-       var fZ
-     }
- 
-     function HZ(ZZ) {
-       return null === (fZ = ZZ) || "object" !== typeof fZ ? fZ : [pZ(fZ.tp), fZ.accepted, fZ.Hp];
-       var fZ
-     }
- 
-     function PZ(ZZ) {
- ... (2 more removed lines; see GitHub link above)
+     async function Qk(kk, ek) {
+       var Ck;
+       const Xk = null === (Ck = await Yk.shaderPackPage.preload()) || void 0 === Ck ? void 0 : Ck.listing,
+         wk = (0, Gk.e)();
+       Xk && null !== wk && await ik.c.reportShaderPackSession(kk, {
+         packId: Xk.packId,
+         sourceHash: Xk.sourceHash,
+         game: (0, Tk.e)(ek, Sk.E, "other"),
+         playSessionId: wk,
+         visitSessionId: (0, Vk.g)()
+       })
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1406` → after: `L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/328.js#L72) · [Before (L1406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/328.js#L1406)

```diff
-   44542: (ZZ, fZ, QZ) => {
+   42911: (kk, ek, Ck) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1409` → after: `L75-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L75-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/328.js#L75-L77) · [Before (L1409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/328.js#L1409)

```diff
-       f: () => sZ
+       f: () => Yk,
+       h: () => Kk,
+       k: () => dk
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1411-L1424` → after: `L79-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L79-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/328.js#L79-L89) · [Before (L1411-L1424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/328.js#L1411-L1424)

```diff
-     const aZ = ["creative", "useCreativeInventory"];
- 
-     function sZ(ZZ) {
-       return Boolean(ZZ("creative")) || Boolean(ZZ("useCreativeInventory"))
-     }
-   },
-   43187: (ZZ, fZ, QZ) => {
-     function aZ(ZZ) {
-       return ZZ.includes("Leaf Bed")
-     }
- 
-     function sZ(ZZ) {
-       return / Bed(?: Head)?(?:\||$)/.test(ZZ) && !aZ(ZZ)
-     }
+     var Xk = Ck(156),
+       Sk = Ck(1148),
+       Tk = Ck(1236),
+       wk = Ck(34);
+     const ik = {
+         idStorageKey: "playSessionId",
+         lastActivityStorageKey: "playSessionLastActivityMs",
+         expiryMs: 3e5
+       },
+       Gk = "playSessionGameNameWithVariation",
+       Vk = "wasMatchmakePlayer";
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1426-L1427` → after: `L91-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L91-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/328.js#L91-L93) · [Before (L1426-L1427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/328.js#L1426-L1427)

```diff
-     function GZ(ZZ) {
-       return ZZ.includes(" Strongbed")
+     function Yk() {
+       let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : wk.g;
+       (0, Tk.f)(kk, ik)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1430-L1431` → after: `L96-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L96-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/328.js#L96-L97) · [Before (L1430-L1431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/328.js#L1430-L1431)

```diff
-     function pZ(ZZ) {
-       return aZ(ZZ) || sZ(ZZ) || GZ(ZZ)
+     function dk() {
+       (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : wk.g).setItem(Vk, !0)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1449-L1461` → after: `L101-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L101-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/328.js#L101-L125) · [Before (L1449-L1461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/328.js#L1449-L1461)

```diff
-       if (null !== GZ) return GZ;
-       const ZZ = [],
-         fZ = [],
-         QZ = [],
-         pZ = [];
-       for (const GZ of Object.keys(sZ.l))(0, aZ.h)(GZ) ? ZZ.push(GZ) : (0, aZ.p)(GZ) && fZ.push(GZ), (0, aZ.l)(GZ) && QZ.push(GZ), (GZ.includes(" Bed Head") || GZ.includes(" Strongbed Head")) && pZ.push(GZ);
-       return GZ = {
-         leafBeds: ZZ,
-         woolBeds: fZ,
-         strongBeds: QZ,
-         beds: [...ZZ, ...fZ, ...QZ],
-         bedHeads: pZ
-       }, GZ
+       let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : wk.g;
+       return (0, Tk.c)(kk, ik)
+     }
+ 
+     function Kk(kk) {
+       let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wk.g;
+       const Ck = (0, Tk.c)(ek, ik),
+         Yk = function(kk) {
+           const ek = kk.getItem(Gk);
+           return "string" !== typeof ek ? null : ek
+         }(ek),
+         dk = function() {
+           return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : wk.g).getItem(Vk)
+         }(ek);
+       let uk;
+       return uk = null !== Ck && null !== Yk && (0, Tk.e)(ek, ik) && function(kk, ek, Ck) {
+ ... (9 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/329.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/329.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe)

#### 1. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L4-L7` → after: `L4-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L4-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/329.js#L4-L138) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/329.js#L4-L7)

```diff
-   43203: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => qa,
-       ungzip: () => ua
+   54951: (kk, ek, Ck) => {
+     Ck.r(ek), Ck.d(ek, {
+       CLASSIC_MAX_PLAYERS: () => jk.e,
+       DOCS_AGENT_PART_CHARS: () => Ee.c,
+       DOCS_LLMS_FULL_TXT_PATH: () => Ee.e,
+       DOCS_LLMS_TXT_PATH: () => Ee.f,
+       DOCS_LLMS_TXT_URL: () => Ee.g,
+       DOCS_SLUG_PATTERN: () => Ee.j,
+       ROOT_LLMS_TXT_PATH: () => Ee.k,
+       allGamemodeSettings: () => Xk.b,
+       arcadeModeStaticConfig: () => Pk.d,
+       arenaStaticConfig: () => ie,
+       backroomsStaticConfig: () => we.d,
+       battleBoxStaticConfig: () => de,
+       bedwarsStaticConfig: () => bk.d,
+       bloxdAggregatorConfig: () => Gk.b,
+ ... (119 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L9-L96` → after: `L140-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L140-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/329.js#L140-L207) · [Before (L9-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/329.js#L9-L96)

```diff
- 
-     function aZ(ZZ) {
-       let fZ = ZZ.length;
-       for (; --fZ >= 0;) ZZ[fZ] = 0
-     }
-     const sZ = 256,
-       GZ = 286,
-       pZ = 30,
-       yZ = 15,
-       rZ = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0]),
-       NZ = new Uint8Array([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13]),
-       gZ = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 3, 7]),
-       IZ = new Uint8Array([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
-       CZ = new Array(576);
-     aZ(CZ);
-     const KZ = new Array(60);
- ... (72 more removed lines; see GitHub link above)
+     var Xk = Ck(135),
+       Sk = Ck(1322),
+       Tk = Ck(42930),
+       wk = Ck(1334),
+       ik = Ck(1347),
+       Gk = Ck(1330),
+       Vk = Ck(1314),
+       Yk = Ck(1325),
+       dk = Ck(1311),
+       uk = Ck(1304),
+       Kk = Ck(467),
+       Qk = Ck(499),
+       Jk = Ck(471),
+       Pk = Ck(477),
+       xk = Ck(482),
+       ck = Ck(491),
+ ... (52 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L98-L130` → after: `L209-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L209-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/329.js#L209-L221) · [Before (L98-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/329.js#L98-L130)

```diff
-       iZ = (ZZ, fZ) => {
-         const QZ = fZ.dyn_tree,
-           aZ = fZ.stat_desc.static_tree,
-           sZ = fZ.stat_desc.has_stree,
-           GZ = fZ.stat_desc.elems;
-         let pZ, rZ, NZ, gZ = -1;
-         for (ZZ.heap_len = 0, ZZ.heap_max = 573, pZ = 0; pZ < GZ; pZ++) 0 !== QZ[2 * pZ] ? (ZZ.heap[++ZZ.heap_len] = gZ = pZ, ZZ.depth[pZ] = 0) : QZ[2 * pZ + 1] = 0;
-         for (; ZZ.heap_len < 2;) NZ = ZZ.heap[++ZZ.heap_len] = gZ < 2 ? ++gZ : 0, QZ[2 * NZ] = 1, ZZ.depth[NZ] = 0, ZZ.opt_len--, sZ && (ZZ.static_len -= aZ[2 * NZ + 1]);
-         for (fZ.max_code = gZ, pZ = ZZ.heap_len >> 1; pZ >= 1; pZ--) EZ(ZZ, QZ, pZ);
-         NZ = GZ;
-         do {
-           pZ = ZZ.heap[1], ZZ.heap[1] = ZZ.heap[ZZ.heap_len--], EZ(ZZ, QZ, 1), rZ = ZZ.heap[1], ZZ.heap[--ZZ.heap_max] = pZ, ZZ.heap[--ZZ.heap_max] = rZ, QZ[2 * NZ] = QZ[2 * pZ] + QZ[2 * rZ], ZZ.depth[NZ] = (ZZ.depth[pZ] >= ZZ.depth[rZ] ? ZZ.depth[pZ] : ZZ.depth[rZ]) + 1, QZ[2 *  … [truncated]
-         } while (ZZ.heap_len >= 2);
-         ZZ.heap[--ZZ.heap_max] = ZZ.heap[1], ((ZZ, fZ) => {
-           const QZ = fZ.dyn_tree,
-             aZ = fZ.max_code,
- ... (17 more removed lines; see GitHub link above)
+       Ge = {
+         type: "Arena",
+         title: "Goldrush",
+         description: "Who is the best miner?\nMine gold and deposit it at your spawn, but beware of others killing you",
+         smallPicture: "goldrushThumbnail",
+         largePicture: "goldrushThumbnailLarge",
+         thumbnailUseLongRatio: !1,
+         badges: [{
+           type: "limitedTimeGame"
+         }],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
```
