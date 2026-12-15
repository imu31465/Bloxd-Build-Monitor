# Changed — Bundle Modifications Report (Part 015 / 077)

- **Updated at**: `2026-12-16T01:21 JST`
- **Part**: `15 / 77` (**319** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 014](part-014.md) · [Part 016 →](part-016.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/322.js` (bgtm8b.a4ed267c → f5x29.8b65fa83 · continued)

- **File**: `bundles/bloxd.io/chunks/js/322.js` (21 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c)

#### 18. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1535-L1632` → after: `L439-L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L439-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/322.js#L439-L444) · [Before (L1535-L1632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/322.js#L1535-L1632)

```diff
- 
-     function HE(OO) {
-       return Math.max(.0625, Math.min(16, OO))
-     }
-     class QE {
-       constructor(OO, yO, EO, kO, LO, zO, nO) {
-         this.still = yO, this.clock = EO, this.frameDurationS = kO, this.wallNowMs = LO, this.onLoadFailed = nO, this.element = void 0, this.slots = new Map, this.shown = null, this.seekLatencyS = .15, this.lastSeekWallMs = -1 / 0, this.lastPresented = null, this.stats = {
-           frames: 0,
-           sumAbsDriftMs: 0,
-           maxAbsDriftMs: 0,
-           withinOneFrame: 0,
-           seeks: 0
-         }, this.failed = new Set, this.segments = void 0, this.segmentUrls = void 0, this.blobs = new kE, this.stillImage = void 0, this.stillShown = !1, this.failedStillUrl = null, this.segments = zE(OO), this.segmentUrls = new My(zO), this.segmentUrls.reset(this.segments), this … [truncated]
-           console.warn("Replay still failed to load."), this.failedStillUrl = this.stillImage.getAttribute("src"), this.stillImage.removeAttribute("src"), this.onLoadFailed()
-         })), this.element.appendChild(this.stillImage)
-       }
- ... (82 more removed lines; see GitHub link above)
+     async function EJ(DD, JD) {
+       const FD = (0, ZJ.y)(DD);
+       if (!FD) return null;
+       const kD = await (0, VJ.h)(FD),
+         sD = (0, VJ.g)(kD),
+         UD = kD.faq.map((DD => {
```

#### 19. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1634-L1638` → after: `L446-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L446-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/322.js#L446-L447) · [Before (L1634-L1638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/322.js#L1634-L1638)

```diff
-             targetS: yO,
-             currentS: EO,
-             playing: kO,
-             speed: LO,
-             frameDurationS: zO
+             question: JD,
+             answer: FD
```

#### 20. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1640-L2565` → after: `L449-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L449-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/322.js#L449-L461) · [Before (L1640-L2565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/322.js#L1640-L2565)

```diff
-           const nO = EO - yO;
-           if (!kO) return Math.abs(nO) > zO / 2 ? {
-             kind: "seek",
-             mediaTimeS: yO
-           } : {
-             kind: "none"
-           };
-           if (Math.abs(nO) > BE(LO)) return {
-             kind: "seek",
-             mediaTimeS: yO
-           };
-           if (Math.abs(nO) < zO / 4) return {
-             kind: "rate",
-             playbackRate: HE(LO)
-           };
-           const dO = LO - nO / .5;
- ... (910 more removed lines; see GitHub link above)
+           return `<h3>${(0,ZJ.f)(JD)}</h3><p>${(0,ZJ.f)(FD)}</p>`
+         })).join("");
+       return `<main style="position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)"><article>${[`<header><h1>${(0,ZJ.f)(kD.name)}</h1><p>${(0,ZJ.f)(kD.description)}</p></header>`,bJ("section",sD.whatIs,TJ(kD.whatIs)),bJ("section",sD.howToPlay,TJ(kD.howToPlay)) … [truncated]
+     }
+     var YJ = FD(2027),
+       MJ = FD(762),
+       NJ = FD(2024)
+   },
+   41866: (DD, JD, FD) => {
+     FD.d(JD, {
+       e: () => sD
+     });
+     var kD = FD(128);
```

#### 21. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L2569-L2710` → after: `L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/322.js#L465) · [Before (L2569-L2710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/322.js#L2569-L2710)

```diff
-       let {
-         gameAnalyticsId: LO,
-         userContext: nO
-       } = OO;
-       const {
-         t: dO
-       } = (0, GO.B)(), BO = function(OO, yO) {
-         const {
-           t: EO
-         } = (0, GO.B)(), [LO, zO] = (0, kO.useState)({
-           status: "loading"
-         });
-         return (0, kO.useEffect)((() => {
-           let kO = !1;
-           return zO({
-             status: "loading"
- ... (126 more removed lines; see GitHub link above)
+       return null !== (JD = null === (FD = (0, kD.m)(DD)) || void 0 === FD ? void 0 : FD.defaultListedVariation) && void 0 !== JD ? JD : DD
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/323.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/323.js` (51 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3)

#### 1. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L5` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/323.js#L4) · [Before (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/323.js#L5)

```diff
-   42729: (OO, yO, EO) => {
+   44211: (DD, JD, FD) => {
```

#### 2. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L10` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/323.js#L7) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/323.js#L10)

```diff
-       h: () => tB
+       g: () => xD
```

#### 3. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L12-L70` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/323.js#L9-L10) · [Before (L12-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/323.js#L12-L70)

```diff
-     var kO, LO = Object.defineProperty,
-       zO = (OO, yO, EO) => ((OO, yO, EO) => yO in OO ? LO(OO, yO, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: EO
-       }) : OO[yO] = EO)(OO, "symbol" !== typeof yO ? yO + "" : yO, EO),
-       nO = Object.defineProperty,
-       dO = (OO, yO, EO) => ((OO, yO, EO) => yO in OO ? nO(OO, yO, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: EO
-       }) : OO[yO] = EO)(OO, "symbol" !== typeof yO ? yO + "" : yO, EO),
-       BO = (OO => (OO[OO.Document = 0] = "Document", OO[OO.DocumentType = 1] = "DocumentType", OO[OO.Element = 2] = "Element", OO[OO.Text = 3] = "Text", OO[OO.CDATA = 4] = "CDATA", OO[OO.Comment = 5] = "Comment", OO))(BO || {});
-     const HO = {
- ... (43 more removed lines; see GitHub link above)
+     var kD = FD(2724);
+     let sD = !1;
```

#### 4. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L72-L78` → after: `L12-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/323.js#L12-L13) · [Before (L72-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/323.js#L72-L78)

```diff
-     function wO(OO, yO, EO) {
-       var kO, LO;
-       const zO = null == (kO = gO[OO]) ? void 0 : kO[EO];
-       if (zO) return zO.call(yO);
-       const nO = tO(OO),
-         dO = null == (LO = Object.getOwnPropertyDescriptor(nO, EO)) ? void 0 : LO.get;
-       return dO ? ((gO[OO] || (gO[OO] = {}))[EO] = dO, dO.call(yO)) : yO[EO]
+     function UD() {
+       sD = !0
```

#### 5. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L82-L86` → after: `L16-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/323.js#L16-L17) · [Before (L82-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/323.js#L82-L86)

```diff
-     function DO(OO, yO, EO) {
-       const kO = `${OO}.${String(EO)}`;
-       if (bO[kO]) return bO[kO].bind(yO);
-       const LO = tO(OO)[EO];
-       return "function" !== typeof LO ? yO[EO] : (bO[kO] = LO, LO.bind(yO))
+     function xD() {
+       sD && (sD = !1, (0, kD.d)())
```

#### 6. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L88-L160` → after: `L19-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L19-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/323.js#L19-L27) · [Before (L88-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/323.js#L88-L160)

```diff
-     let UO = Date.now;
-     /[1-9][0-9]{12}/.test(Date.now().toString()) || (UO = () => (new Date).getTime());
-     const RO = {
-       ownerDocument: function(OO) {
-         return wO("Node", OO, "ownerDocument")
-       },
-       childNodes: function(OO) {
-         return wO("Node", OO, "childNodes")
-       },
-       parentNode: function(OO) {
-         return wO("Node", OO, "parentNode")
-       },
-       parentElement: function(OO) {
-         return wO("Node", OO, "parentElement")
-       },
-       textContent: function(OO) {
- ... (57 more removed lines; see GitHub link above)
+   },
+   41869: (DD, JD, FD) => {
+     FD.d(JD, {
+       b: () => UD,
+       e: () => xD,
+       i: () => dD
+     });
+     let kD = !1;
+     const sD = [];
```

#### 7. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L162-L163` → after: `L29-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L29-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/323.js#L29-L30) · [Before (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/323.js#L162-L163)

```diff
-     function KO(OO) {
-       return OO.nodeType === OO.ELEMENT_NODE
+     function UD() {
+       return kD
```

#### 8. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L167-L168` → after: `L34-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/323.js#L34-L37) · [Before (L167-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/323.js#L167-L168)

```diff
-       const yO = OO && "host" in OO && "mode" in OO && RO.host(OO) || null;
-       return Boolean(yO && "shadowRoot" in yO && RO.shadowRoot(yO) === OO)
+       if (kD === DD) return !1;
+       kD = DD;
+       for (const JD of sD) JD();
+       return !0
```

#### 9. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L172` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/323.js#L41) · [Before (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/323.js#L172)

```diff
-       return "[object ShadowRoot]" === Object.prototype.toString.call(OO)
+       sD.push(DD)
```

#### 10. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L176-L258` → after: `L68-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L68-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/323.js#L68-L96) · [Before (L176-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/323.js#L176-L258)

```diff
-       try {
-         const EO = OO.rules || OO.cssRules;
-         if (!EO) return null;
-         let kO = OO.href;
-         !kO && OO.ownerNode && (kO = OO.ownerNode.baseURI);
-         const LO = Array.from(EO, (OO => GO(OO, kO))).join("");
-         return (yO = LO).includes(" background-clip: text;") && !yO.includes(" -webkit-background-clip: text;") && (yO = yO.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), yO
-       } catch (EO) {
-         return null
-       }
-       var yO
-     }
- 
-     function GO(OO, yO) {
-       if (function(OO) {
-           return "styleSheet" in OO
- ... (67 more removed lines; see GitHub link above)
+       if (DD.queries.drawCensus() < kD.Ib.BYTES) return null;
+       const JD = DD.memoryData(DD.scratch(), kD.Ib.BYTES, 4, "the draw census");
+       return null === JD ? null : {
+         terrainOpaque: kD.Ib.terrainOpaque(JD, 0),
+         terrainTransparent: kD.Ib.terrainTransparent(JD, 0),
+         terrainPack: kD.Ib.terrainPack(JD, 0),
+         earthSky: kD.Ib.earthSky(JD, 0),
+         skyMeshes: kD.Ib.skyMeshes(JD, 0),
+         regular: kD.Ib.regular(JD, 0),
+         thin: kD.Ib.thin(JD, 0),
+         line: kD.Ib.line(JD, 0),
+         text: kD.Ib.text(JD, 0),
+         particles: kD.Ib.particles(JD, 0),
+         terrainParts: kD.Ib.terrainParts(JD, 0),
+         terrainCompiling: kD.Ib.terrainCompiling(JD, 0),
+         ringCopiesMax: kD.Ib.ringCopiesMax(JD, 0),
+ ... (13 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L267-L276` → after: `L101-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L101-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/323.js#L101-L112) · [Before (L267-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/323.js#L267-L276)

```diff
-       let {
-         element: yO,
-         maskInputOptions: EO,
-         tagName: kO,
-         type: LO,
-         value: zO,
-         maskInputFn: nO
-       } = OO, dO = zO || "";
-       const BO = LO && pO(LO);
-       return (EO[kO.toLowerCase()] || BO && EO[BO]) && (dO = nO ? nO(dO, yO) : "*".repeat(dO.length)), dO
+       const {
+         terrainOpaque: JD,
+         terrainTransparent: FD,
+         earthSky: kD,
+         skyMeshes: sD,
+         regular: UD,
+         thin: xD,
+         line: dD,
+         text: uD,
+         particles: pD
+       } = DD;
+       return JD + FD + kD + sD + UD + xD + dD + uD + pD
```

#### 12. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L279-L280` → after: `L115-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L115-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/323.js#L115-L148) · [Before (L279-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/323.js#L279-L280)

```diff
-     function pO(OO) {
-       return OO.toLowerCase()
+     function dD() {
+       const DD = (0, sD.h)();
+       return !0 === (null === DD || void 0 === DD ? void 0 : DD.isCoreRunning) ? function(DD) {
+         const JD = UD(DD);
+         if (null === JD) return [];
+         const {
+           terrainOpaque: FD,
+           terrainTransparent: kD,
+           terrainPack: sD,
+           earthSky: dD,
+           skyMeshes: uD,
+           regular: pD,
+           thin: zD,
+           line: jD,
+           text: tD,
+           particles: eD
+ ... (18 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L282` → after: `L150-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L150-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/323.js#L150-L165) · [Before (L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/323.js#L282)

```diff
-     const mO = "__rrweb_original__";
+   },
+   44161: (DD, JD, FD) => {
+     FD.d(JD, {
+       b: () => hD,
+       f: () => eD,
+       g: () => yD
+     });
+     var kD = FD(2727),
+       sD = FD(11944),
+       UD = FD(1573),
+       xD = FD(41551),
+       dD = FD(43852),
+       uD = FD(43855),
+       pD = FD(43873);
+     const zD = new UD.c;
+     let jD = !1;
```

#### 14. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L285-L286` → after: `L168-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L168-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/323.js#L168-L169) · [Before (L285-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/323.js#L285-L286)

```diff
-       const yO = OO.type;
-       return OO.hasAttribute("data-rr-is-password") ? "password" : yO ? pO(yO) : null
+       const JD = (0, xD.h)();
+       return null !== JD && +DD === JD.api.localId
```

#### 15. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L289-L297` → after: `L172-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L172-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/323.js#L172-L193) · [Before (L289-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/323.js#L289-L297)

```diff
-     function sO(OO, yO) {
-       let EO;
-       try {
-         EO = new URL(OO, yO ?? window.location.href)
-       } catch (LO) {
-         return null
-       }
-       const kO = EO.pathname.match(/\.([0-9a-z]+)(?:$)/i);
-       return (null == kO ? void 0 : kO[1]) ?? null
+     function eD() {
+       jD || (jD = !0, (0, pD.l)(dD.k, (DD => {
+         var JD, FD;
+         const kD = (0, uD.d)(dD.k, DD);
+         if (!(0, uD.b)(kD)) return;
+         const UD = kD;
+         (0, sD.e)(UD.kk, tD) && yD(UD.sk, {
+           icon: UD.xk,
+           level: UD.uk,
+           displayName: null !== (JD = UD.Uk) && void 0 !== JD ? JD : null,
+           durationMs: null !== (FD = UD.dk) && void 0 !== FD ? FD : null
+         })
+       })), (0, pD.l)(dD.R, (DD => {
+         const JD = (0, uD.d)(dD.R, DD);
+         if (!(0, uD.b)(JD)) return;
+         const FD = JD;
+ ... (6 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L305-L318` → after: `L197-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L197-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/323.js#L197-L198) · [Before (L305-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/323.js#L305-L318)

```diff
-       return (OO || "").replace(oO, ((OO, EO, kO, LO, zO, nO) => {
-         const dO = kO || zO || nO,
-           BO = EO || LO || "";
-         if (!dO) return OO;
-         if (iO.test(dO) || lO.test(dO)) return `url(${BO}${dO}${BO})`;
-         if (TO.test(dO)) return `url(${BO}${dO}${BO})`;
-         if ("/" === dO[0]) return `url(${BO}${function(OO){let yO="";return yO=OO.indexOf("//")>-1?OO.split("/").slice(0,3).join("/"):OO.split("/")[0],yO=yO.split("?")[0],yO}(yO)+dO}${BO})`;
-         const HO = dO.split("#")[0],
-           QO = dO.substring(HO.length),
-           hO = yO.split("#")[0].split("/"),
-           VO = HO.split("/");
-         hO.pop();
-         for (const yO of VO) "." !== yO && (".." === yO ? hO.pop() : hO.push(yO));
-         return `url(${BO}${hO.join("/")}${QO}${BO})`
+       kD.e.update(DD, JD), zD.forEach((JD => {
+         JD(DD)
```

#### 17. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L321-L326` → after: `L201-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L201-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/323.js#L201-L204) · [Before (L321-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/323.js#L321-L326)

```diff
-     const qO = "(?:/\\*[^*]*\\*/)|[\\s;]",
-       xO = new RegExp(`${qO}|\\b(0)px?`, "g"),
-       NO = new RegExp(qO, "g");
- 
-     function IO(OO) {
-       return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? OO.replace(NO, "") : OO.replace(xO, "$1")
+     const hD = {
+       localEffectUpdated: {
+         watch: DD => zD.add(DD)
+       }
```

#### 18. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L330-L375` → after: `L220-L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L220-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/323.js#L220-L228) · [Before (L330-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/323.js#L330-L375)

```diff
-       return function(OO, yO) {
-         let EO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         const kO = Array.from(yO.childNodes),
-           LO = [];
-         let zO = 0;
-         if (kO.length > 1 && OO && "string" === typeof OO) {
-           let yO = IO(OO, EO);
-           const nO = yO.length / OO.length;
-           for (let dO = 1; dO < kO.length; dO++)
-             if (kO[dO].textContent && "string" === typeof kO[dO].textContent) {
-               const BO = IO(kO[dO].textContent, EO),
-                 HO = 100;
-               let QO = 3;
-               for (; QO < BO.length && (BO[QO].match(/[a-zA-Z0-9]/) || -1 !== BO.indexOf(BO.substring(0, QO), 1)); QO++);
-               for (; QO < BO.length; QO++) {
-                 let hO = BO.substring(0, QO),
- ... (30 more removed lines; see GitHub link above)
+       var FD;
+       return null === (FD = pD.get(DD)) || void 0 === FD ? void 0 : FD[JD]
+     }(0, xD.l)(kD.tc.NewOtherEntitySettings, (DD => {
+       DD.payloadKind === sD.xc.Msgpack && uD.some((JD => function(DD, JD) {
+         const FD = JD[0];
+         for (let kD = DD.indexOf(FD); - 1 !== kD && kD + JD.length <= DD.length; kD = DD.indexOf(FD, kD + 1)) {
+           let FD = 1;
+           for (; FD < JD.length && DD[kD + FD] === JD[FD];) FD++;
+           if (FD === JD.length) return !0
```

#### 19. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L377-L393` → after: `L230-L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L230-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/323.js#L230-L315) · [Before (L377-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/323.js#L377-L393)

```diff
-         return LO.push(OO), LO
-       }(OO, yO).join("/* rr_split */")
-     }
-     let XO = 1;
-     const aO = new RegExp("[^a-z0-9-_:]");
- 
-     function CO() {
-       return XO++
-     }
-     let PO, rO;
-     const WO = /^[^ \t\n\r\u000c]+/,
-       AO = /^[, \t\n\r\u000c]+/;
-     const eO = new WeakMap;
- 
-     function SO(OO, yO) {
-       return yO && "" !== yO.trim() ? Oy(OO, yO) : yO
- ... (1 more removed lines; see GitHub link above)
+         return !1
+       }(DD.payload, JD))) && function(DD) {
+         if (null === DD || "object" !== typeof DD || null === DD.settings || "object" !== typeof DD.settings) return;
+         const JD = String(DD.eId),
+           FD = DD.settings;
+         let kD = pD.get(JD);
+         for (const sD in FD) {
+           if (!dD.has(sD)) continue;
+           const DD = FD[sD];
+           null === DD || void 0 === DD ? kD && delete kD[sD] : (kD ??= {}, kD[sD] = DD)
+         }
+         kD && pD.set(JD, kD)
+       }((0, UD.e)(DD.payload))
+     })), (0, xD.f)((() => {
+       pD.clear()
+     }))
+ ... (70 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L396` → after: `L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/323.js#L318) · [Before (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/323.js#L396)

```diff
-       return Boolean("svg" === OO.tagName || OO.ownerSVGElement)
+       return pD[DD]
```

#### 21. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L399-L404` → after: `L322-L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L322-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/323.js#L322-L323) · [Before (L399-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/323.js#L399-L404)

```diff
-     function Oy(OO, yO) {
-       let EO = eO.get(OO);
-       if (EO || (EO = OO.createElement("a"), eO.set(OO, EO)), yO) {
-         if (yO.startsWith("blob:") || yO.startsWith("data:")) return yO
-       } else yO = "";
-       return EO.setAttribute("href", yO), EO.href
+     function tD(DD) {
+       return jD.add(DD)
```

#### 22. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L407-L440` → after: `L326-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L326-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/323.js#L326-L366) · [Before (L407-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/323.js#L407-L440)

```diff
-     function yy(OO, yO, EO, kO) {
-       return kO ? "src" === EO || "href" === EO && ("use" !== yO || "#" !== kO[0]) || "xlink:href" === EO && "#" !== kO[0] || "background" === EO && ["table", "td", "th"].includes(yO) ? SO(OO, kO) : "srcset" === EO ? function(OO, yO) {
-         if ("" === yO.trim()) return yO;
-         let EO = 0;
- 
-         function kO(OO) {
-           let kO;
-           const LO = OO.exec(yO.substring(EO));
-           return LO ? (kO = LO[0], EO += kO.length, kO) : ""
-         }
-         const LO = [];
-         for (; kO(AO), !(EO >= yO.length);) {
-           let zO = kO(WO);
-           if ("," === zO.slice(-1)) zO = SO(OO, zO.substring(0, zO.length - 1)), LO.push(zO);
-           else {
-             let kO = "";
- ... (18 more removed lines; see GitHub link above)
+     function eD(DD) {
+       jD.callEach(DD, "a roster listener")
+     }(0, dD.l)(UD.bb, (DD => {
+       const JD = (0, xD.d)(UD.bb, DD);
+       if (void 0 === JD) return;
+       const FD = JD.kF.some((DD => {
+           let {
+             sF: JD,
+             UF: FD
+           } = DD;
+           return null !== FD && uD.has(JD) && uD.getName(JD) !== FD
+         })),
+         {
+           added: sD,
+           removed: dD,
+           settingChanges: pD
+ ... (25 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L442-L456` → after: `L368-L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L368-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/323.js#L368-L375) · [Before (L442-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/323.js#L442-L456)

```diff
-         }
-         return LO.join(", ")
-       }(OO, kO) : "style" === EO ? uO(kO, Oy(OO)) : "object" === yO && "data" === EO ? SO(OO, kO) : kO : kO
-     }
- 
-     function Ey(OO, yO, EO) {
-       return ["video", "audio"].includes(OO) && "autoplay" === pO(yO)
-     }
- 
-     function ky(OO, yO, EO) {
-       if (!OO) return !1;
-       if (OO.nodeType !== OO.ELEMENT_NODE) return !!EO && ky(RO.parentNode(OO), yO, EO);
-       for (let kO = OO.classList.length; kO--;) {
-         const EO = OO.classList[kO];
-         if (yO.test(EO)) return !0
+           of JD) pD[DD] = {
+           ...pD[DD],
+           [FD]: kD
+         };
+         eD({
+           kind: "cosmetics",
+           updates: JD
+         })
```

#### 24. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L458-L459` → after: `L377-L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L377-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/323.js#L377-L406) · [Before (L458-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/323.js#L458-L459)

```diff
-       return !!EO && ky(RO.parentNode(OO), yO, EO)
-     }
+     })), (0, dD.f)((() => {
+       uD.clear(), pD = {}, kD.b.clear(), eD({
+         kind: "reset",
+         resume: !1
+       })
+     })), (0, dD.i)((() => {
+       uD.clear(), eD({
+         kind: "reset",
+         resume: !0
+       })
+     }))
+   },
+   44184: (DD, JD, FD) => {
+     FD.d(JD, {
+       b: () => ZD,
+       f: () => rD,
+ ... (14 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L461-L467` → after: `L408-L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L408-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/323.js#L408-L425) · [Before (L461-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/323.js#L461-L467)

```diff
-     function Ly(OO, yO, EO, kO) {
-       let LO;
-       if (KO(OO)) {
-         if (LO = OO, !RO.childNodes(LO).length) return !1
-       } else {
-         if (null === RO.parentElement(OO)) return !1;
-         LO = RO.parentElement(OO)
+     function yD(DD) {
+       let {
+         deadEId: JD,
+         killerEId: FD,
+         killerLifeformType: kD,
+         withItem: sD,
+         killstreak: UD
+       } = DD;
+       return {
+         killer: SD({
+           eId: FD,
+           lifeformType: kD
+         }),
+         victim: SD({
+           eId: JD
+         }),
+ ... (2 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L483-L694` → after: `L429-L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L429-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/323.js#L429-L439) · [Before (L483-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/323.js#L483-L694)

```diff
-     function zy(OO, yO) {
-       const {
-         doc: EO,
-         mirror: kO,
-         blockClass: LO,
-         blockSelector: zO,
-         needsMask: nO,
-         inlineStylesheet: dO,
-         maskInputOptions: HO = {},
-         maskTextFn: QO,
-         maskInputFn: hO,
-         dataURLOptions: VO = {},
-         inlineImages: tO,
-         recordCanvas: gO,
-         keepIframeSrcFn: wO,
-         newlyAddedElement: bO = !1,
- ... (196 more removed lines; see GitHub link above)
+     function hD(DD) {
+       let {
+         killer: JD,
+         victim: FD,
+         withItem: kD
+       } = DD;
+       return {
+         killer: SD(JD),
+         victim: SD(FD),
+         withItem: kD,
+         killstreak: 0
```

#### 27. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L699` → after: `L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/323.js#L444) · [Before (L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/323.js#L699)

```diff
-       return void 0 === OO || null === OO ? "" : OO.toLowerCase()
+       ID && CD((() => "killed" === DD.kind ? yD(DD.body) : hD(DD.body)))
```

#### 28. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L702-L715` → after: `L449-L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L449-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/323.js#L449-L451) · [Before (L702-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/323.js#L702-L715)

```diff
-     function dy(OO) {
-       return !0 === OO || "all" === OO ? {
-         script: !0,
-         comment: !0,
-         headFavicon: !0,
-         headWhitespace: !0,
-         headMetaSocial: !0,
-         headMetaRobots: !0,
-         headMetaHttpEquiv: !0,
-         headMetaVerification: !0,
-         headMetaAuthorship: "all" === OO,
-         headMetaDescKeywords: "all" === OO,
-         headTitleMutations: "all" === OO
-       } : OO || {}
+     function LD(DD, JD) {
+       var FD;
+       return jD.h.has(DD) ? null === (FD = jD.h.getSettings(DD)) || void 0 === FD ? void 0 : FD[JD] : (0, zD.c)(DD, JD)
```

#### 29. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L718-L743` → after: `L454-L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L454-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/323.js#L454-L455) · [Before (L718-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/323.js#L718-L743)

```diff
-     function By(OO, yO) {
-       const {
-         doc: EO,
-         mirror: kO,
-         blockClass: LO,
-         blockSelector: zO,
-         maskTextClass: nO,
-         maskTextSelector: dO,
-         skipChild: HO = !1,
-         inlineStylesheet: QO = !0,
-         maskInputOptions: hO = {},
-         maskTextFn: VO,
-         maskInputFn: tO,
-         slimDOMOptions: gO,
-         dataURLOptions: wO = {},
-         inlineImages: bO = !1,
- ... (10 more removed lines; see GitHub link above)
+     function SD(DD) {
+       var JD, FD, xD, dD, zD;
```

#### 30. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L745-L747` → after: `L457-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L457-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/323.js#L457-L460) · [Before (L745-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/323.js#L745-L747)

```diff
-         needsMask: jO
-       } = yO, {
-         preserveWhiteSpace: oO = !0
+         eId: tD,
+         name: eD,
+         colour: yD,
+         lifeformType: hD
```

#### 31. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L749-L796` → after: `L462-L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L462-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/323.js#L462-L482) · [Before (L749-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/323.js#L749-L796)

```diff
-       if (!jO) {
-         jO = Ly(OO, nO, dO, void 0 === jO)
-       }
-       const iO = zy(OO, {
-         doc: EO,
-         mirror: kO,
-         blockClass: LO,
-         blockSelector: zO,
-         needsMask: jO,
-         inlineStylesheet: QO,
-         maskInputOptions: hO,
-         maskTextFn: VO,
-         maskInputFn: tO,
-         dataURLOptions: wO,
-         inlineImages: bO,
-         recordCanvas: DO,
- ... (32 more removed lines; see GitHub link above)
+       if (void 0 === tD || null === tD || "" === tD) {
+         const DD = eD || null;
+         return {
+           id: null,
+           shownName: DD,
+           lifeformType: null === DD && null !== hD && void 0 !== hD ? hD : null,
+           colour: yD || null,
+           local: !1,
+           realName: null
+         }
+       }
+       const rD = String(tD),
+         SD = null === (JD = (0, pD.h)()) || void 0 === JD ? void 0 : JD.api,
+         fD = void 0 !== SD && String(SD.localId) === rD,
+         nD = null !== (FD = jD.h.getName(rD)) && void 0 !== FD ? FD : null,
+         qD = null !== (xD = LD(rD, "hideNameSeed")) && void 0 !== xD ? xD : null;
+ ... (5 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L798-L839` → after: `L484-L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L484-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/323.js#L484-L490) · [Before (L798-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/323.js#L798-L839)

```diff
-       if ((TO.type === BO.Document || TO.type === BO.Element) && uO) {
-         gO.headWhitespace && TO.type === BO.Element && "head" === TO.tagName && (oO = !1);
-         const yO = {
-           doc: EO,
-           mirror: kO,
-           blockClass: LO,
-           blockSelector: zO,
-           needsMask: jO,
-           maskTextClass: nO,
-           maskTextSelector: dO,
-           skipChild: HO,
-           inlineStylesheet: QO,
-           maskInputOptions: hO,
-           maskTextFn: VO,
-           maskInputFn: tO,
-           slimDOMOptions: gO,
- ... (26 more removed lines; see GitHub link above)
+       return {
+         id: rD,
+         shownName: ID,
+         lifeformType: null === ID && null !== (dD = null !== (zD = cD) && void 0 !== zD ? zD : hD) && void 0 !== dD ? dD : null,
+         colour: yD || LD(rD, "killfeedColour") || (fD ? GD : BD),
+         local: fD,
+         realName: nD
```

#### 33. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L966-L984` → after: `L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/323.js#L500) · [Before (L966-L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/323.js#L966-L984)

```diff
-       if (OO.__esModule) return OO;
-       var yO = OO.default;
-       if ("function" == typeof yO) {
-         var EO = function OO() {
-           return this instanceof OO ? Reflect.construct(yO, arguments, this.constructor) : yO.apply(this, arguments)
-         };
-         EO.prototype = yO.prototype
-       } else EO = {};
-       return Object.defineProperty(EO, "__esModule", {
-         value: !0
-       }), Object.keys(OO).forEach((function(yO) {
-         var kO = Object.getOwnPropertyDescriptor(OO, yO);
-         Object.defineProperty(EO, yO, kO.get ? kO : {
-           enumerable: !0,
-           get: function() {
-             return OO[yO]
- ... (3 more removed lines; see GitHub link above)
+       null === qD ? (nD.length === fD && nD.shift(), nD.push(DD)) : qD(DD())
```

#### 34. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L991-L1024` → after: `L504-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L504-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/323.js#L504-L512) · [Before (L991-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/323.js#L991-L1024)

```diff
-       if (gy) return wy.exports;
-       gy = 1;
-       var OO = String,
-         yO = function() {
-           return {
-             isColorSupported: !1,
-             reset: OO,
-             bold: OO,
-             dim: OO,
-             italic: OO,
-             underline: OO,
-             inverse: OO,
-             hidden: OO,
-             strikethrough: OO,
-             black: OO,
-             red: OO,
- ... (18 more removed lines; see GitHub link above)
+       cD || (cD = !0, (0, eD.l)(xD.tc.PlayerKilled, (DD => {
+         const JD = (0, tD.e)(DD);
+         (0, tD.b)(JD) && CD((() => yD(JD)))
+       })), (0, eD.l)(xD.tc.CustomKillfeed, (DD => {
+         const JD = (0, tD.e)(DD);
+         (0, tD.b)(JD) && (0, tD.b)(JD.killer) && (0, tD.b)(JD.victim) && CD((() => hD(JD)))
+       })), (0, eD.f)((() => {
+         nD = []
+       })))
```

#### 35. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L1026-L1067` → after: `L514-L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L514-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/323.js#L514-L533) · [Before (L1026-L1067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/323.js#L1026-L1067)

```diff
-     const Dy = ty(Object.freeze(Object.defineProperty({
-       __proto__: null,
-       default: {}
-     }, Symbol.toStringTag, {
-       value: "Module"
-     })));
-     var Uy, Ry;
- 
-     function Ky() {
-       if (Ry) return Uy;
-       Ry = 1;
-       let OO = by(),
-         yO = Dy;
-       class EO extends Error {
-         constructor(OO, yO, kO, LO, zO, nO) {
-           super(OO), this.name = "CssSyntaxError", this.reason = OO, zO && (this.file = zO), LO && (this.source = LO), nO && (this.plugin = nO), "undefined" !== typeof yO && "undefined" !== typeof kO && ("number" === typeof yO ? (this.line = yO, this.column = kO) : (this.line = y … [truncated]
- ... (26 more removed lines; see GitHub link above)
+     const VD = Object.freeze([0, 0, 0]),
+       bD = [0, 0, 0],
+       TD = [0, 0, 0],
+       iD = {
+         kill: {
+           watch(DD) {
+             if (ID = !0, 0 === nD.length) return qD = DD, () => {
+               ID = !1, qD = null
+             };
+             const JD = setTimeout((() => {
+               const JD = nD;
+               nD = [], qD = DD;
+               for (const kD of JD) try {
+                 DD(kD())
+               } catch (FD) {
+                 console.error("[bloxd-wasm-client] a kept kill couldn't be handed on", FD)
+ ... (4 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L1069-L1070` → after: `L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/323.js#L535) · [Before (L1069-L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/323.js#L1069-L1070)

```diff
-             return " " + zO(kO) + OO
-           })).join("\n")
+           }
```

#### 37. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L1072-L1074` → after: `L537-L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L537-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/323.js#L537-L550) · [Before (L1072-L1074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/323.js#L1072-L1074)

```diff
-         toString() {
-           let OO = this.showSourceCode();
-           return OO && (OO = "\n\n" + OO + "\n"), this.name + ": " + this.message + OO
+       },
+       mD = {
+         localPos() {
+           const DD = (0, pD.h)();
+           if (null === DD) return VD;
+           const JD = DD.api.apiView;
+           for (let FD = 0; FD < 3; FD++) bD[FD] = dD.y.localPos(JD, 0, FD);
+           return bD
+         },
+         targetedBlockPos() {
+           const DD = (0, pD.h)();
+           if (null === DD || dD.y.targetBlockId(DD.api.apiView, 0) === dD.sd) return null;
+           for (let JD = 0; JD < 3; JD++) TD[JD] = dD.y.targetBlock(DD.api.apiView, 0, JD);
+           return TD
```

#### 38. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L1077-L1079` → after: `L553-L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L553-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/323.js#L553-L566) · [Before (L1077-L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/323.js#L1077-L1079)

```diff
-       return Uy = EO, EO.default = EO, Uy
-     }
-     var cy, Fy, fy, Gy, Zy, vy, Jy, py, my, jy, sy, oy, iy, ly, Ty, uy, qy, xy, Ny, Iy, Yy, Xy, ay, Cy, Py, ry, Wy, Ay, ey, Sy, My, OE, yE, EE, kE, LE, zE, nE, dE, BE, HE, QE, hE, VE, tE, gE, wE, bE, DE, UE, RE, KE, cE, FE = {};
+   },
+   44180: (DD, JD, FD) => {
+     FD.d(JD, {
+       e: () => dD,
+       i: () => sD,
+       k: () => xD
+     });
+     var kD = FD(43995);
+     const sD = {
+       reason: "none",
+       blurToHideMs: NaN,
+       lockLossToHideMs: NaN
+     };
+     let UD = 0;
```

#### 39. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L1082-L10156` → after: `L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/323.js#L569) · [Before (L1082-L10156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/323.js#L1082-L10156)

```diff
-       return cy || (cy = 1, FE.isClean = Symbol("isClean"), FE.my = Symbol("my")), FE
-     }
- 
-     function GE() {
-       if (fy) return Fy;
-       fy = 1;
-       const OO = {
-         after: "\n",
-         beforeClose: "\n",
-         beforeComment: "\n",
-         beforeDecl: "\n",
-         beforeOpen: " ",
-         beforeRule: "\n",
-         colon: ": ",
-         commentLeft: " ",
-         commentRight: " ",
- ... (9059 more removed lines; see GitHub link above)
+       UD++
```

#### 40. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L10159-L10619` → after: `L572-L574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L572-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/323.js#L572-L574) · [Before (L10159-L10619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/323.js#L10159-L10619)

```diff
-       constructor(OO, yO) {
-         var EO = this;
-         if (zO(this, "wrapper"), zO(this, "iframe"), zO(this, "UNSAFE_replayCanvas", !1), zO(this, "service"), zO(this, "speedService"), zO(this, "config"), zO(this, "usingVirtualDom", !1), zO(this, "virtualDom", new fz), zO(this, "mouse"), zO(this, "mouseTail", null), zO(this, " … [truncated]
-             this.iframe.style.display = "inherit";
-             for (const yO of [this.mouseTail, this.iframe]) yO && (yO.setAttribute("width", String(OO.width)), yO.setAttribute("height", String(OO.height)))
-           })), zO(this, "applyEventsSynchronously", (OO => {
-             for (const yO of OO) {
-               switch (yO.type) {
-                 case pn.DomContentLoaded:
-                 case pn.Load:
-                   continue;
-                 case pn.FullSnapshot:
-                 case pn.Meta:
-                 case pn.Plugin:
-                 case pn.IncrementalSnapshot:
-               }
- ... (445 more removed lines; see GitHub link above)
+       constructor() {
+         let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => UD;
+         this.menus = DD, this.lastShowMs = -1, this.blurAtMs = -1, this.focusAtMs = -1, this.lockLostAtMs = -1, this.menusSeen = void 0, this.unlisten = null, this.menusSeen = DD()
```

#### 41. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L10621-L10643` → after: `L576-L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L576-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/323.js#L576-L577) · [Before (L10621-L10643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/323.js#L10621-L10643)

```diff
-       waitForStylesheetLoad() {
-         var OO;
-         const yO = null == (OO = this.iframe.contentDocument) ? void 0 : OO.head;
-         if (yO) {
-           const OO = new Set;
-           let EO, kO = this.service.state;
-           const LO = () => {
-             kO = this.service.state
-           };
-           this.emitter.on(qn.Start, LO), this.emitter.on(qn.Pause, LO);
-           const zO = () => {
-             this.emitter.off(qn.Start, LO), this.emitter.off(qn.Pause, LO)
-           };
-           yO.querySelectorAll('link[rel="stylesheet"]').forEach((yO => {
-             yO.sheet || (OO.add(yO), yO.addEventListener("load", (() => {
-               OO.delete(yO), 0 === OO.size && -1 !== EO && (kO.matches("playing") && this.play(this.getCurrentTime()), this.emitter.emit(qn.LoadStylesheetEnd), EO && clearTimeout(EO), zO())
- ... (7 more removed lines; see GitHub link above)
+       blurred(DD) {
+         this.blurAtMs = DD
```

#### 42. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L10645-L10653` → after: `L579-L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L579-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/323.js#L579-L580) · [Before (L10645-L10653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/323.js#L10645-L10653)

```diff
-       async preloadAllImages() {
-         const OO = [];
-         for (const yO of this.service.state.context.events)
-           if (yO.type === pn.IncrementalSnapshot && yO.data.source === mn.CanvasMutation) {
-             OO.push(this.deserializeAndPreloadCanvasEvents(yO.data, yO));
-             ("commands" in yO.data ? yO.data.commands : [yO.data]).forEach((OO => {
-               this.preloadImages(OO, yO)
-             }))
-           } return Promise.all(OO)
+       focused(DD) {
+         this.focusAtMs = DD
```

#### 43. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L10655-L10661` → after: `L582-L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L582-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/323.js#L582-L583) · [Before (L10655-L10661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/323.js#L10655-L10661)

```diff
-       preloadImages(OO, yO) {
-         if ("drawImage" === OO.property && "string" === typeof OO.args[0] && !this.imageMap.has(yO)) {
-           const OO = document.createElement("canvas"),
-             yO = OO.getContext("2d"),
-             EO = null == yO ? void 0 : yO.createImageData(OO.width, OO.height);
-           null == yO || yO.putImageData(EO, 0, 0)
-         }
+       lockChanged(DD, JD, FD) {
+         this.lockLostAtMs = !DD && JD ? FD : -1, DD && (this.menusSeen = this.menus())
```

#### 44. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L10663-L10687` → after: `L585-L586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L585-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/323.js#L585-L586) · [Before (L10663-L10687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/323.js#L10663-L10687)

```diff
-       async deserializeAndPreloadCanvasEvents(OO, yO) {
-         if (!this.canvasEventMap.has(yO)) {
-           const EO = {
-             isUnchanged: !0
-           };
-           if ("commands" in OO) {
-             const kO = await Promise.all(OO.commands.map((async OO => {
-               const yO = await Promise.all(OO.args.map(EB(this.imageMap, null, EO)));
-               return {
-                 ...OO,
-                 args: yO
-               }
-             })));
-             !1 === EO.isUnchanged && this.canvasEventMap.set(yO, {
-               ...OO,
-               commands: kO
- ... (9 more removed lines; see GitHub link above)
+       shown(DD) {
+         this.lastShowMs = DD, this.menusSeen = this.menus()
```

#### 45. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L10689-L10849` → after: `L588-L596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L588-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/323.js#L588-L596) · [Before (L10689-L10849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/323.js#L10689-L10849)

```diff
-       applyIncremental(OO, yO) {
-         var EO, kO, LO;
-         const {
-           data: zO
-         } = OO;
-         switch (zO.source) {
-           case mn.Mutation:
-             try {
-               this.applyMutation(zO, yO)
-             } catch (nO) {
-               this.warn(`Exception in mutation ${nO.message||nO}`, zO)
-             }
-             break;
-           case mn.Drag:
-           case mn.TouchMove:
-           case mn.MouseMove:
- ... (145 more removed lines; see GitHub link above)
+       causeAt(DD) {
+         const JD = JD => JD >= 0 && JD >= this.lastShowMs && DD - JD <= 3e3 ? DD - JD : NaN,
+           FD = this.focusAtMs > this.blurAtMs && this.focusAtMs <= DD ? NaN : JD(this.blurAtMs),
+           kD = JD(this.lockLostAtMs);
+         let sD = "none";
+         return Number.isNaN(kD) || this.menus() === this.menusSeen ? !Number.isNaN(kD) && (Number.isNaN(FD) || this.lockLostAtMs <= this.blurAtMs) ? sD = "lock_loss_first" : Number.isNaN(FD) || (sD = "blur") : sD = "lock_loss_menu", {
+           reason: sD,
+           blurToHideMs: FD,
+           lockLossToHideMs: kD
```

#### 46. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L10852-L10876` → after: `L599-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L599-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/323.js#L599-L601) · [Before (L10852-L10876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/323.js#L10852-L10876)

```diff
-       applyMutation(OO, yO) {
-         if (this.config.useVirtualDom && !this.usingVirtualDom && yO && (this.usingVirtualDom = !0, Tz(this.iframe.contentDocument, this.mirror, this.virtualDom), Object.keys(this.legacy_missingNodeRetryMap).length))
-           for (const BO in this.legacy_missingNodeRetryMap) try {
-             const OO = this.legacy_missingNodeRetryMap[BO],
-               yO = lz(OO.node, this.virtualDom, this.mirror);
-             yO && (OO.node = yO)
-           } catch (dO) {
-             this.warn(dO)
-           }
-         const EO = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror;
-         OO.removes = OO.removes.filter((yO => !!EO.mN(yO.id) || (this.warnNodeNotFound(OO, yO.id), !1))), OO.removes.forEach((yO => {
-           var kO;
-           const LO = EO.mN(yO.id);
-           if (!LO) return;
-           let zO = EO.mN(yO.parentId);
-           if (!zO) return this.warnNodeNotFound(OO, yO.parentId);
- ... (9 more removed lines; see GitHub link above)
+       listen() {
+         const DD = DD => {
+             this.blurred(DD.timeStamp)
```

#### 47. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L10880-L10932` → after: `L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/323.js#L604) · [Before (L10880-L10932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/323.js#L10880-L10932)

```diff
-             var yO, zO;
-             if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
-             let nO = EO.mN(OO.parentId);
-             if (!nO) return OO.node.type === xn.Document ? this.newDocumentQueue.push(OO) : LO.push(OO);
-             OO.node.isShadow && (Rn(nO) || nO.attachShadow({
-               mode: "open"
-             }), nO = nO.shadowRoot);
-             let dO = null,
-               BO = null;
-             if (OO.previousId && (dO = EO.mN(OO.previousId)), OO.nextId && (BO = EO.mN(OO.nextId)), (OO => {
-                 let yO = null;
-                 return OO.nextId && (yO = EO.mN(OO.nextId)), null !== OO.nextId && void 0 !== OO.nextId && -1 !== OO.nextId && !yO
-               })(OO)) return LO.push(OO);
-             if (OO.node.rootId && !EO.mN(OO.node.rootId)) return;
-             const HO = OO.node.rootId ? EO.mN(OO.node.rootId) : this.usingVirtualDom ? this.virtualDom : this.iframe.contentDocument;
-             if (bn(nO, EO)) return void this.attachDocumentToIframe(OO, nO);
- ... (37 more removed lines; see GitHub link above)
+             this.focused(DD.timeStamp)
```

#### 48. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L10934-L11147` → after: `L606-L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L606-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/323.js#L606-L608) · [Before (L10934-L11147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/323.js#L10934-L11147)

```diff
-         OO.adds.forEach((OO => {
-           zO(OO)
-         }));
-         const nO = Date.now();
-         for (; LO.length;) {
-           const OO = gn(LO);
-           if (LO.length = 0, Date.now() - nO > 500) {
-             this.warn("Timeout in the loop, please check the resolve tree data:", OO);
-             break
-           }
-           for (const yO of OO) {
-             EO.mN(yO.value.parentId) ? wn(yO, (OO => {
-               zO(OO)
-             })) : this.debug("Drop resolve tree since there is no parent for the root node.", yO)
-           }
-         }
- ... (198 more removed lines; see GitHub link above)
+         window.addEventListener("blur", DD), window.addEventListener("focus", JD);
+         const FD = (0, kD.D)(((DD, JD) => {
+           this.lockChanged(DD, (0, kD.l)(), JD)
```

#### 49. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L11149-L11173` → after: `L610-L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L610-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/323.js#L610-L611) · [Before (L11149-L11173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/323.js#L11149-L11173)

```diff
-         let kO = 0;
-         const LO = (OO, yO) => {
-           const EO = yO.map((OO => this.styleMirror.getStyle(OO))).filter((OO => null !== OO));
-           Rn(OO) ? OO.shadowRoot.adoptedStyleSheets = EO : "#document" === OO.nodeName && (OO.adoptedStyleSheets = EO), EO.length !== yO.length && kO < 10 && (setTimeout((() => LO(OO, yO)), 0 + 100 * kO), kO++)
-         };
-         LO(EO, OO.styleIds)
-       }
-       legacy_resolveMissingNode(OO, yO, EO, kO) {
-         const {
-           previousId: LO,
-           nextId: zO
-         } = kO, nO = LO && OO[LO], dO = zO && OO[zO];
-         if (nO) {
-           const {
-             node: kO,
-             mutation: LO
- ... (9 more removed lines; see GitHub link above)
+         this.unlisten = () => {
+           window.removeEventListener("blur", DD), window.removeEventListener("focus", JD), FD()
```

#### 50. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L11176-L11203` → after: `L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/323.js#L614) · [Before (L11176-L11203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/323.js#L11176-L11203)

```diff
-       moveAndHover(OO, yO, EO, kO, LO) {
-         const zO = this.mirror.mN(EO);
-         if (!zO) return this.debugNodeNotFound(LO, EO);
-         const nO = Un(zO, this.iframe),
-           dO = OO * nO.absoluteScale + nO.x,
-           BO = yO * nO.absoluteScale + nO.y;
-         this.mouse.style.left = `${dO}px`, this.mouse.style.top = `${BO}px`, kO || this.drawMouseTail({
-           x: dO,
-           y: BO
-         }), this.hoverElements(zO)
-       }
-       drawMouseTail(OO) {
-         if (!this.mouseTail) return;
-         const {
-           lineCap: yO,
-           lineWidth: EO,
- ... (12 more removed lines; see GitHub link above)
+       stop() {
```

#### 51. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L11205-L11240` → after: `L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/323.js#L616) · [Before (L11205-L11240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/323.js#L11205-L11240)

```diff
-         null == (yO = this.lastHoveredRootNode || this.iframe.contentDocument) || yO.querySelectorAll(".\\:hover").forEach((OO => {
-           OO.classList.remove(":hover")
-         })), this.lastHoveredRootNode = OO.getRootNode();
-         let EO = OO;
-         for (; EO;) EO.classList && EO.classList.add(":hover"), EO = EO.parentElement
-       }
-       isUserInteraction(OO) {
-         return OO.type === pn.IncrementalSnapshot && (OO.data.source > mn.Mutation && OO.data.source <= mn.Input)
-       }
-       backToNormal() {
-         this.nextUserInteractionEvent = null, this.speedService.state.matches("normal") || (this.speedService.send({
-           type: "BACK_TO_NORMAL"
-         }), this.emitter.emit(qn.SkipEnd, {
-           speed: this.speedService.state.context.normalSpeed
-         }))
-       }
- ... (20 more removed lines; see GitHub link above)
+         null === (DD = this.unlisten) || void 0 === DD || DD.call(this), this.unlisten = null
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/324.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/324.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2)

#### 1. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L5-L27` → after: `L4-L819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L4-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/324.js#L4-L819) · [Before (L5-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/324.js#L5-L27)

```diff
-   42743: (OO, yO, EO) => {
-     EO.r(yO), EO.d(yO, {
-       FirebaseError: () => kO.d,
-       SDK_VERSION: () => kO.e,
-       _DEFAULT_ENTRY_NAME: () => kO.g,
-       zC: () => kO.j,
-       _addOrOverwriteComponent: () => kO.n,
-       _apps: () => kO.o,
-       _clearComponents: () => kO.s,
-       _components: () => kO.t,
-       _getProvider: () => kO.x,
-       _registerComponent: () => kO.B,
-       _removeServiceInstance: () => kO.F,
-       deleteApp: () => kO.I,
-       getApp: () => kO.N,
-       getApps: () => kO.L,
- ... (7 more removed lines; see GitHub link above)
+   41951: (DD, JD, FD) => {
+     FD.d(JD, {
+       c: () => zD,
+       g: () => uD
+     });
+     var kD = FD(1902),
+       sD = FD(2742),
+       UD = FD(2711);
+     const xD = 1e4;
+     let dD = 0;
+ 
+     function uD(DD) {
+       const JD = ++dD;
+       return new Promise((FD => {
+         const dD = JD => {
+             uD(), clearTimeout(pD), !1 === (null === JD || void 0 === JD ? void 0 : JD.ok) && (0, kD.reportAnalyticsClick)({
+ ... (800 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/325.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/325.js` (43 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5)

#### 1. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L5-L30` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/325.js#L4-L6) · [Before (L5-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/325.js#L5-L30)

```diff
-   42759: (OO, yO, EO) => {
-     EO.d(yO, {
-       A: () => vO,
-       D: () => jO,
-       E: () => hO,
-       F: () => QO,
-       H: () => VO,
-       J: () => NO,
-       M: () => gO,
-       Q: () => bO,
-       R: () => ZO,
-       S: () => UO,
-       W: () => RO,
-       _: () => wO,
-       ab: () => DO,
-       d: () => tO,
- ... (10 more removed lines; see GitHub link above)
+   43093: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       default: () => pJ
```

#### 2. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L32-L218` → after: `L8-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L8-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/325.js#L8-L21) · [Before (L32-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/325.js#L32-L218)

```diff
-     const kO = function(OO) {
-         const yO = [];
-         let EO = 0;
-         for (let kO = 0; kO < OO.length; kO++) {
-           let LO = OO.charCodeAt(kO);
-           LO < 128 ? yO[EO++] = LO : LO < 2048 ? (yO[EO++] = LO >> 6 | 192, yO[EO++] = 63 & LO | 128) : 55296 === (64512 & LO) && kO + 1 < OO.length && 56320 === (64512 & OO.charCodeAt(kO + 1)) ? (LO = 65536 + ((1023 & LO) << 10) + (1023 & OO.charCodeAt(++kO)), yO[EO++] = LO >> 1 … [truncated]
-         }
-         return yO
-       },
-       LO = {
-         byteToCharMap_: null,
-         charToByteMap_: null,
-         byteToCharMapWebSafe_: null,
-         charToByteMapWebSafe_: null,
-         ENCODED_VALS_BASE: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
-         get ENCODED_VALS() {
- ... (171 more removed lines; see GitHub link above)
+     FD(9234);
+     var kD = FD(66),
+       sD = FD(43101),
+       UD = FD(43382),
+       xD = FD(43510),
+       dD = FD(43555),
+       uD = FD(43565),
+       pD = FD(43680),
+       zD = FD(43682),
+       jD = FD(43276),
+       tD = FD(43340),
+       eD = FD(43691),
+       yD = FD(43704),
+       hD = FD(43721);
```

#### 3. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L220-L224` → after: `L23-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L23-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/325.js#L23-L71) · [Before (L220-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/325.js#L220-L224)

```diff
-     function RO() {
-       try {
-         return "object" === typeof indexedDB
-       } catch (OO) {
-         return !1
+     function rD(DD) {
+       let JD = [0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7, 8, 9, 10, 8, 10, 11, 12, 13, 14, 12, 14, 15, 16, 17, 18, 16, 18, 19, 20, 21, 22, 20, 22, 23];
+       const FD = [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0],
+         kD = [],
+         sD = DD.width || DD.size || 1,
+         UD = DD.height || DD.size || 1,
+         xD = DD.depth || DD.size || 1,
+         dD = DD.wrap || !1;
+       let uD = void 0 === DD.topBaseAt ? 1 : DD.topBaseAt,
+         pD = void 0 === DD.bottomBaseAt ? 0 : DD.bottomBaseAt;
+       uD = (uD + 4) % 4, pD = (pD + 4) % 4;
+       let zD = [2, 0, 3, 1][uD],
+         eD = [2, 0, 1, 3][pD],
+         rD = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1];
+       if (dD) {
+         JD = [2, 3, 0, 2, 0, 1, 4, 5, 6, 4, 6, 7, 9, 10, 11, 9, 11, 8, 12, 14, 15, 12, 13, 14], rD = [-1, 1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, -1, 1, -1, 1, -1, -1, 1, 1, -1, -1, 1, -1, -1, -1];
+ ... (33 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L228-L240` → after: `L76-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L76-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/325.js#L76-L118) · [Before (L228-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/325.js#L228-L240)

```diff
-     function KO() {
-       return new Promise(((OO, yO) => {
-         try {
-           let EO = !0;
-           const kO = "validate-browser-context-for-indexeddb-analytics-module",
-             LO = self.indexedDB.open(kO);
-           LO.onsuccess = () => {
-             LO.result.close(), EO || self.indexedDB.deleteDatabase(kO), OO(!0)
-           }, LO.onupgradeneeded = () => {
-             EO = !1
-           }, LO.onerror = () => {
-             var OO;
-             yO((null === (OO = LO.error) || void 0 === OO ? void 0 : OO.message) || "")
+     function GD(DD) {
+       let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+         FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       const kD = new eD.b(DD, FD);
+       JD.sideOrientation = eD.b._GetDefaultSideOrientation(JD.sideOrientation), kD._originalBuilderSideOrientation = JD.sideOrientation;
+       return rD(JD).applyToMesh(kD, JD.updatable), kD
+     }
+     let BD = !1;
+     BD || (BD = !0, yD.c.CreateBox = rD, eD.b.CreateBox = function(DD, JD) {
+       return GD(DD, {
+         size: JD,
+         sideOrientation: arguments.length > 4 ? arguments[4] : void 0,
+         updatable: arguments.length > 3 ? arguments[3] : void 0
+       }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
+     });
+     var LD = FD(43737),
+ ... (27 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L242-L243` → after: `L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/325.js#L120) · [Before (L242-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/325.js#L242-L243)

```diff
-         } catch (EO) {
-           yO(EO)
+           kD > 0 && (JD.push(xD - 1), JD.push(xD)), xD++
```

#### 6. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L277-L279` → after: `L128-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L128-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/325.js#L128-L145) · [Before (L277-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/325.js#L277-L279)

```diff
-       for (const yO in OO)
-         if (Object.prototype.hasOwnProperty.call(OO, yO)) return !1;
-       return !0
+       const JD = DD.dashSize || 3,
+         FD = DD.gapSize || 1,
+         kD = DD.dashNb || 200,
+         sD = DD.points,
+         UD = [],
+         xD = [],
+         dD = jD.l.Zero();
+       let uD, pD, zD, tD = 0,
+         eD = 0;
+       for (zD = 0; zD < sD.length - 1; zD++) sD[zD + 1].subtractToRef(sD[zD], dD), tD += dD.length();
+       const hD = tD / kD,
+         rD = JD * hD / (JD + FD);
+       for (zD = 0; zD < sD.length - 1; zD++) {
+         sD[zD + 1].subtractToRef(sD[zD], dD), uD = Math.floor(dD.length() / hD), dD.normalize();
+         for (let DD = 0; DD < uD; DD++) pD = hD * DD, UD.push(sD[zD].x + pD * dD.x, sD[zD].y + pD * dD.y, sD[zD].z + pD * dD.z), UD.push(sD[zD].x + (pD + rD) * dD.x, sD[zD].y + (pD + rD) * dD.y, sD[zD].z + (pD + rD) * dD.z), xD.push(eD, eD + 1), eD += 2
+       }
+ ... (2 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L283-L292` → after: `L149-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L149-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/325.js#L149-L163) · [Before (L283-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/325.js#L283-L292)

```diff
-       if (OO === yO) return !0;
-       const EO = Object.keys(OO),
-         kO = Object.keys(yO);
-       for (const LO of EO) {
-         if (!kO.includes(LO)) return !1;
-         const EO = OO[LO],
-           zO = yO[LO];
-         if (JO(EO) && JO(zO)) {
-           if (!vO(EO, zO)) return !1
-         } else if (EO !== zO) return !1
+       let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       const kD = JD.instance,
+         sD = JD.lines,
+         UD = JD.colors;
+       if (kD) {
+         const DD = kD.getVerticesData(SD.k.PositionKind);
+         let JD, FD;
+         UD && (JD = kD.getVerticesData(SD.k.ColorKind));
+         let xD = 0,
+           dD = 0;
+         for (let kD = 0; kD < sD.length; kD++) {
+           const uD = sD[kD];
+           for (let sD = 0; sD < uD.length; sD++) DD[xD] = uD[sD].x, DD[xD + 1] = uD[sD].y, DD[xD + 2] = uD[sD].z, UD && JD && (FD = UD[kD], JD[dD] = FD[sD].r, JD[dD + 1] = FD[sD].g, JD[dD + 2] = FD[sD].b, JD[dD + 3] = FD[sD].a, dD += 4), xD += 3
+         }
+         return kD.updateVerticesData(SD.k.PositionKind, DD, !1, !1), UD && JD && kD.updateVerticesData(SD.k.ColorKind, JD, !1, !1), kD.refreshBoundingInfo(), kD
```

#### 8. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L294-L296` → after: `L165-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L165-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/325.js#L165-L167) · [Before (L294-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/325.js#L294-L296)

```diff
-       for (const LO of kO)
-         if (!EO.includes(LO)) return !1;
-       return !0
+       const xD = !!UD,
+         dD = new LD.d(DD, FD, null, void 0, void 0, xD, JD.useVertexAlpha, JD.material);
+       return nD(JD).applyToMesh(dD, JD.updatable), dD
```

#### 9. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L299-L300` → after: `L170-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L170-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/325.js#L170-L180) · [Before (L299-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/325.js#L299-L300)

```diff
-     function JO(OO) {
-       return null !== OO && "object" === typeof OO
+     function cD(DD, JD) {
+       let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       const kD = JD.colors ? [JD.colors] : null;
+       return ID(DD, {
+         lines: [JD.points],
+         updatable: JD.updatable,
+         instance: JD.instance,
+         colors: kD,
+         useVertexAlpha: JD.useVertexAlpha,
+         material: JD.material
+       }, FD)
```

#### 10. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L303-L309` → after: `L183-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L183-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/325.js#L183-L273) · [Before (L303-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/325.js#L303-L309)

```diff
-     function pO(OO) {
-       const yO = [];
-       for (const [EO, kO] of Object.entries(OO)) Array.isArray(kO) ? kO.forEach((OO => {
-         yO.push(encodeURIComponent(EO) + "=" + encodeURIComponent(OO))
-       })) : yO.push(encodeURIComponent(EO) + "=" + encodeURIComponent(kO));
-       return yO.length ? "&" + yO.join("&") : ""
-     }
+     function CD(DD, JD) {
+       let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       const kD = JD.points,
+         sD = JD.instance,
+         UD = JD.gapSize || 1,
+         xD = JD.dashSize || 3;
+       if (sD) {
+         const DD = DD => {
+           const JD = jD.l.Zero(),
+             FD = DD.length / 6;
+           let UD, xD, dD, uD, pD = 0,
+             zD = 0;
+           for (dD = 0; dD < kD.length - 1; dD++) kD[dD + 1].subtractToRef(kD[dD], JD), pD += JD.length();
+           const tD = pD / FD,
+             eD = sD._creationDataStorage.dashSize,
+             yD = eD * tD / (eD + sD._creationDataStorage.gapSize);
+ ... (75 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L312-L316` → after: `L276-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L276-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/325.js#L276-L456) · [Before (L312-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/325.js#L312-L316)

```diff
-       const yO = {};
-       return OO.replace(/^\?/, "").split("&").forEach((OO => {
-         if (OO) {
-           const [EO, kO] = OO.split("=");
-           yO[decodeURIComponent(EO)] = decodeURIComponent(kO)
+       let {
+         heatmap: JD,
+         scale: FD,
+         fullyOpaqueFrom: jD,
+         bounds: tD,
+         fitBounds: eD,
+         schematic: yD,
+         controls: hD,
+         onStepTime: rD,
+         onShowAllTime: BD,
+         onTogglePlaying: LD,
+         getReadout: SD = null
+       } = DD;
+       const {
+         t: fD
+       } = (0, TD.I)(), {
+ ... (165 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L318` → after: `L458-L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L458-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/325.js#L458-L654) · [Before (L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/325.js#L318)

```diff
-       })), yO
+         return CD.current = JD, JD.engine.runRenderLoop((() => {
+           const DD = JD.camera;
+           DD.fov !== JD.targetFieldOfView && (DD.fov += (JD.targetFieldOfView - DD.fov) * (DD.fov > JD.targetFieldOfView ? .3 : .2), Math.abs(JD.targetFieldOfView - DD.fov) < 5e-4 && (DD.fov = JD.targetFieldOfView), JD.needsRender = !0), JD.needsRender && (JD.OF.render(), JD.need … [truncated]
+         })), () => {
+           CD.current = null, JD.engine.dispose()
+         }
+       }), []), (0, kD.useEffect)((() => {
+         const DD = cD.current;
+         if (!DD) return;
+         const JD = () => {
+             UJ.current = !1, FJ(document.pointerLockElement === DD)
+           },
+           FD = () => {
+             UJ.current && (UJ.current = !1, sJ(!1))
+           },
+           kD = JD => {
+ ... (181 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L322-L387` → after: `L658-L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L658-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/325.js#L658-L697) · [Before (L322-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/325.js#L322-L387)

```diff
-       const yO = OO.indexOf("?");
-       if (!yO) return "";
-       const EO = OO.indexOf("#", yO);
-       return OO.substring(yO, EO > 0 ? EO : void 0)
-     }
- 
-     function sO(OO, yO) {
-       const EO = new oO(OO, yO);
-       return EO.subscribe.bind(EO)
-     }
-     class oO {
-       constructor(OO, yO) {
-         this.observers = [], this.unsubscribes = [], this.observerCount = 0, this.task = Promise.resolve(), this.finalized = !1, this.onNoObservers = yO, this.task.then((() => {
-           OO(this)
-         })).catch((OO => {
-           this.error(OO)
- ... (50 more removed lines; see GitHub link above)
+       let {
+         heading: JD,
+         pitch: FD,
+         onViewFrom: sD,
+         onTurn: UD,
+         onFlip: xD
+       } = DD;
+       const {
+         t: dD
+       } = (0, TD.I)(), uD = (0, kD.useRef)(null), pD = hJ({
+         heading: JD,
+         pitch: FD
+       }), zD = rJ(JD), jD = IJ(pD, zD), tD = sJ + UJ + 2, eD = kJ.flatMap((DD => [1, -1].map((JD => {
+         const FD = nJ(DD.direction, JD);
+         return {
+           ...DD,
+ ... (24 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L389-L395` → after: `L699-L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L699-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/325.js#L699-L763) · [Before (L389-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/325.js#L389-L395)

```diff
-         }))
-       }
-       close(OO) {
-         this.finalized || (this.finalized = !0, void 0 !== OO && (this.finalError = OO), this.task.then((() => {
-           this.observers = void 0, this.onNoObservers = void 0
-         })))
-       }
+         },
+         onPointerMove: DD => {
+           const JD = uD.current;
+           if (null === JD || JD.pointerId !== DD.pointerId) return;
+           const FD = DD.clientX - JD.x,
+             kD = DD.clientY - JD.y;
+           JD.x = DD.clientX, JD.y = DD.clientY, JD.travel += Math.abs(FD) + Math.abs(kD), JD.travel >= uJ && UD(FD, kD)
+         },
+         onPointerUp: DD => {
+           const JD = uD.current;
+           uD.current = null, null === JD || JD.pointerId !== DD.pointerId || JD.travel >= uJ || (null !== JD.side ? sD(JD.side) : JD.isOnMiddle && xD())
+         },
+         onPointerCancel: () => {
+           uD.current = null
+         },
+         children: [eD.map(((DD, JD) => {
+ ... (49 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L405-L408` → after: `L767-L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L767-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/325.js#L767-L800) · [Before (L405-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/325.js#L405-L408)

```diff
-       let yO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : TO;
-       const EO = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lO) * Math.pow(yO, OO),
-         kO = Math.round(qO * EO * (Math.random() - .5) * 2);
-       return Math.min(uO, EO + kO)
+       var JD, FD, kD;
+       const {
+         chunkGridOrigin: sD,
+         camera: UD
+       } = DD;
+       if (null === sD) return;
+       const xD = [UD.position.x, UD.position.y, UD.position.z],
+         dD = [0, 2].map((DD => Math.floor((xD[DD] + sD[DD]) / bD.g.cj))),
+         uD = DD.chunkGridCentre;
+       if (null !== uD && uD.every(((DD, JD) => DD === dD[JD]))) return;
+       const jD = null === (JD = null === (FD = DD.chunkGrid) || void 0 === FD ? void 0 : FD.isVisible) || void 0 === JD || JD;
+       null === (kD = DD.chunkGrid) || void 0 === kD || kD.dispose();
+       const [tD, eD] = [0, 2].map(((DD, JD) => {
+         const FD = [];
+         for (let kD = dD[JD] - XD; kD <= dD[JD] + XD + 1; kD++) FD.push(kD * bD.g.cj - sD[DD]);
+         return FD
+ ... (18 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L412` → after: `L804-L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L804-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/325.js#L804-L823) · [Before (L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/325.js#L412)

```diff
-       return OO && OO._delegate ? OO._delegate : OO
+       const {
+         camera: JD,
+         translucent: FD
+       } = DD, kD = [JD.position.x, JD.position.y, JD.position.z], sD = DD.translucentSortedFrom;
+       if (null !== sD && Math.hypot(kD[0] - sD[0], kD[1] - sD[1], kD[2] - sD[2]) < QD) return;
+       DD.translucentSortedFrom = kD;
+       const UD = new Float64Array(FD.count),
+         xD = new Uint32Array(FD.count);
+       for (let pD = 0; pD < FD.count; pD++) {
+         const DD = FD.Se[3 * pD] - kD[0],
+           JD = FD.Se[3 * pD + 1] - kD[1],
+           sD = FD.Se[3 * pD + 2] - kD[2];
+         UD[pD] = DD * DD + JD * JD + sD * sD, xD[pD] = pD
+       }
+       xD.sort(((DD, JD) => UD[JD] - UD[DD]));
+       const dD = new Float32Array(3 * FD.count),
+ ... (4 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L458-L469` → after: `L826-L831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L826-L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/325.js#L826-L831) · [Before (L458-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/325.js#L458-L469)

```diff
-     function gO(OO) {
-       return OO !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (dO || (dO = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(OO) ? function() {
-         for (var yO = arguments.length, EO = new Array(yO), kO = 0; kO < yO; kO++) EO[kO] = arguments[kO];
-         return OO.apply(DO(this), EO), bO(BO.get(this))
-       } : function() {
-         for (var yO = arguments.length, EO = new Array(yO), kO = 0; kO < yO; kO++) EO[kO] = arguments[kO];
-         return bO(OO.apply(DO(this), EO))
-       } : function(yO) {
-         for (var EO = arguments.length, kO = new Array(EO > 1 ? EO - 1 : 0), LO = 1; LO < EO; LO++) kO[LO - 1] = arguments[LO];
-         const zO = OO.call(DO(this), yO, ...kO);
-         return QO.set(zO, yO.sort ? yO.sort() : [yO]), bO(zO)
-       }
+     function yJ(DD, JD) {
+       const FD = (FD, kD, sD) => new zD.g(0 === FD ? DD[0] : JD[0], 0 === kD ? DD[1] : JD[1], 0 === sD ? DD[2] : JD[2]),
+         kD = [];
+       for (const sD of [0, 1])
+         for (const DD of [0, 1]) kD.push([FD(0, sD, DD), FD(1, sD, DD)], [FD(sD, 0, DD), FD(sD, 1, DD)], [FD(sD, DD, 0), FD(sD, DD, 1)]);
+       return kD
```

#### 18. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L473-L489` → after: `L835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/325.js#L835) · [Before (L473-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/325.js#L473-L489)

```diff
-       return "function" === typeof OO ? gO(OO) : (OO instanceof IDBTransaction && function(OO) {
-         if (HO.has(OO)) return;
-         const yO = new Promise(((yO, EO) => {
-           const kO = () => {
-               OO.removeEventListener("complete", LO), OO.removeEventListener("error", zO), OO.removeEventListener("abort", zO)
-             },
-             LO = () => {
-               yO(), kO()
-             },
-             zO = () => {
-               EO(OO.error || new DOMException("AbortError", "AbortError")), kO()
-             };
-           OO.addEventListener("complete", LO), OO.addEventListener("error", zO), OO.addEventListener("abort", zO)
-         }));
-         HO.set(OO, yO)
-       }(OO), yO = OO, (nO || (nO = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((OO => yO instanceof OO)) ? new Proxy(OO, tO) : OO);
- ... (1 more removed lines; see GitHub link above)
+       return [Math.sin(DD.heading) * Math.cos(DD.pitch), -Math.sin(DD.pitch), Math.cos(DD.heading) * Math.cos(DD.pitch)]
```

#### 19. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L493-L512` → after: `L839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/325.js#L839) · [Before (L493-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/325.js#L493-L512)

```diff
-       if (OO instanceof IDBRequest) return function(OO) {
-         const yO = new Promise(((yO, EO) => {
-           const kO = () => {
-               OO.removeEventListener("success", LO), OO.removeEventListener("error", zO)
-             },
-             LO = () => {
-               yO(bO(OO.result)), kO()
-             },
-             zO = () => {
-               EO(OO.error), kO()
-             };
-           OO.addEventListener("success", LO), OO.addEventListener("error", zO)
-         }));
-         return yO.then((yO => {
-           yO instanceof IDBCursor && BO.set(yO, OO)
-         })).catch((() => {})), VO.set(yO, OO), yO
- ... (4 more removed lines; see GitHub link above)
+       return [Math.cos(DD), 0, -Math.sin(DD)]
```

#### 20. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L519-L530` → after: `L842-L845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L842-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/325.js#L842-L845) · [Before (L519-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/325.js#L519-L530)

```diff
-     function cO(OO, yO) {
-       if (!(OO instanceof IDBDatabase) || yO in OO || "string" !== typeof yO) return;
-       if (KO.get(yO)) return KO.get(yO);
-       const EO = yO.replace(/FromIndex$/, ""),
-         kO = yO !== EO,
-         LO = RO.includes(EO);
-       if (!(EO in (kO ? IDBIndex : IDBObjectStore).prototype) || !LO && !UO.includes(EO)) return;
-       const zO = async function(OO) {
-         const yO = this.transaction(OO, LO ? "readwrite" : "readonly");
-         let zO = yO.store;
-         for (var nO = arguments.length, dO = new Array(nO > 1 ? nO - 1 : 0), BO = 1; BO < nO; BO++) dO[BO - 1] = arguments[BO];
-         return kO && (zO = zO.index(dO.shift())), (await Promise.all([zO[EO](...dO), LO && yO.done]))[0]
+     function GJ(DD, JD, FD) {
+       let kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
+         heading: DJ,
+         pitch: JJ
```

#### 21. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L532-L550` → after: `L847-L859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L847-L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/325.js#L847-L859) · [Before (L532-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/325.js#L532-L550)

```diff
-       return KO.set(yO, zO), zO
-     }
-     tO = (OO => ({
-       ...OO,
-       get: (yO, EO, kO) => cO(yO, EO) || OO.get(yO, EO, kO),
-       has: (yO, EO) => !!cO(yO, EO) || OO.has(yO, EO)
-     }))(tO);
-     class FO {
-       constructor(OO) {
-         this.container = OO
-       }
-       getPlatformInfoString() {
-         return this.container.getProviders().map((OO => {
-           if (function(OO) {
-               const yO = OO.getComponent();
-               return "VERSION" === (null === yO || void 0 === yO ? void 0 : yO.type)
- ... (3 more removed lines; see GitHub link above)
+       const sD = [DD.max[0] - DD.min[0], DD.max[1] - DD.min[1], DD.max[2] - DD.min[2]],
+         UD = hJ(kD),
+         xD = rJ(kD.heading),
+         dD = IJ(UD, xD),
+         uD = Math.tan(FD / 2),
+         pD = uD * JD;
+       let zD = 1;
+       for (const jD of [-sD[0] / 2, sD[0] / 2])
+         for (const DD of [-sD[1] / 2, sD[1] / 2])
+           for (const JD of [-sD[2] / 2, sD[2] / 2]) {
+             const FD = [jD, DD, JD],
+               kD = qJ(FD, UD);
+             zD = Math.max(zD, Math.abs(qJ(FD, xD)) / pD - kD, Math.abs(qJ(FD, dD)) / uD - kD)
```

#### 22. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L552-L553` → after: `L861-L864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L861-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/325.js#L861-L864) · [Before (L552-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/325.js#L552-L553)

```diff
-           return null
-         })).filter((OO => OO)).join(" ")
+       return {
+         position: fJ([DD.min[0] + sD[0] / 2, DD.min[1] + sD[1] / 2, DD.min[2] + sD[2] / 2], nJ(UD, -zD * FJ)),
+         heading: kD.heading,
+         pitch: kD.pitch
```

#### 23. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L615-L619` → after: `L868-L876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L868-L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/325.js#L868-L876) · [Before (L615-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/325.js#L615-L619)

```diff
-     function Ey(OO, yO) {
-       try {
-         OO.container.i_(yO)
-       } catch (EO) {
-         ZO.debug(`Component ${yO.name} failed to register with FirebaseApp ${OO.name}`, EO)
+     function BJ(DD, JD, FD) {
+       const kD = SJ(DD),
+         sD = SJ(FD),
+         UD = fJ(DD.position, nJ(JD, -1)),
+         xD = [0, 1, 2].reduce(((DD, JD) => fJ(DD, nJ(sD[JD], qJ(UD, kD[JD])))), [0, 0, 0]);
+       return {
+         position: fJ(JD, xD),
+         heading: FD.heading,
+         pitch: FD.pitch
```

#### 24. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L623-L624` → after: `L880-L881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L880-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/325.js#L880-L881) · [Before (L623-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/325.js#L623-L624)

```diff
-     function ky(OO, yO) {
-       OO.container.addOrOverwriteComponent(yO)
+     function LJ(DD) {
+       return nJ(fJ(DD.min, DD.max), .5)
```

#### 25. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L628-L632` → after: `L885-L887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L885-L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/325.js#L885-L887) · [Before (L628-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/325.js#L628-L632)

```diff
-       const yO = OO.name;
-       if (yy.has(yO)) return ZO.debug(`There were multiple attempts to register component ${yO}.`), !1;
-       yy.set(yO, OO);
-       for (const EO of Oy.values()) Ey(EO, OO);
-       return !0
+       const JD = hJ(DD),
+         FD = rJ(DD.heading);
+       return [JD, FD, IJ(JD, FD)]
```

#### 26. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L636-L639` → after: `L891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/325.js#L891) · [Before (L636-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/325.js#L636-L639)

```diff
-       const EO = OO.container.getProvider("heartbeat").getImmediate({
-         optional: !0
-       });
-       return EO && EO.triggerHeartbeat(), OO.container.getProvider(yO)
+       return [DD[0] + JD[0], DD[1] + JD[1], DD[2] + JD[2]]
```

#### 27. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L643-L644` → after: `L895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/325.js#L895) · [Before (L643-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/325.js#L643-L644)

```diff
-       let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : SO;
-       zy(OO, yO).clearInstance(EO)
+       return [DD[0] * JD, DD[1] * JD, DD[2] * JD]
```

#### 28. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L647-L696` → after: `L898-L899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L898-L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/325.js#L898-L899) · [Before (L647-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/325.js#L647-L696)

```diff
-     function dy() {
-       yy.clear()
-     }
-     const By = {
-         "no-app": "No Firebase App '{$appName}' has been created - call initializeApp() first",
-         "bad-app-name": "Illegal App name: '{$appName}",
-         "duplicate-app": "Firebase App named '{$appName}' already exists with different options or config",
-         "app-deleted": "Firebase App named '{$appName}' already deleted",
-         "no-options": "Need to provide options, when not being deployed to hosting via source.",
-         "invalid-app-argument": "firebase.{$appName}() takes either no argument or a Firebase App instance.",
-         "invalid-log-argument": "First argument to `onLog` must be null or a function.",
-         "idb-open": "Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.",
-         "idb-get": "Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.",
-         "idb-set": "Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.",
-         "idb-delete": "Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}."
-       },
- ... (34 more removed lines; see GitHub link above)
+     function qJ(DD, JD) {
+       return DD[0] * JD[0] + DD[1] * JD[1] + DD[2] * JD[2]
```

#### 29. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L700-L727` → after: `L902-L903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L902-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/325.js#L902-L903) · [Before (L700-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/325.js#L700-L727)

```diff
-     function Vy(OO) {
-       let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-         EO = OO;
-       if ("object" !== typeof yO) {
-         yO = {
-           name: yO
-         }
-       }
-       const LO = Object.assign({
-           name: SO,
-           automaticDataCollectionEnabled: !1
-         }, yO),
-         nO = LO.name;
-       if ("string" !== typeof nO || !nO) throw Hy.create("bad-app-name", {
-         appName: String(nO)
-       });
- ... (12 more removed lines; see GitHub link above)
+     function IJ(DD, JD) {
+       return [DD[1] * JD[2] - DD[2] * JD[1], DD[2] * JD[0] - DD[0] * JD[2], DD[0] * JD[1] - DD[1] * JD[0]]
```

#### 30. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L730-L737` → after: `L924-L925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L924-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/325.js#L924-L925) · [Before (L730-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/325.js#L730-L737)

```diff
-     function ty() {
-       let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : SO;
-       const yO = Oy.get(OO);
-       if (!yO && OO === SO && (0, zO.E)()) return Vy();
-       if (!yO) throw Hy.create("no-app", {
-         appName: OO
-       });
-       return yO
+     function dD(DD, JD) {
+       JD.heading = DD.heading, JD.pitch = DD.pitch
```

#### 31. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L740-L745` → after: `L928-L930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L928-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/325.js#L928-L930) · [Before (L740-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/325.js#L740-L745)

```diff
-     function gy() {
-       return Array.from(Oy.values())
-     }
-     async function wy(OO) {
-       const yO = OO.name;
-       Oy.has(yO) && (Oy.delete(yO), await Promise.all(OO.container.getProviders().map((OO => OO.delete()))), OO.isDeleted = !0)
+     function uD(DD, JD) {
+       const FD = JD - DD;
+       return FD - UD * Math.floor((FD + Math.PI) / UD)
```

#### 32. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L748-L761` → after: `L933-L936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L933-L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/325.js#L933-L936) · [Before (L748-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/325.js#L748-L761)

```diff
-     function by(OO, yO, EO) {
-       var LO;
-       let zO = null !== (LO = MO[OO]) && void 0 !== LO ? LO : OO;
-       EO && (zO += `-${EO}`);
-       const nO = zO.match(/\s|\//),
-         dO = yO.match(/\s|\//);
-       if (nO || dO) {
-         const OO = [`Unable to register library "${zO}" with version "${yO}":`];
-         return nO && OO.push(`library name "${zO}" contains illegal characters (whitespace or "/")`), nO && dO && OO.push("and"), dO && OO.push(`version name "${yO}" contains illegal characters (whitespace or "/")`), void ZO.warn(OO.join(" "))
-       }
-       Ly(new kO.g(`${zO}-version`, (() => ({
-         library: zO,
-         version: yO
-       })), "VERSION"))
+     function pD(DD) {
+       if (!Number.isFinite(DD)) return DD;
+       const JD = DD - UD * Math.floor(DD / UD);
+       return JD < UD ? JD : 0
```

#### 33. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L765-L766` → after: `L940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/325.js#L940) · [Before (L765-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/325.js#L765-L766)

```diff
-       if (null !== OO && "function" !== typeof OO) throw Hy.create("invalid-log-argument");
-       (0, LO.j)(OO, yO)
+       return DD + uD(DD, JD)
```

#### 34. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L770` → after: `L944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/325.js#L944) · [Before (L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/325.js#L770)

```diff
-       (0, LO.i)(OO)
+       return Math.max(-kD, Math.min(kD, DD))
```

#### 35. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L775-L813` → after: `L947-L949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L947-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/325.js#L947-L949) · [Before (L775-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/325.js#L775-L813)

```diff
-     function cy() {
-       return Ky || (Ky = function(OO, yO) {
-         let {
-           blocked: EO,
-           upgrade: kO,
-           blocking: LO,
-           terminated: zO
-         } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         const nO = indexedDB.open(OO, yO),
-           dO = bO(nO);
-         return kO && nO.addEventListener("upgradeneeded", (OO => {
-           kO(bO(nO.result), OO.oldVersion, OO.newVersion, bO(nO.transaction), OO)
-         })), EO && nO.addEventListener("blocked", (OO => EO(OO.oldVersion, OO.newVersion, OO))), dO.then((OO => {
-           zO && OO.addEventListener("close", (() => zO())), LO && OO.addEventListener("versionchange", (OO => LO(OO.oldVersion, OO.newVersion, OO)))
-         })).catch((() => {})), dO
-       }("firebase-heartbeat-database", 1, {
- ... (23 more removed lines; see GitHub link above)
+     function tD(DD, JD, FD) {
+       const kD = Math.cos(JD);
+       return FD[0] = kD * Math.sin(DD), FD[1] = -Math.sin(JD), FD[2] = kD * Math.cos(DD), FD
```

#### 36. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L816-L872` → after: `L952-L954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L952-L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/325.js#L952-L954) · [Before (L816-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/325.js#L816-L872)

```diff
-     function fy(OO) {
-       return `${OO.name}!${OO.options.appId}`
-     }
-     class Gy {
-       constructor(OO) {
-         this.container = OO, this._heartbeatsCache = null;
-         const yO = this.container.getProvider("app").getImmediate();
-         this.pLO = new vy(yO), this._heartbeatsCachePromise = this.pLO.read().then((OO => (this._heartbeatsCache = OO, OO)))
-       }
-       async triggerHeartbeat() {
-         const OO = this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),
-           yO = Zy();
-         if (null === this._heartbeatsCache && (this._heartbeatsCache = await this._heartbeatsCachePromise), this._heartbeatsCache.lastSentHeartbeatDate !== yO && !this._heartbeatsCache.heartbeats.some((OO => OO.date === yO))) return this._heartbeatsCache.heartbeats.push({
-           date: yO,
-           agent: OO
-         }), this._heartbeatsCache.heartbeats = this._heartbeatsCache.heartbeats.filter((OO => {
- ... (41 more removed lines; see GitHub link above)
+     function eD(DD, JD, FD, kD) {
+       const sD = Math.sqrt(DD * DD + FD * FD);
+       return sD < xD && Math.abs(JD) < xD || (sD >= xD && (kD.heading = Math.atan2(DD, FD)), kD.pitch = jD(Math.atan2(-JD, sD) + 0)), kD
```

#### 37. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L875-L927` → after: `L957-L958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L957-L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/325.js#L957-L958) · [Before (L875-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/325.js#L875-L927)

```diff
-     function Zy() {
-       return (new Date).toISOString().substring(0, 10)
-     }
-     class vy {
-       constructor(OO) {
-         this.app = OO, this._canUseIndexedDBPromise = this.runIndexedDBEnvironmentCheck()
-       }
-       async runIndexedDBEnvironmentCheck() {
-         return !!(0, zO.W)() && (0, zO.jb)().then((() => !0)).catch((() => !1))
-       }
-       async read() {
-         if (await this._canUseIndexedDBPromise) {
-           return await async function(OO) {
-             try {
-               const yO = await cy();
-               return await yO.transaction(Ry).objectStore(Ry).get(fy(OO))
- ... (37 more removed lines; see GitHub link above)
+     function yD(DD, JD) {
+       return eD(DD[0], DD[1], DD[2], JD)
```

#### 38. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L930-L1115` → after: `L961-L962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L961-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/325.js#L961-L962) · [Before (L930-L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/325.js#L930-L1115)

```diff
-     function Jy(OO) {
-       return (0, zO.t)(JSON.stringify({
-         version: 2,
-         heartbeats: OO
-       })).length
-     }
-     var py;
-     py = "", Ly(new kO.g("platform-logger", (OO => new FO(OO)), "PRIVATE")), Ly(new kO.g("heartbeat", (OO => new Gy(OO)), "PRIVATE")), by(fO, GO, py), by(fO, GO, "esm2017"), by("fire-js", "")
-   },
-   42750: (OO, yO, EO) => {
-     EO.d(yO, {
-       e: () => dO,
-       g: () => LO
-     });
-     var kO = EO(42759);
-     class LO {
- ... (170 more removed lines; see GitHub link above)
+     function hD(DD, JD, FD) {
+       return eD(JD[0] - DD[0], JD[1] - DD[1], JD[2] - DD[2], FD)
```

#### 39. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L1118` → after: `L965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/325.js#L965) · [Before (L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/325.js#L1118)

```diff
-   42762: (OO, yO, EO) => {
+   43754: (DD, JD, FD) => {
```

#### 40. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L1120-L1123` → after: `L967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/325.js#L967) · [Before (L1120-L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/325.js#L1120-L1123)

```diff
-       c: () => LO,
-       e: () => HO,
-       i: () => QO,
-       j: () => hO
+       c: () => xD
```

#### 41. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L1125-L1201` → after: `L969-L970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L969-L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/325.js#L969-L970) · [Before (L1125-L1201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/325.js#L1125-L1201)

```diff
-     const kO = [];
-     var LO;
-     ! function(OO) {
-       OO[OO.DEBUG = 0] = "DEBUG", OO[OO.VERBOSE = 1] = "VERBOSE", OO[OO.INFO = 2] = "INFO", OO[OO.WARN = 3] = "WARN", OO[OO.ERROR = 4] = "ERROR", OO[OO.SILENT = 5] = "SILENT"
-     }(LO || (LO = {}));
-     const zO = {
-         debug: LO.DEBUG,
-         verbose: LO.VERBOSE,
-         info: LO.INFO,
-         warn: LO.WARN,
-         error: LO.ERROR,
-         silent: LO.SILENT
-       },
-       nO = LO.INFO,
-       dO = {
-         [LO.DEBUG]: "log",
- ... (61 more removed lines; see GitHub link above)
+     var kD = FD(4121),
+       sD = FD(4129);
```

#### 42. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L1203-L1206` → after: `L972-L973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L972-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/325.js#L972-L973) · [Before (L1203-L1206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/325.js#L1203-L1206)

```diff
-     function QO(OO) {
-       kO.forEach((yO => {
-         yO.setLogLevel(OO)
-       }))
+     function UD() {
+       document.pointerLockElement && document.exitPointerLock()
```

#### 43. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L1209-L1232` → after: `L976-L978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L976-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/325.js#L976-L978) · [Before (L1209-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/325.js#L1209-L1232)

```diff
-     function hO(OO, yO) {
-       for (const EO of kO) {
-         let kO = null;
-         yO && yO.level && (kO = zO[yO.level]), EO.userLogHandler = null === OO ? null : function(yO, EO) {
-           for (var zO = arguments.length, nO = new Array(zO > 2 ? zO - 2 : 0), dO = 2; dO < zO; dO++) nO[dO - 2] = arguments[dO];
-           const BO = nO.map((OO => {
-             if (null == OO) return null;
-             if ("string" === typeof OO) return OO;
-             if ("number" === typeof OO || "boolean" === typeof OO) return OO.toString();
-             if (OO instanceof Error) return OO.message;
-             try {
-               return JSON.stringify(OO)
-             } catch (yO) {
-               return null
-             }
-           })).filter((OO => OO)).join(" ");
- ... (8 more removed lines; see GitHub link above)
+     function xD() {
+       let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : UD;
+       (0, sD.s)(kD.j.PointerLock, kD.l.Releasing, 0, 0, 0), DD()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/326.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/326.js` (61 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a)

#### 1. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L5-L18` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/326.js#L4-L7) · [Before (L5-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/326.js#L5-L18)

```diff
-   42766: (OO, yO, EO) => {
-     EO.r(yO), EO.d(yO, {
-       getAnalytics: () => Py,
-       getGoogleAnalyticsClientId: () => ey,
-       initializeAnalytics: () => ry,
-       isSupported: () => Wy,
-       logEvent: () => EE,
-       setAnalyticsCollectionEnabled: () => OE,
-       setConsent: () => kE,
-       setCurrentScreen: () => Ay,
-       setDefaultEventParameters: () => yE,
-       setUserId: () => Sy,
-       setUserProperties: () => My,
-       settings: () => ay
+   44634: (DD, JD, FD) => {
+     FD.d(JD, {
+       d: () => uD,
+       h: () => dD
```

#### 2. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L20-L41` → after: `L9-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/326.js#L9-L12) · [Before (L20-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/326.js#L20-L41)

```diff
-     var kO = EO(42746),
-       LO = EO(42762),
-       zO = EO(42759),
-       nO = EO(42750);
-     let dO, BO;
-     const HO = new WeakMap,
-       QO = new WeakMap,
-       hO = new WeakMap,
-       VO = new WeakMap,
-       tO = new WeakMap;
-     let gO = {
-       get(OO, yO, EO) {
-         if (OO instanceof IDBTransaction) {
-           if ("done" === yO) return QO.get(OO);
-           if ("objectStoreNames" === yO) return OO.objectStoreNames || hO.get(OO);
-           if ("store" === yO) return EO.objectStoreNames[1] ? void 0 : EO.objectStore(EO.objectStoreNames[0])
- ... (6 more removed lines; see GitHub link above)
+     var kD = FD(4323),
+       sD = FD(1447),
+       UD = FD(41669),
+       xD = FD(1349);
```

#### 3. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L44-L74` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/326.js#L15) · [Before (L44-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/326.js#L44-L74)

```diff
-       return OO !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (BO || (BO = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(OO) ? function() {
-         for (var yO = arguments.length, EO = new Array(yO), kO = 0; kO < yO; kO++) EO[kO] = arguments[kO];
-         return OO.apply(UO(this), EO), DO(HO.get(this))
-       } : function() {
-         for (var yO = arguments.length, EO = new Array(yO), kO = 0; kO < yO; kO++) EO[kO] = arguments[kO];
-         return DO(OO.apply(UO(this), EO))
-       } : function(yO) {
-         for (var EO = arguments.length, kO = new Array(EO > 1 ? EO - 1 : 0), LO = 1; LO < EO; LO++) kO[LO - 1] = arguments[LO];
-         const zO = OO.call(UO(this), yO, ...kO);
-         return hO.set(zO, yO.sort ? yO.sort() : [yO]), DO(zO)
-       }
-     }
- 
-     function bO(OO) {
-       return "function" === typeof OO ? wO(OO) : (OO instanceof IDBTransaction && function(OO) {
-         if (QO.has(OO)) return;
- ... (15 more removed lines; see GitHub link above)
+       return `AchievementDifficulty-${DD}`
```

#### 4. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L78-L117` → after: `L19-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L19-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/326.js#L19-L38) · [Before (L78-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/326.js#L78-L117)

```diff
-       if (OO instanceof IDBRequest) return function(OO) {
-         const yO = new Promise(((yO, EO) => {
-           const kO = () => {
-               OO.removeEventListener("success", LO), OO.removeEventListener("error", zO)
-             },
-             LO = () => {
-               yO(DO(OO.result)), kO()
-             },
-             zO = () => {
-               EO(OO.error), kO()
-             };
-           OO.addEventListener("success", LO), OO.addEventListener("error", zO)
-         }));
-         return yO.then((yO => {
-           yO instanceof IDBCursor && HO.set(yO, OO)
-         })).catch((() => {})), tO.set(yO, OO), yO
- ... (24 more removed lines; see GitHub link above)
+       let {
+         difficulty: JD,
+         labelShown: FD = !0
+       } = DD;
+       const {
+         t: uD
+       } = (0, sD.I)(), pD = kD.h.indexOf(JD) + 1;
+       return (0, xD.jsxs)("span", {
+         className: `AchievementDifficultyPips ${dD(JD)}`,
+         children: [(0, xD.jsx)("span", {
+           className: "AchievementDifficultyPipRow",
+           "aria-hidden": !0,
+           children: kD.h.map(((DD, JD) => (0, xD.jsx)("span", {
+             className: JD < pD ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
+           }, DD)))
+         }), (0, xD.jsx)("span", {
+ ... (4 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L119-L138` → after: `L40-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L40-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/326.js#L40-L48) · [Before (L119-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/326.js#L119-L138)

```diff
-     gO = (OO => ({
-       ...OO,
-       get: (yO, EO, kO) => FO(yO, EO) || OO.get(yO, EO, kO),
-       has: (yO, EO) => !!FO(yO, EO) || OO.has(yO, EO)
-     }))(gO);
-     const fO = "@firebase/installations",
-       GO = "0.6.4",
-       ZO = 1e4,
-       vO = `w:${GO}`,
-       JO = "FIS_v2",
-       pO = 36e5,
-       mO = {
-         "missing-app-config-values": 'Missing App configuration value: "{$valueName}"',
-         "not-registered": "Firebase Installation is not registered.",
-         "installation-not-found": "Firebase Installation not found.",
-         "request-failed": '{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',
- ... (4 more removed lines; see GitHub link above)
+   },
+   44657: (DD, JD, FD) => {
+     FD.d(JD, {
+       c: () => dD
+     });
+     var kD = FD(1319),
+       sD = FD.n(kD),
+       UD = FD(1447),
+       xD = FD(1349);
```

#### 6. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L141` → after: `L51-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L51-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/326.js#L51-L84) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/326.js#L141)

```diff
-       return OO instanceof zO.j && OO.code.includes("request-failed")
+       let {
+         value: JD,
+         target: FD,
+         compact: kD = !1
+       } = DD;
+       const {
+         t: dD,
+         selectedLanguage: uD
+       } = (0, UD.I)(), pD = dD("achievements:progress", {
+         value: JD.toLocaleString(uD.code),
+         target: FD.toLocaleString(uD.code)
+       });
+       return (0, xD.jsxs)("div", {
+         className: sD()("AchievementProgress", {
+           Compact: kD
+         }),
+ ... (18 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L146` → after: `L100-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/326.js#L100-L101) · [Before (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/326.js#L146)

```diff
-         projectId: yO
+         rarity: JD,
+         className: FD
```

#### 8. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L148` → after: `L103-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L103-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/326.js#L103-L112) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/326.js#L148)

```diff
-       return `https://firebaseinstallations.googleapis.com/v1/projects/${yO}/installations`
+       const {
+         t: kD,
+         selectedLanguage: pD
+       } = (0, UD.I)();
+       return (0, uD.jsxs)("span", {
+         className: sD()("AchievementRarityLabel", `AchievementRarity-${JD.tier}`, FD),
+         children: [(0, uD.jsx)(xD.e, {
+           name: "gem"
+         }), (0, dD.t)(kD, pD.code, JD)]
+       })
```

#### 9. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L153-L158` → after: `L140-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L140-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/326.js#L140-L145) · [Before (L153-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/326.js#L153-L158)

```diff
-         token: OO.token,
-         requestStatus: 2,
-         expiresIn: (yO = OO.expiresIn, Number(yO.replace("s", "000"))),
-         creationTime: Date.now()
-       };
-       var yO
+         key: DD[0].key,
+         tiers: DD,
+         face: sD,
+         next: UD,
+         toClaim: xD
+       }
```

#### 10. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L160-L167` → after: `L147-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L147-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/326.js#L147-L159) · [Before (L160-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/326.js#L160-L167)

```diff
-     async function lO(OO, yO) {
-       const EO = (await yO.json()).error;
-       return jO.create("request-failed", {
-         requestName: OO,
-         serverCode: EO.code,
-         serverMessage: EO.message,
-         serverStatus: EO.status
-       })
+ 
+     function dD(DD) {
+       if (0 === DD.toClaim.length) return null;
+       const JD = DD.toClaim.filter((DD => DD.claimableHere)),
+         FD = JD.length > 0 ? JD : DD.toClaim;
+       let kD = 0;
+       for (const sD of FD) kD += sD.xp;
+       return {
+         keys: JD.map((DD => DD.key)),
+         xp: kD,
+         rewards: (0, sD.j)(FD.map((DD => DD.reward))),
+         here: JD.length > 0
+       }
```

#### 11. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L171-L178` → after: `L163-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L163-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/326.js#L163-L165) · [Before (L171-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/326.js#L171-L178)

```diff
-       let {
-         apiKey: yO
-       } = OO;
-       return new Headers({
-         "Content-Type": "application/json",
-         Accept: "application/json",
-         "x-goog-api-key": yO
-       })
+       let JD = null;
+       for (const FD of DD.toClaim) FD.claimableHere && (null === JD || FD.unlockedAt > JD) && (JD = FD.unlockedAt);
+       return JD
```

#### 12. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L182-L192` → after: `L169-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L169-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/326.js#L169-L170) · [Before (L182-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/326.js#L182-L192)

```diff
-       let {
-         refreshToken: EO
-       } = yO;
-       const kO = TO(OO);
-       return kO.append("Authorization", function(OO) {
-         return `${JO} ${OO}`
-       }(EO)), kO
-     }
-     async function qO(OO) {
-       const yO = await OO();
-       return yO.status >= 500 && yO.status < 600 ? OO() : yO
+       let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
+       return jD((0, UD.q)(DD, JD, FD).filter((DD => !(0, kD.Z)(DD.definition, FD))), (0, kD.P)(JD))
```

#### 13. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L195-L198` → after: `L173-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L173-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/326.js#L173-L174) · [Before (L195-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/326.js#L195-L198)

```diff
-     function xO(OO) {
-       return new Promise((yO => {
-         setTimeout(yO, OO)
-       }))
+     function zD(DD, JD) {
+       return (0, kD.S)(DD, JD).length > 0
```

#### 14. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L202-L207` → after: `L177-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L177-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/326.js#L177-L181) · [Before (L202-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/326.js#L202-L207)

```diff
-     function IO() {
-       try {
-         const OO = new Uint8Array(17);
-         (self.crypto || self.msCrypto).getRandomValues(OO), OO[0] = 112 + OO[0] % 16;
-         const yO = function(OO) {
-           const yO = (EO = OO, btoa(String.fromCharCode(...EO)).replace(/\+/g, "-").replace(/\//g, "_"));
+     function jD(DD, JD) {
+       const FD = new Map(DD.map((DD => [DD.id, DD]))),
+         kD = new Map;
+       for (const UD of JD) {
+         const DD = UD.ids.flatMap((DD => {
```

#### 15. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L209-L213` → after: `L183-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L183-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/326.js#L183-L190) · [Before (L209-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/326.js#L209-L213)

```diff
-           return yO.substr(0, 22)
-         }(OO);
-         return NO.test(yO) ? yO : ""
-       } catch (OO) {
-         return ""
+           return null !== (JD = FD.get(DD)) && void 0 !== JD ? JD : []
+         }));
+         for (const JD of UD.ids) kD.set(JD, DD)
+       }
+       const sD = [];
+       for (const UD of DD) {
+         const DD = kD.get(UD.id);
+         DD ? DD[0] === UD && sD.push(xD(DD)) : sD.push(xD([UD]))
```

#### 16. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L218` → after: `L196-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L196-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/326.js#L196-L203) · [Before (L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/326.js#L218)

```diff
-       return `${OO.appName}!${OO.appId}`
+       let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
+       const FD = DD.scopes.filter((DD => DD !== kD.W)),
+         sD = DD => {
+           if (DD.scope === kD.W) return FD.length;
+           const JD = FD.indexOf(DD.scope);
+           return -1 === JD ? FD.length + 1 : JD
+         };
+       return DD.shown.sets.filter((DD => zD(DD, JD))).sort(((DD, JD) => sD(DD) - sD(JD)))
```

#### 17. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L223-L232` → after: `L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/326.js#L207) · [Before (L223-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/326.js#L223-L232)

```diff
-       const EO = YO(OO);
-       CO(EO, yO),
-         function(OO, yO) {
-           const EO = rO();
-           EO && EO.postMessage({
-             key: OO,
-             fid: yO
-           });
-           WO()
-         }(EO, yO)
+       return DD.tiers.some((DD => DD.key === JD))
```

#### 18. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L236-L238` → after: `L211-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/326.js#L211-L212) · [Before (L236-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/326.js#L236-L238)

```diff
-       const EO = XO.get(OO);
-       if (EO)
-         for (const kO of EO) kO(yO)
+       var FD;
+       return null !== (FD = DD.tiers.find((DD => DD.key === JD))) && void 0 !== FD ? FD : DD.face
```

#### 19. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L242-L245` → after: `L215-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L215-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/326.js#L215-L216) · [Before (L242-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/326.js#L242-L245)

```diff
-     function rO() {
-       return !PO && "BroadcastChannel" in self && (PO = new BroadcastChannel("[Firebase] FID Change"), PO.onmessage = OO => {
-         CO(OO.data.key, OO.data.fid)
-       }), PO
+     function hD(DD, JD) {
+       return DD.tiers.filter((DD => DD !== JD))
```

#### 20. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L248-L249` → after: `L219-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L219-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/326.js#L219-L221) · [Before (L248-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/326.js#L248-L249)

```diff
-     function WO() {
-       0 === XO.size && PO && (PO.close(), PO = null)
+     function rD(DD, JD) {
+       var FD;
+       return null !== (FD = DD.find((DD => eD(DD, JD)))) && void 0 !== FD ? FD : null
```

#### 21. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L254-L391` → after: `L224-L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L224-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/326.js#L224-L228) · [Before (L254-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/326.js#L254-L391)

```diff
-     function SO() {
-       return eO || (eO = function(OO, yO) {
-         let {
-           blocked: EO,
-           upgrade: kO,
-           blocking: LO,
-           terminated: zO
-         } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         const nO = indexedDB.open(OO, yO),
-           dO = DO(nO);
-         return kO && nO.addEventListener("upgradeneeded", (OO => {
-           kO(DO(nO.result), OO.oldVersion, OO.newVersion, DO(nO.transaction))
-         })), EO && nO.addEventListener("blocked", (() => EO())), dO.then((OO => {
-           zO && OO.addEventListener("close", (() => zO())), LO && OO.addEventListener("versionchange", (() => LO()))
-         })).catch((() => {})), dO
-       }("firebase-installations-database", 1, {
- ... (122 more removed lines; see GitHub link above)
+     function GD(DD) {
+       var JD, FD;
+       let kD = null;
+       for (const xD of DD) {
+         var sD;
```

#### 22. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L393-L396` → after: `L230-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L230-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/326.js#L230-L234) · [Before (L393-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/326.js#L393-L396)

```diff
-           installationEntry: yO,
-           registrationPromise: EO
-         } = await Ey(OO);
-         return EO || yO
+           next: DD
+         } = xD;
+         if (!DD || !(0, UD.v)(DD)) continue;
+         const JD = null === (sD = kD) || void 0 === sD ? void 0 : sD.next;
+         (!JD || (0, UD.h)(DD, JD) < 0) && (kD = xD)
```

#### 23. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L398` → after: `L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/326.js#L236) · [Before (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/326.js#L398)

```diff
-       return yO
+       return null !== (JD = null === (FD = kD) || void 0 === FD ? void 0 : FD.key) && void 0 !== JD ? JD : null
```

#### 24. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L401-L406` → after: `L239-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L239-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/326.js#L239-L279) · [Before (L401-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/326.js#L401-L406)

```diff
-     function Ly(OO) {
-       return yy(OO, (OO => {
-         if (!OO) throw jO.create("installation-not-found");
-         return zy(OO)
-       }))
-     }
+     function BD(DD, JD) {
+       var FD, kD, sD, xD, dD;
+       let pD = null;
+       for (const UD of JD) {
+         const DD = uD(UD);
+         null !== DD && (null === pD || DD > pD.at) && (pD = {
+           key: UD.key,
+           at: DD
+         })
+       }
+       if (pD) return pD.key;
+       const zD = null === (FD = JD[0]) || void 0 === FD ? void 0 : FD.face.scope,
+         jD = void 0 !== zD && DD.scopes.includes(zD) ? GD(JD) : null;
+       if (null !== jD) return jD;
+       const tD = null !== (kD = null !== (sD = null !== (xD = JD.find((DD => {
+         let {
+ ... (25 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L417-L418` → after: `L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/326.js#L283) · [Before (L417-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/326.js#L417-L418)

```diff
-         appConfig: EO,
-         heartbeatServiceProvider: kO
+         achRarities: JD
```

#### 26. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L420-L432` → after: `L285-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L285-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/326.js#L285-L309) · [Before (L420-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/326.js#L420-L432)

```diff
-       const LO = function(OO, yO) {
-           let {
-             fid: EO
-           } = yO;
-           return `${oO(OO)}/${EO}/authTokens:generate`
-         }(EO, yO),
-         zO = uO(EO, yO),
-         nO = kO.getImmediate({
-           optional: !0
-         });
-       if (nO) {
-         const OO = await nO.getHeartbeatsHeader();
-         OO && zO.append("x-firebase-client", OO)
+       return new Map(Object.entries(JD).map((DD => {
+         let [JD, {
+           achPercent: FD,
+           achTier: kD
+         }] = DD;
+         return [JD, {
+           percent: FD,
+           tier: kD
+         }]
+       })))
+     }
+     var xD = FD(1927),
+       dD = FD(1393),
+       uD = FD(18);
+ 
+     function pD() {
+ ... (9 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L434-L447` → after: `L311-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/326.js#L311-L312) · [Before (L434-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/326.js#L434-L447)

```diff
-       const dO = {
-           installation: {
-             sdkVersion: vO,
-             appId: EO.appId
-           }
-         },
-         BO = {
-           method: "POST",
-           headers: zO,
-           body: JSON.stringify(dO)
-         },
-         HO = await qO((() => fetch(LO, BO)));
-       if (HO.ok) {
-         return iO(await HO.json())
+       get() {
+         return this.rarities
```

#### 28. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L449-L497` → after: `L314-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L314-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/326.js#L314-L316) · [Before (L449-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/326.js#L449-L497)

```diff
-       throw await lO("Generate Auth Token", HO)
-     }
-     async function dy(OO) {
-       let yO, EO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-       const kO = await yy(OO.appConfig, (kO => {
-         if (!Hy(kO)) throw jO.create("not-registered");
-         const LO = kO.authToken;
-         if (!EO && function(OO) {
-             return 2 === OO.requestStatus && ! function(OO) {
-               const yO = Date.now();
-               return yO < OO.creationTime || OO.creationTime + OO.expiresIn < yO + pO
-             }(OO)
-           }(LO)) return kO;
-         if (1 === LO.requestStatus) return yO = async function(OO, yO) {
-           let EO = await By(OO.appConfig);
-           for (; 1 === EO.authToken.requestStatus;) await xO(100), EO = await By(OO.appConfig);
- ... (33 more removed lines; see GitHub link above)
+       subscribe(DD) {
+         return this.listeners.add(DD), () => {
+           this.listeners.delete(DD)
```

#### 29. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L499-L501` → after: `L318-L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L318-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/326.js#L318-L336) · [Before (L499-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/326.js#L499-L501)

```diff
-       }));
-       return yO ? await yO : kO.authToken
-     }
+       }
+       load() {
+         const DD = this.now();
+         this.mocked || this.fetching || null !== this.fetchedAtMs && DD - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = DD, this.fetchRarities().then((DD => {
+           this.mocked || this.set(UD(DD))
+         }), (DD => {
+           console.error("Failed to load achievement rarities", DD)
+         })).finally((() => {
+           this.fetching = !1
+         })))
+       }
+       setMock(DD) {
+         this.mocked = !0, this.set(UD(DD))
+       }
+       set(DD) {
+         this.rarities = DD;
+ ... (3 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L503-L513` → after: `L338-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L338-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/326.js#L338-L342) · [Before (L503-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/326.js#L503-L513)

```diff
-     function By(OO) {
-       return yy(OO, (OO => {
-         if (!Hy(OO)) throw jO.create("not-registered");
-         const yO = OO.authToken;
-         return 1 === (EO = yO).requestStatus && EO.requestTime + ZO < Date.now() ? Object.assign(Object.assign({}, OO), {
-           authToken: {
-             requestStatus: 0
-           }
-         }) : OO;
-         var EO
-       }))
+     function jD() {
+       const [DD, JD] = (0, kD.useState)((() => zD.get()));
+       return (0, kD.useEffect)((() => (zD.load(), JD(zD.get()), zD.subscribe((() => {
+         JD(zD.get())
+       })))), []), DD
```

#### 31. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L516-L529` → after: `L346-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L346-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/326.js#L346-L374) · [Before (L516-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/326.js#L516-L529)

```diff
-     function Hy(OO) {
-       return void 0 !== OO && 2 === OO.registrationStatus
-     }
-     async function Qy(OO) {
-       let yO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-       const EO = OO;
-       await async function(OO) {
-         const {
-           registrationPromise: yO
-         } = await Ey(OO);
-         yO && await yO
-       }(EO);
-       return (await dy(EO, yO)).token
-     }
+     function eD() {
+       const DD = (0, kD.useContext)(tD),
+         {
+           gameState: JD
+         } = (0, uD.p)(["gameState"]),
+         {
+           hasRecord: FD
+         } = pD();
+       return null !== DD && void 0 !== DD ? DD : "inGame" === JD && FD
+     }
+   },
+   44647: (DD, JD, FD) => {
+     FD.d(JD, {
+       b: () => jD,
+       e: () => hD,
+       i: () => SD,
+ ... (13 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L531-L534` → after: `L376-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L376-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/326.js#L376-L387) · [Before (L531-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/326.js#L531-L534)

```diff
-     function hy(OO) {
-       return jO.create("missing-app-config-values", {
-         valueName: OO
-       })
+     function jD(DD, JD) {
+       const FD = DD - JD;
+       return FD <= 0 ? null : FD >= zD ? {
+         unit: "days",
+         count: Math.floor(FD / zD)
+       } : FD >= pD ? {
+         unit: "hours",
+         count: Math.floor(FD / pD)
+       } : {
+         unit: "minutes",
+         count: Math.max(1, Math.floor(FD / uD))
+       }
```

#### 33. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L595-L601` → after: `L391-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L391-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/326.js#L391-L394) · [Before (L595-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/326.js#L595-L601)

```diff
-       if (!OO.startsWith(by)) {
-         const yO = Ry.create("invalid-gtag-resource", {
-           gtagURL: OO
-         });
-         return Dy.warn(yO.message), ""
-       }
-       return OO
+       let {
+         retiresAt: JD
+       } = DD;
+       return void 0 === JD ? null : Date.parse(JD)
```

#### 34. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L605` → after: `L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/326.js#L398) · [Before (L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/326.js#L605)

```diff
-       return Promise.all(OO.map((OO => OO.catch((OO => OO)))))
+       return DD.hidesCountdown ? null : tD(DD)
```

#### 35. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L609-L617` → after: `L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/326.js#L402) · [Before (L609-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/326.js#L609-L617)

```diff
-       const EO = function(OO, yO) {
-           let EO;
-           return window.trustedTypes && (EO = window.trustedTypes.createPolicy(OO, yO)), EO
-         }("firebase-js-sdk-policy", {
-           createScriptURL: Ky
-         }),
-         kO = document.createElement("script"),
-         LO = `${by}?l=${OO}&id=${yO}`;
-       kO.src = EO ? null === EO || void 0 === EO ? void 0 : EO.createScriptURL(LO) : LO, kO.async = !0, document.head.appendChild(kO)
+       return (0, sD.Z)(DD, JD) ? null : eD(DD)
```

#### 36. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L620-L675` → after: `L405-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L405-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/326.js#L405-L409) · [Before (L620-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/326.js#L620-L675)

```diff
-     function fy(OO, yO, EO, kO) {
-       return async function(LO) {
-         try {
-           for (var zO = arguments.length, nO = new Array(zO > 1 ? zO - 1 : 0), dO = 1; dO < zO; dO++) nO[dO - 1] = arguments[dO];
-           if ("event" === LO) {
-             const [kO, LO] = nO;
-             await async function(OO, yO, EO, kO, LO) {
-               try {
-                 let zO = [];
-                 if (LO && LO.send_to) {
-                   let OO = LO.send_to;
-                   Array.isArray(OO) || (OO = [OO]);
-                   const kO = await cy(EO);
-                   for (const EO of OO) {
-                     const OO = kO.find((OO => OO.measurementId === EO)),
-                       LO = OO && yO[OO.appId];
- ... (40 more removed lines; see GitHub link above)
+     function hD(DD, JD) {
+       let FD = null;
+       for (const kD of DD.tiers) {
+         const DD = null === kD.unlockedAt ? yD(kD.definition, JD) : null;
+         null !== DD && (null === FD || DD < FD) && (FD = DD)
```

#### 37. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L696-L699` → after: `L415-L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L415-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/326.js#L415-L419) · [Before (L696-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/326.js#L696-L699)

```diff
-       return new Headers({
-         Accept: "application/json",
-         "x-goog-api-key": OO
-       })
+       const JD = Object.values(DD.achievements).map((DD => {
+         var JD;
+         return null !== (JD = eD(DD)) && void 0 !== JD ? JD : Number.NaN
+       }));
+       return JD.length > 0 && !Number.isNaN(JD[0]) && JD.every((DD => DD === JD[0])) ? JD[0] : null
```

#### 38. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L701-L728` → after: `L421-L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L421-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/326.js#L421-L425) · [Before (L701-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/326.js#L701-L728)

```diff
-     async function vy(OO) {
-       let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Gy,
-         EO = arguments.length > 2 ? arguments[2] : void 0;
-       const {
-         appId: kO,
-         apiKey: LO,
-         measurementId: zO
-       } = OO.options;
-       if (!kO) throw Ry.create("no-app-id");
-       if (!LO) {
-         if (zO) return {
-           measurementId: zO,
-           appId: kO
-         };
-         throw Ry.create("no-api-key")
-       }
- ... (12 more removed lines; see GitHub link above)
+ 
+     function GD(DD) {
+       if (void 0 === DD.retiresAt) return null;
+       const JD = void 0 === DD.addedAt ? Number.NEGATIVE_INFINITY : Date.parse(DD.addedAt);
+       return Math.max(JD, Date.parse(DD.retiresAt) - zD)
```

#### 39. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L730` → after: `L427-L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L427-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/326.js#L427-L428) · [Before (L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/326.js#L730)

```diff
-     async function Jy(OO, yO, EO) {
+ 
+     function BD(DD, JD, FD, kD) {
```

#### 40. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L732-L738` → after: `L430-L431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L430-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/326.js#L430-L431) · [Before (L732-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/326.js#L732-L738)

```diff
-         throttleEndTimeMillis: kO,
-         backoffCount: LO
-       } = yO, nO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Gy;
-       var dO;
-       const {
-         appId: BO,
-         measurementId: HO
+         definition: UD,
+         unlockedAt: dD
```

#### 41. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L740-L803` → after: `L433-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L433-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/326.js#L433-L440) · [Before (L740-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/326.js#L740-L803)

```diff
-       try {
-         await
-         function(OO, yO) {
-           return new Promise(((EO, kO) => {
-             const LO = Math.max(yO - Date.now(), 0),
-               zO = setTimeout(EO, LO);
-             OO.addEventListener((() => {
-               clearTimeout(zO), kO(Ry.create("fetch-throttle", {
-                 throttleEndTimeMillis: yO
-               }))
-             }))
-           }))
-         }(EO, kO)
-       } catch (QO) {
-         if (HO) return Dy.warn(`Timed out fetching this Firebase app's measurement ID from the server. Falling back to the measurement ID ${HO} provided in the "measurementId" field in the local Firebase config. [${null===QO||void 0===QO?void 0:QO.message}]`), {
-           appId: BO,
- ... (48 more removed lines; see GitHub link above)
+       const uD = null === dD ? yD(UD, kD) : null,
+         pD = null === uD ? null : jD(uD, kD);
+       if (null !== pD) return (0, xD.n)(DD, JD, pD);
+       if (!(0, sD.Z)(UD, kD)) return null;
+       const zD = GD(UD);
+       return null === zD ? DD("achievements:limitedTime") : DD("achievements:limitedTimeOn", {
+         date: (0, xD.f)(JD, zD)
+       })
```

#### 42. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L805-L813` → after: `L442-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L442-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/326.js#L442-L460) · [Before (L805-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/326.js#L805-L813)

```diff
-     class py {
-       constructor() {
-         this.listeners = []
-       }
-       addEventListener(OO) {
-         this.listeners.push(OO)
-       }
-       abort() {
-         this.listeners.forEach((OO => OO()))
+ 
+     function LD(DD, JD, FD) {
+       const kD = Object.keys(JD.achievements).filter((DD => (0, sD.Z)(JD.achievements[DD], FD))).map((FD => (0, dD.k)(DD, JD, FD))).filter((DD => null !== DD.unlockedAt)),
+         xD = Object.keys(JD.counters).map((DD => ({
+           counter: DD,
+           ids: (0, sD.J)(JD, DD)
+         })));
+       return (0, UD.g)(kD, xD)
+     }
+ 
+     function SD(DD, JD) {
+       const FD = [],
+         kD = [];
+       for (const sD of DD.shown.sets) {
+         const xD = LD(DD, sD, JD);
+         0 !== xD.length && ((0, UD.E)(sD, JD) ? FD.push(...xD) : kD.push({
+ ... (3 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L819-L820` → after: `L469-L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L469-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/326.js#L469-L507) · [Before (L819-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/326.js#L819-L820)

```diff
-       jy = OO
-     }
+       const [JD, FD] = (0, kD.useState)(Date.now);
+       let UD = Number.POSITIVE_INFINITY;
+       for (const kD of DD)
+         for (const DD of Object.values(kD.achievements)) {
+           const FD = (0, sD.Z)(DD, JD) ? null : tD(DD);
+           UD = Math.min(UD, null !== FD && void 0 !== FD ? FD : Number.POSITIVE_INFINITY)
+         }
+       return (0, kD.useEffect)((() => {
+         if (UD === Number.POSITIVE_INFINITY) return;
+         const DD = setTimeout((() => {
+           FD(Date.now())
+         }), Math.min(uD, UD - JD));
+         return () => {
+           clearTimeout(DD)
+         }
+       }), [JD, UD]), JD
+ ... (23 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L823` → after: `L510-L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L510-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/326.js#L510-L521) · [Before (L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/326.js#L823)

```diff
-       my = OO
+       let JD = zD.get(DD);
+       if (!JD) {
+         JD = new Map;
+         for (const FD of (0, sD.P)(DD)) FD.ids.forEach(((DD, kD) => {
+           JD.set(DD, {
+             index: kD + 1,
+             count: FD.ids.length
+           })
+         }));
+         zD.set(DD, JD)
+       }
+       return JD
```

#### 45. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L825` → after: `L523-L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L523-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/326.js#L523-L524) · [Before (L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/326.js#L825)

```diff
-     async function iy(OO, yO, EO, kO, LO, nO, dO) {
+ 
+     function tD(DD, JD) {
```

#### 46. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L827-L859` → after: `L526-L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L526-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/326.js#L526-L527) · [Before (L827-L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/326.js#L827-L859)

```diff
-       const HO = vy(OO);
-       HO.then((yO => {
-         EO[yO.measurementId] = yO.appId, OO.options.measurementId && yO.measurementId !== OO.options.measurementId && Dy.warn(`The measurement ID in the local Firebase config (${OO.options.measurementId}) does not match the measurement ID fetched from the server (${yO.measurement … [truncated]
-       })).catch((OO => Dy.error(OO))), yO.push(HO);
-       const QO = async function() {
-         if (!(0, zO.W)()) return Dy.warn(Ry.create("indexeddb-unavailable", {
-           errorInfo: "IndexedDB is not available in this environment."
-         }).message), !1;
-         try {
-           await (0, zO.jb)()
-         } catch (OO) {
-           return Dy.warn(Ry.create("indexeddb-unavailable", {
-             errorInfo: null === OO || void 0 === OO ? void 0 : OO.toString()
-           }).message), !1
-         }
-         return !0
- ... (17 more removed lines; see GitHub link above)
+       const kD = null === (FD = JD.progress) || void 0 === FD ? void 0 : FD.counter;
+       return DD.scope === sD.W && void 0 !== kD && sD.A.includes(kD)
```

#### 47. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L868-L870` → after: `L530-L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L530-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/326.js#L530-L564) · [Before (L868-L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/326.js#L868-L870)

```diff
-     function ay(OO) {
-       if (Xy) throw Ry.create("already-initialized");
-       OO.dataLayerName && (Iy = OO.dataLayerName), OO.gtagName && (Yy = OO.gtagName)
+     function eD(DD, JD, FD) {
+       var dD, uD, pD, zD;
+       const eD = JD.achievements[FD],
+         yD = (0, UD.f)(JD.scope, FD),
+         hD = Object.hasOwn(DD.unlocks, yD) ? DD.unlocks[yD] : null,
+         rD = null !== hD && !Object.hasOwn(DD.claims, yD),
+         GD = null !== (dD = null === (uD = eD.progress) || void 0 === uD ? void 0 : uD.target) && void 0 !== dD ? dD : 0,
+         BD = eD.progress && (0, UD.f)(JD.scope, eD.progress.counter),
+         LD = BD && Object.hasOwn(DD.counters, BD) ? DD.counters[BD] : 0,
+         SD = void 0 !== DD.otherPlayer,
+         fD = !SD && null === hD && void 0 !== eD.progress && GD > 1;
+       return {
+         key: yD,
+         scope: JD.scope,
+         id: FD,
+         definition: eD,
+ ... (19 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L874-L881` → after: `L568-L589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L568-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/326.js#L568-L589) · [Before (L874-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/326.js#L874-L881)

```diff
-       ! function() {
-         const OO = [];
-         if ((0, zO.Q)() && OO.push("This is a browser extension environment."), (0, zO.m)() || OO.push("Cookies are not available."), OO.length > 0) {
-           const yO = OO.map(((OO, yO) => `(${yO+1}) ${OO}`)).join(" "),
-             EO = Ry.create("invalid-analytics-context", {
-               errorInfo: yO
-             });
-           Dy.warn(EO.message)
+       var sD, UD;
+       const pD = (0, kD.e)();
+       for (const kD of JD.achUnlocked) pD[kD] = 0;
+       return {
+         hasRecord: !0,
+         releasedScopes: FD,
+         shown: (0, dD.d)(xD.f, FD).shown,
+         scopes: [],
+         rewardScopes: [],
+         unlocks: pD,
+         claims: pD,
+         counters: (0, kD.e)(),
+         xp: null !== (sD = DD.achXp) && void 0 !== sD ? sD : 0,
+         level: (0, uD.j)(null !== (UD = DD.achXp) && void 0 !== UD ? UD : 0),
+         unclaimed: [],
+         claimable: [],
+ ... (6 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L917-L921` → after: `L594-L596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L594-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/326.js#L594-L596) · [Before (L917-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/326.js#L917-L921)

```diff
-     function Py() {
-       let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, kO.N)();
-       OO = (0, zO.J)(OO);
-       const yO = (0, kO.x)(OO, wy);
-       return yO.isInitialized() ? yO.getImmediate() : ry(OO)
+     function hD(DD, JD) {
+       var FD, sD, UD;
+       return null !== (FD = (0, kD.b)(null !== (sD = null === (UD = DD.otherPlayer) || void 0 === UD ? void 0 : UD.secrets) && void 0 !== sD ? sD : {}, JD)) && void 0 !== FD ? FD : 0
```

#### 50. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L925-L930` → after: `L600-L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L600-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/326.js#L600-L606) · [Before (L925-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/326.js#L925-L930)

```diff
-       let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const EO = (0, kO.x)(OO, wy);
-       if (EO.isInitialized()) {
-         const OO = EO.getImmediate();
-         if ((0, zO.A)(yO, EO.getOptions())) return OO;
-         throw Ry.create("already-initialized")
+       const JD = new Map;
+       for (const {
+           definition: kD
+         }
+         of DD) {
+         var FD;
+         if (kD.hint) JD.set(kD.hint, (null !== (FD = JD.get(kD.hint)) && void 0 !== FD ? FD : 0) + 1)
```

#### 51. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L932-L934` → after: `L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/326.js#L608) · [Before (L932-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/326.js#L932-L934)

```diff
-       return EO.initialize({
-         options: yO
-       })
+       return [...JD]
```

#### 52. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L936-L944` → after: `L610-L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L610-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/326.js#L610-L614) · [Before (L936-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/326.js#L936-L944)

```diff
-     async function Wy() {
-       if ((0, zO.Q)()) return !1;
-       if (!(0, zO.m)()) return !1;
-       if (!(0, zO.W)()) return !1;
-       try {
-         return await (0, zO.jb)()
-       } catch (OO) {
-         return !1
-       }
+ 
+     function GD(DD, JD) {
+       const FD = (0, UD.j)(JD),
+         kD = FD && DD.shown.getAchievementSet(FD.scope);
+       return kD && Object.hasOwn(kD.achievements, FD.name) ? eD(DD, kD, FD.name) : null
```

#### 53. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L947-L956` → after: `L617-L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L617-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/326.js#L617-L618) · [Before (L947-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/326.js#L947-L956)

```diff
-     function Ay(OO, yO, EO) {
-       OO = (0, zO.J)(OO), async function(OO, yO, EO, kO) {
-         if (kO && kO.global) return OO("set", {
-           screen_name: EO
-         }), Promise.resolve();
-         OO("config", await yO, {
-           update: !0,
-           screen_name: EO
-         })
-       }(Ny, Ty[OO.app.options.appId], yO, EO).catch((OO => Dy.error(OO)))
+     function BD(DD, JD) {
+       return (0, pD.e)(JD) || Object.hasOwn(DD.unlocks, JD)
```

#### 54. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L958-L966` → after: `L620-L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L620-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/326.js#L620-L623) · [Before (L958-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/326.js#L958-L966)

```diff
-     async function ey(OO) {
-       return OO = (0, zO.J)(OO), async function(OO, yO) {
-         const EO = await yO;
-         return new Promise(((yO, kO) => {
-           OO("get", EO, "client_id", (OO => {
-             OO || kO(Ry.create("no-client-id")), yO(OO)
-           }))
-         }))
-       }(Ny, Ty[OO.app.options.appId])
+ 
+     function LD(DD, JD) {
+       let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
+       return Object.keys(JD.achievements).map((FD => eD(DD, JD, FD))).filter((JD => BD(DD, JD.key) && (!(0, sD.Z)(JD.definition, FD) || null !== JD.unlockedAt)))
```

#### 55. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L969-L978` → after: `L626-L651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L626-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/326.js#L626-L651) · [Before (L969-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/326.js#L969-L978)

```diff
-     function Sy(OO, yO, EO) {
-       OO = (0, zO.J)(OO), async function(OO, yO, EO, kO) {
-         if (kO && kO.global) return OO("set", {
-           user_id: EO
-         }), Promise.resolve();
-         OO("config", await yO, {
-           update: !0,
-           user_id: EO
-         })
-       }(Ny, Ty[OO.app.options.appId], yO, EO).catch((OO => Dy.error(OO)))
+     function SD(DD, JD) {
+       let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now(),
+         kD = 0,
+         xD = 0,
+         dD = 0;
+       const uD = [];
+       for (const pD of (0, sD.S)(JD, FD)) {
+         const FD = (0, UD.f)(JD.scope, pD);
+         if (!BD(DD, FD)) continue;
+         uD.push(pD);
+         const zD = (0, sD.Q)(JD.achievements[pD]);
+         dD += zD, Object.hasOwn(DD.unlocks, FD) && (kD++, xD += Object.hasOwn(DD.claims, FD) ? zD : 0)
+       }
+       return kD = Math.min(uD.length, kD + hD(DD, JD.scope)), {
+         scope: JD.scope,
+         unlocked: kD,
+ ... (10 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L981-L992` → after: `L654-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L654-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/326.js#L654-L659) · [Before (L981-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/326.js#L981-L992)

```diff
-     function My(OO, yO, EO) {
-       OO = (0, zO.J)(OO), async function(OO, yO, EO, kO) {
-         if (kO && kO.global) {
-           const yO = {};
-           for (const OO of Object.keys(EO)) yO[`user_properties.${OO}`] = EO[OO];
-           return OO("set", yO), Promise.resolve()
-         }
-         OO("config", await yO, {
-           update: !0,
-           user_properties: EO
-         })
-       }(Ny, Ty[OO.app.options.appId], yO, EO).catch((OO => Dy.error(OO)))
+     function fD(DD) {
+       return null === DD.progress ? 0 : DD.progress.value / DD.progress.target
+     }
+ 
+     function nD(DD) {
+       return null === DD.unlockedAt && !DD.hidden && !(0, sD.Z)(DD.definition) && null !== DD.progress && DD.progress.value > 0
```

#### 57. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L996-L999` → after: `L663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/326.js#L663) · [Before (L996-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/326.js#L996-L999)

```diff
-       OO = (0, zO.J)(OO), async function(OO, yO) {
-         const EO = await OO;
-         window[`ga-disable-${EO}`] = !yO
-       }(Ty[OO.app.options.appId], yO).catch((OO => Dy.error(OO)))
+       return fD(JD) - fD(DD) || DD.xp - JD.xp
```

#### 58. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1003` → after: `L674-L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L674-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/326.js#L674-L678) · [Before (L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/326.js#L1003)

```diff
-       Ny ? Ny("set", OO) : oy(OO)
+       let JD = DD,
+         FD = "";
+       for (const [kD, sD] of ID)
+         for (; JD >= kD;) FD += sD, JD -= kD;
+       return FD
```

#### 59. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1006-L1015` → after: `L691-L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L691-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/326.js#L691-L692) · [Before (L1006-L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/326.js#L1006-L1015)

```diff
-     function EE(OO, yO, EO, kO) {
-       OO = (0, zO.J)(OO), async function(OO, yO, EO, kO, LO) {
-         if (LO && LO.global) OO("event", EO, kO);
-         else {
-           const LO = await yO;
-           OO("event", EO, Object.assign(Object.assign({}, kO), {
-             send_to: LO
-           }))
-         }
-       }(Ny, Ty[OO.app.options.appId], yO, EO, kO).catch((OO => Dy.error(OO)))
+     function xD(DD) {
+       return "object" === typeof DD && null !== DD && !Array.isArray(DD)
```

#### 60. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1019` → after: `L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/326.js#L696) · [Before (L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/326.js#L1019)

```diff
-       Ny ? Ny("consent", "update", OO) : sy(OO)
+       return xD(DD) && UD.includes(DD.achKind) ? DD : (console.warn("Ignored a malformed achievements message"), null)
```

#### 61. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1021-L1040` → after: `L698-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L698-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/326.js#L698-L699) · [Before (L1021-L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/326.js#L1021-L1040)

```diff
-     const LE = "@firebase/analytics",
-       zE = "0.10.0";
-     (0, kO.B)(new nO.g(wy, ((OO, yO) => {
-       let {
-         options: EO
-       } = yO;
-       return Cy(OO.getProvider("app").getImmediate(), OO.getProvider("installations-internal").getImmediate(), EO)
-     }), "PUBLIC")), (0, kO.B)(new nO.g("analytics-internal", (function(OO) {
-       try {
-         const yO = OO.getProvider(wy).getImmediate();
-         return {
-           logEvent: (OO, EO, kO) => EE(yO, OO, EO, kO)
-         }
-       } catch (yO) {
-         throw Ry.create("interop-component-reg-failed", {
-           reason: yO
- ... (4 more removed lines; see GitHub link above)
+   },
+   44679: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/327.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/327.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042)

#### 1. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L5-L4026` → after: `L4-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L4-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/327.js#L4-L62) · [Before (L5-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/327.js#L5-L4026)

```diff
-     42772: (OO, yO, EO) => {
-         EO.r(yO), EO.d(yO, {
-           ActionCodeOperation: () => VO,
-           ActionCodeURL: () => ey,
-           AuthCredential: () => qy,
-           AuthErrorCodes: () => DO,
-           EmailAuthCredential: () => Cy,
-           EmailAuthProvider: () => My,
-           FacebookAuthProvider: () => kE,
-           FactorId: () => BO,
-           GithubAuthProvider: () => zE,
-           GoogleAuthProvider: () => LE,
-           OAuthCredential: () => ry,
-           OAuthProvider: () => EE,
-           OperationType: () => hO,
-           PhoneAuthCredential: () => Ay,
- ... (4006 more removed lines; see GitHub link above)
+   42478: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       default: () => rD
+     });
+     FD(42475);
+     var kD = FD(66),
+       sD = FD(1976),
+       UD = FD(1447),
+       xD = FD(1748),
+       dD = FD(1442),
+       uD = FD(7034),
+       pD = FD(1942),
+       zD = FD(1530);
+     let jD;
+ 
+     function tD() {
+ ... (43 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/328.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/328.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81)

#### 1. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L4-L21` → after: `L4-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L4-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/328.js#L4-L374) · [Before (L4-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/328.js#L4-L21)

```diff
-   42776: (OO, yO, EO) => {
-     EO.r(yO), EO.d(yO, {
-       VenatusHashedEmailId: () => hO,
-       hashEmailForVenatus: () => QO,
-       normaliseEmailForVenatus: () => HO,
-       startVenatusHashedEmailId: () => VO
-     });
-     var kO = EO(993),
-       LO = EO(1118),
-       zO = EO(1603),
-       nO = EO(5745),
-       dO = EO(24),
-       BO = EO(1286);
- 
-     function HO(OO) {
-       const yO = OO.trim().toLowerCase(),
- ... (2 more removed lines; see GitHub link above)
+   42601: (DD, JD, FD) => {
+     FD.d(JD, {
+       d: () => pD
+     });
+     var kD = FD(7014);
+     const sD = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"];
+ 
+     function UD(DD) {
+       return new Promise(((JD, FD) => {
+         DD.onsuccess = () => {
+           JD(DD.result)
+         }, DD.onerror = () => {
+           FD(DD.error)
+         }
+       }))
+     }
+ ... (355 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L24-L25` → after: `L377-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L377-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/328.js#L377-L385) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/328.js#L24-L25)

```diff
-       const yO = await crypto.subtle.digest("SHA-256", (new TextEncoder).encode(HO(OO)));
-       return (0, nO.j)(new Uint8Array(yO))
+       var JD, FD;
+       if (DD.ok) return null;
+       let kD;
+       try {
+         kD = await DD.text()
+       } catch (sD) {
+         return console.warn("Session replay couldn't read storage's error answer", sD), null
+       }
+       return null !== (JD = null === (FD = /<Code>([^<]+)<\/Code>/.exec(kD)) || void 0 === FD ? void 0 : FD[1]) && void 0 !== JD ? JD : null
```

#### 3. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L28-L42` → after: `L388-L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L388-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/328.js#L388-L488) · [Before (L28-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/328.js#L28-L42)

```diff
-       constructor(OO, yO, EO) {
-         this.firebaseSdk = OO, this.setHashedEmail = yO, this.clearHashedEmail = EO, this.sentHash = null, this.latestUpdate = 0
-       }
-       async onLogin(OO) {
-         const yO = ++this.latestUpdate,
-           EO = (0, kO.f)(LO.o, OO) ? await this.emailOf(OO) : null,
-           zO = null === EO ? null : await QO(EO);
-         yO === this.latestUpdate && zO !== this.sentHash && (this.sentHash = zO, null === zO ? this.clearHashedEmail() : this.setHashedEmail(zO))
-       }
-       async emailOf(OO) {
-         var yO, EO;
-         const kO = null !== (yO = await (null === (EO = await this.firebaseSdk()) || void 0 === EO ? void 0 : EO.getCurrentUserEmail(OO))) && void 0 !== yO ? yO : null;
-         return null === kO && console.warn(`AD: The ${OO} login has no email to hash for Venatus`), kO
-       }
-     }
+       constructor(DD) {
+         var JD;
+         let FD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         this.segmentUploadUrl = DD, this.deadline = void 0, this.relay = void 0, this.deadline = FD.deadline, this.relay = null !== (JD = FD.relay) && void 0 !== JD ? JD : null
+       }
+       requestPutUrl(DD) {
+         return this.presign(DD)
+       }
+       requestPostTargets(DD) {
+         return this.presign(DD)
+       }
+       async presign(DD) {
+         const JD = await fetch(this.segmentUploadUrl, {
+           method: "POST",
+           headers: {
+             "Content-Type": "application/json"
+ ... (85 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L45-L57` → after: `L491-L723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L491-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/328.js#L491-L723) · [Before (L45-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/328.js#L45-L57)

```diff
-       const OO = new hO((() => zO.bloxdSdkManager.firebase()), (OO => {
-           window.__VM.push(((yO, EO) => {
-             EO.Instances.userIdentityManager.setUserHashedUserEmail(OO), console.log("AD: Gave Venatus the hashed email ID", OO)
-           }))
-         }), (() => {
-           window.__VM.push(((OO, yO) => {
-             yO.Instances.userIdentityManager.clear(), console.log("AD: Cleared Venatus's hashed email ID")
-           }))
-         })),
-         yO = yO => {
-           OO.onLogin(yO.type).catch((OO => {
-             console.error("AD: Failed to give Venatus the hashed email ID:", OO)
-           }))
+       return sD()('(()=>{var DD={13:(DD,JD,FD)=>{function kD(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function sD(DD){return DD instanceof Uint8Array&&(!kD()||!Buffer.isBuffer(DD))}function UD(DD){return DD  … [truncated]
+     }
+     class xD {
+       constructor() {
+         let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
+         this.quietMs = DD, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
+       }
+       pack(DD) {
+         return new Promise(((JD, FD) => {
+           var kD;
+           const sD = null !== (kD = this.worker) && void 0 !== kD ? kD : this.start();
+           if (null === sD) return void FD(this.failure);
+           const UD = this.nextId++;
+           this.waiting.set(UD, {
+             resolve: JD,
+             reject: FD
+ ... (217 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L59-L61` → after: `L725-L821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L725-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/328.js#L725-L821) · [Before (L59-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/328.js#L59-L61)

```diff
-         EO = BO.userContextManager.peekCurrentUserContext();
-       null !== EO && yO(EO), dO.l.subscribe("userContextUpdated", yO)
-     }
+         creatorGrants: []
+       }), zD = (0, kD.f)(JSON.stringify(pD())), jD = [];
+       let tD = {
+           request: pD(),
+           items: []
+         },
+         eD = zD;
+       const yD = (DD, JD) => {
+           var FD;
+           return "domSegments" === JD ? null !== (FD = DD.manifest.domSegments) && void 0 !== FD ? FD : [] : "creatorGrants" === JD ? DD.creatorGrants : DD.manifest[JD]
+         },
+         hD = (DD, JD, FD) => FD + (DD.length > 0 ? 1 : "domSegments" === JD.list ? xD : 0);
+       for (const sD of JD) {
+         const DD = (0, kD.f)(JSON.stringify(sD.value));
+         let JD = yD(tD.request, sD.list);
+         tD.items.length > 0 && (eD + hD(JD, sD, DD) > FD || JD.length >= UD) && (jD.push(tD), tD = {
+ ... (81 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/329.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/329.js` (57 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab)

#### 1. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/329.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/329.js#L4)

```diff
-   42791: (OO, yO, EO) => {
+   43995: (DD, JD, FD) => {
```

#### 2. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L6-L24` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/329.js#L6-L8) · [Before (L6-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/329.js#L6-L24)

```diff
-       $c: () => wO,
-       $e: () => IE,
-       Ae: () => CE,
-       Bf: () => ME,
-       C: () => JO,
-       Cb: () => dy,
-       Cd: () => QO,
-       Dc: () => vO,
-       Dd: () => by,
-       Df: () => yk,
-       Eb: () => LO,
-       Ee: () => oE,
-       Ef: () => kk,
-       Fd: () => Cy,
-       Fe: () => lE,
-       G: () => mO,
- ... (3 more removed lines; see GitHub link above)
+       A: () => mD,
+       D: () => YD,
+       F: () => ED,
```

#### 3. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L26-L81` → after: `L10-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L10-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/329.js#L10-L17) · [Before (L26-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/329.js#L26-L81)

```diff
-       Ic: () => By,
-       Ie: () => iE,
-       If: () => FE,
-       Jb: () => Uy,
-       Jc: () => Ey,
-       Jd: () => NO,
-       Kb: () => AO,
-       L: () => Yy,
-       Lc: () => ZO,
-       Me: () => eE,
-       Mf: () => bE,
-       Nc: () => KO,
-       Nd: () => Vy,
-       O: () => tO,
-       Ob: () => OE,
-       Od: () => Wy,
- ... (40 more removed lines; see GitHub link above)
+       M: () => RD,
+       N: () => iD,
+       P: () => ND,
+       S: () => MD,
+       T: () => TD,
+       X: () => OD,
+       _: () => lD,
+       ab: () => KD,
```

#### 4. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L83-L106` → after: `L19-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L19-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/329.js#L19-L20) · [Before (L83-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/329.js#L83-L106)

```diff
-       ec: () => sO,
-       ee: () => BE,
-       ef: () => GE,
-       gb: () => qO,
-       gc: () => zy,
-       ge: () => Lk,
-       hc: () => UO,
-       hd: () => zE,
-       hf: () => pE,
-       hg: () => KE,
-       i: () => uO,
-       id: () => nE,
-       if: () => ZE,
-       jc: () => RO,
-       k: () => HE,
-       kb: () => kE,
- ... (8 more removed lines; see GitHub link above)
+       h: () => oD,
+       l: () => VD,
```

#### 5. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L108-L117` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/329.js#L22) · [Before (L108-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/329.js#L108-L117)

```diff
-       nb: () => LE,
-       ne: () => cE,
-       o: () => dO,
-       oc: () => ay,
-       pc: () => IO,
-       pd: () => oO,
-       pf: () => JE,
-       pg: () => UE,
-       qb: () => xO,
-       qe: () => XE,
+       p: () => bD,
```

#### 6. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L131-L143` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/329.js#L25) · [Before (L131-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/329.js#L131-L143)

```diff
-       vc: () => ky,
-       vd: () => lO,
-       wb: () => yE,
-       we: () => rE,
-       wf: () => Ok,
-       x: () => VO,
-       xg: () => gE,
-       yb: () => ty,
-       yd: () => gy,
-       yf: () => Ek,
-       z: () => Ly,
-       zc: () => hy,
-       zd: () => BO
+       w: () => HD
```

#### 7. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L145-L801` → after: `L27-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L27-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/329.js#L27-L65) · [Before (L145-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/329.js#L145-L801)

```diff
-     const kO = -2147483648,
-       LO = 12,
-       zO = 12,
-       nO = 4095,
-       dO = {
-         Lifeform: 1,
-         Throwable: 2,
-         Mesh: 3,
-         Audio: 4,
-         Item: 5
-       },
-       BO = {
-         Alive: 1,
-         Crouching: 2,
-         OnGround: 4,
-         InFluid: 8,
- ... (641 more removed lines; see GitHub link above)
+     var kD = FD(1812),
+       sD = FD(22),
+       UD = FD(1564),
+       xD = FD(4121),
+       dD = FD(7563),
+       uD = FD(7532),
+       pD = FD(6197);
+     let zD, jD = !1,
+       tD = !1,
+       eD = !1,
+       yD = !1;
+     const hD = 1300,
+       rD = 3e3;
+     let GD = 0,
+       BD = !1,
+       LD = !1,
+ ... (23 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L803-L857` → after: `L67-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L67-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/329.js#L67-L72) · [Before (L803-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/329.js#L803-L857)

```diff
-     function BE(OO, yO, EO, kO, LO) {
-       var zO, nO, dO, BO, HO, QO, hO, VO, tO, gO, wO, bO, DO, UO, RO, KO, cO, FO, fO, GO, ZO, vO, JO, pO, mO;
-       switch (OO) {
-         case 32:
-           return 4 === kO && (null === (zO = LO.tickEnd) || void 0 === zO || zO.call(LO, Dy.xh(yO, EO)), !0);
-         case 33:
-           return 12 === kO && (null === (nO = LO.entitySpawned) || void 0 === nO || nO.call(LO, Uy.serverId(yO, EO), Uy.index(yO, EO), Uy.kind(yO, EO)), !0);
-         case 34:
-           return 12 === kO && (null === (dO = LO.entityDespawned) || void 0 === dO || dO.call(LO, Uy.serverId(yO, EO), Uy.index(yO, EO), Uy.kind(yO, EO)), !0);
-         case 39:
-           return !(kO < 20) && (null === (BO = LO.changeBlockFail) || void 0 === BO || BO.call(LO, Ry.pos(yO, EO, 0), Ry.pos(yO, EO, 1), Ry.pos(yO, EO, 2), Ry.actual(yO, EO), Ry.dataLen(yO, EO), EO + 20, kO - 20), !0);
-         case 46:
-           return 0 === kO && (null === (HO = LO.changeBlockFailEnd) || void 0 === HO || HO.call(LO), !0);
-         case 48:
-           return 20 === kO && (null === (QO = LO.inventoryEvent) || void 0 === QO || QO.call(LO, Ky.what(yO, EO), Ky.value(yO, EO), Ky.pos(yO, EO, 0), Ky.pos(yO, EO, 1), Ky.pos(yO, EO, 2), Ky.block(yO, EO)), !0);
-         case 49:
- ... (39 more removed lines; see GitHub link above)
+     function iD(DD) {
+       let JD = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+       if (DD !== ID) {
+         ID = DD;
+         for (const DD of [...CD]) DD(ID);
+         JD && lD()
```

#### 9. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L917` → after: `L77-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L77-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/329.js#L77-L79) · [Before (L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/329.js#L917)

```diff
-       return QE.buffer !== OO.buffer && (QE = new Uint8Array(OO.buffer)), QE
+       return CD.add(DD), () => {
+         CD.delete(DD)
+       }
```

#### 10. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L920-L923` → after: `L82-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L82-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/329.js#L82-L83) · [Before (L920-L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/329.js#L920-L923)

```diff
-     function VE(OO, yO, EO) {
-       const kO = OO.ph(66, yO, 4);
-       if (kO < 0) return !1;
-       return OO.view.setUint8(kO + 0, EO), !0
+     function KD() {
+       (0, dD.h)(xD.w.Menu, (0, UD.B)() ? 0 : xD.w.Menu)
```

#### 11. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L926-L929` → after: `L86-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L86-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/329.js#L86-L87) · [Before (L926-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/329.js#L926-L929)

```diff
-     function tE(OO, yO, EO) {
-       const kO = OO.ph(67, yO, 4);
-       if (kO < 0) return !1;
-       return OO.view.setUint32(kO + 0, EO, !0), !0
+     function ED() {
+       LD = !1, SD = 0, KD(), lD()
```

#### 12. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L932-L935` → after: `L90-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L90-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/329.js#L90-L93) · [Before (L932-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/329.js#L932-L935)

```diff
-     function gE(OO, yO, EO) {
-       const kO = OO.ph(68, yO, 4);
-       if (kO < 0) return !1;
-       return OO.view.setUint8(kO + 0, EO), !0
+     function YD(DD) {
+       return cD.add(DD), () => {
+         cD.delete(DD)
+       }
```

#### 13. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L938-L942` → after: `L96-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L96-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/329.js#L96-L98) · [Before (L938-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/329.js#L938-L942)

```diff
-     function wE(OO, yO, EO, kO) {
-       const LO = OO.ph(69, yO, 4 + kO.length);
-       if (LO < 0) return !1;
-       const zO = OO.view;
-       return zO.setUint8(LO + 0, EO), hE(zO).set(kO, zO.byteOffset + LO + 4), !0
+     function MD(DD) {
+       let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
+       tD = !1, DD !== jD && (jD = DD, yD = !1, clearTimeout(zD), eD = !jD && nD, jD ? (BD = !1, LD = !1, SD = 0) : TD() && !nD && (LD = !0), nD = !1, jD && !TD() && WD(), DJ(JD), eD && lD())
```

#### 14. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L945-L949` → after: `L101-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L101-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/329.js#L101-L102) · [Before (L945-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/329.js#L945-L949)

```diff
-     function bE(OO, yO, EO, kO, LO) {
-       const zO = OO.ph(128, yO, 4 + LO.length);
-       if (zO < 0) return !1;
-       const nO = OO.view;
-       return nO.setUint8(zO + 0, EO), nO.setUint16(zO + 2, kO, !0), hE(nO).set(LO, nO.byteOffset + zO + 4), !0
+     function ND(DD) {
+       qD = DD
```

#### 15. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L952-L955` → after: `L105-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/329.js#L105-L106) · [Before (L952-L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/329.js#L952-L955)

```diff
-     function DE(OO, yO, EO) {
-       const kO = OO.ph(131, yO, 4);
-       if (kO < 0) return !1;
-       return OO.view.setInt32(kO + 0, EO, !0), !0
+     function aD() {
+       return qD
```

#### 16. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L958-L961` → after: `L109-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L109-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/329.js#L109-L110) · [Before (L958-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/329.js#L958-L961)

```diff
-     function UE(OO, yO, EO) {
-       const kO = OO.ph(132, yO, 4);
-       if (kO < 0) return !1;
-       return OO.view.setUint32(kO + 0, EO, !0), !0
+     function RD(DD) {
+       DD !== BD && (BD = DD, DD || lD())
```

#### 17. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L964-L967` → after: `L113-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L113-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/329.js#L113-L114) · [Before (L964-L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/329.js#L964-L967)

```diff
-     function RE(OO, yO, EO) {
-       const kO = OO.ph(133, yO, 4);
-       if (kO < 0) return !1;
-       return OO.view.setUint32(kO + 0, EO, !0), !0
+     function HD() {
+       tD = !1, yD || !0 !== (0, pD.j)() || (yD = !0, clearTimeout(zD), zD = setTimeout(gD, hD))
```

#### 18. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L970-L973` → after: `L117-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/329.js#L117-L118) · [Before (L970-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/329.js#L970-L973)

```diff
-     function KE(OO, yO, EO) {
-       const kO = OO.ph(144, yO, 4);
-       if (kO < 0) return !1;
-       return OO.view.setUint8(kO + 0, EO), !0
+     function oD() {
+       return (!tD || performance.now() - GD > rD) && (tD = (0, uD.I)().lockPointer(), GD = performance.now()), tD
```

#### 19. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L976-L980` → after: `L121-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L121-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/329.js#L121-L122) · [Before (L976-L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/329.js#L976-L980)

```diff
-     function cE(OO, yO, EO, kO, LO) {
-       const zO = OO.ph(145, yO, 12);
-       if (zO < 0) return !1;
-       const nO = OO.view;
-       return nO.setInt32(zO + 0, EO, !0), nO.setInt32(zO + 4, kO, !0), nO.setInt32(zO + 8, LO, !0), !0
+     function gD() {
+       vD() && PD() && oD()
```

#### 20. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L983-L987` → after: `L125-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/329.js#L125-L126) · [Before (L983-L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/329.js#L983-L987)

```diff
-     function FE(OO, yO, EO, kO) {
-       const LO = OO.ph(256, yO, 4 + kO.length);
-       if (LO < 0) return !1;
-       const zO = OO.view;
-       return zO.setUint16(LO + 0, EO, !0), hE(zO).set(kO, zO.byteOffset + LO + 4), !0
+     function vD() {
+       return TD() && !jD && !BD && !qD && !(0, kD.j)()
```

#### 21. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L990-L993` → after: `L129-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L129-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/329.js#L129-L130) · [Before (L990-L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/329.js#L990-L993)

```diff
-     function fE(OO, yO, EO) {
-       const kO = OO.ph(258, yO, 4);
-       if (kO < 0) return !1;
-       return OO.view.setUint8(kO + 0, EO), !0
+     function PD() {
+       return eD && (!navigator.userAgent.includes("Firefox/") || Boolean(document.fullscreenElement)) || (0, pD.e)()
```

#### 22. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L996-L1003` → after: `L133-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/329.js#L133-L134) · [Before (L996-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/329.js#L996-L1003)

```diff
-     function GE(OO, yO, EO, kO, LO, zO, nO, dO, BO) {
-       const HO = OO.ph(320, yO, 48 + BO.length);
-       if (HO < 0) return !1;
-       const QO = OO.view;
-       QO.setUint32(HO + 0, EO, !0), QO.setUint16(HO + 4, kO, !0), QO.setUint16(HO + 6, LO, !0), QO.setUint32(HO + 8, zO, !0);
-       for (let hO = 0; hO < 3; hO++) QO.setFloat64(HO + 12 + 8 * hO, nO[hO], !0);
-       for (let hO = 0; hO < 3; hO++) QO.setFloat32(HO + 36 + 4 * hO, dO[hO], !0);
-       return hE(QO).set(BO, QO.byteOffset + HO + 48), !0
+     function lD() {
+       TD() ? vD() && !LD && PD() && oD() : jD && !nD && WD()
```

#### 23. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L1006-L1013` → after: `L137-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L137-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/329.js#L137-L138) · [Before (L1006-L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/329.js#L1006-L1013)

```diff
-     function ZE(OO, yO, EO, kO, LO, zO, nO, dO, BO) {
-       const HO = OO.ph(321, yO, 48 + BO.length);
-       if (HO < 0) return !1;
-       const QO = OO.view;
-       QO.setUint32(HO + 0, EO, !0), QO.setInt32(HO + 4, kO, !0), QO.setUint16(HO + 8, LO, !0), QO.setUint16(HO + 10, zO, !0);
-       for (let hO = 0; hO < 3; hO++) QO.setFloat64(HO + 12 + 8 * hO, nO[hO], !0);
-       for (let hO = 0; hO < 3; hO++) QO.setFloat32(HO + 36 + 4 * hO, dO[hO], !0);
-       return hE(QO).set(BO, QO.byteOffset + HO + 48), !0
+     function OD() {
+       LD ? (0, pD.h)() ? wD() : SD = fD : lD()
```

#### 24. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L1016-L1023` → after: `L141-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/329.js#L141-L142) · [Before (L1016-L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/329.js#L1016-L1023)

```diff
-     function vE(OO, yO, EO, kO, LO, zO, nO) {
-       const dO = OO.ph(322, yO, 44 + nO.length);
-       if (dO < 0) return !1;
-       const BO = OO.view;
-       BO.setUint32(dO + 0, EO, !0), BO.setUint32(dO + 4, kO, !0);
-       for (let HO = 0; HO < 3; HO++) BO.setFloat64(dO + 8 + 8 * HO, LO[HO], !0);
-       for (let HO = 0; HO < 3; HO++) BO.setFloat32(dO + 32 + 4 * HO, zO[HO], !0);
-       return hE(BO).set(nO, BO.byteOffset + dO + 44), !0
+     function QD() {
+       SD > 0 && 0 === --SD && wD()
```

#### 25. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L1026-L1029` → after: `L145-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L145-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/329.js#L145-L146) · [Before (L1026-L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/329.js#L1026-L1029)

```diff
-     function JE(OO, yO, EO) {
-       const kO = OO.ph(323, yO, 4);
-       if (kO < 0) return !1;
-       return OO.view.setUint32(kO + 0, EO, !0), !0
+     function XD() {
+       SD = 0
```

#### 26. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L1032-L1038` → after: `L149-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L149-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/329.js#L149-L150) · [Before (L1032-L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/329.js#L1032-L1038)

```diff
-     function pE(OO, yO, EO, kO, LO, zO) {
-       const nO = OO.ph(324, yO, 32 + zO.length);
-       if (nO < 0) return !1;
-       const dO = OO.view;
-       dO.setUint32(nO + 0, EO, !0), dO.setUint32(nO + 4, kO, !0);
-       for (let BO = 0; BO < 3; BO++) dO.setFloat64(nO + 8 + 8 * BO, LO[BO], !0);
-       return hE(dO).set(zO, dO.byteOffset + nO + 32), !0
+     function wD() {
+       vD() && !0 === (0, pD.j)() && oD()
```

#### 27. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L1041-L1042` → after: `L153-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L153-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/329.js#L153-L154) · [Before (L1041-L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/329.js#L1041-L1042)

```diff
-     function mE(OO, yO) {
-       return !(OO.ph(325, yO, 0) < 0)
+     function WD() {
+       nD = !0, (0, uD.I)().unlockPointer()
```

#### 28. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L1045-L1049` → after: `L157-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L157-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/329.js#L157-L160) · [Before (L1045-L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/329.js#L1045-L1049)

```diff
-     function jE(OO, yO, EO, kO, LO, zO) {
-       const nO = OO.ph(384, yO, 16);
-       if (nO < 0) return !1;
-       const dO = OO.view;
-       return dO.setUint32(nO + 0, EO, !0), dO.setUint32(nO + 4, kO, !0), dO.setFloat32(nO + 8, LO, !0), dO.setFloat32(nO + 12, zO, !0), !0
+     function AD() {
+       tD = !1, eD = !1, yD = !1, clearTimeout(zD), BD = !1, qD = !1, LD = !1, SD = 0, nD = !1;
+       const DD = jD;
+       jD = !1, DD && DJ(performance.now())
```

#### 29. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L1052-L1058` → after: `L163-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L163-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/329.js#L163-L165) · [Before (L1052-L1058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/329.js#L1052-L1058)

```diff
-     function sE(OO, yO, EO, kO, LO, zO, nO) {
-       const dO = OO.ph(385, yO, 36 + nO.length);
-       if (dO < 0) return !1;
-       const BO = OO.view;
-       BO.setUint32(dO + 0, EO, !0), BO.setUint32(dO + 4, kO, !0);
-       for (let HO = 0; HO < 3; HO++) BO.setFloat64(dO + 8 + 8 * HO, LO[HO], !0);
-       return BO.setUint32(dO + 32, zO, !0), hE(BO).set(nO, BO.byteOffset + dO + 36), !0
+     function DJ(DD) {
+       for (const JD of [...cD]) JD(jD, DD);
+       sD.h.zj("pointerLockUpdate", jD)
```

#### 30. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L1061-L1068` → after: `L182-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L182-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/329.js#L182-L183) · [Before (L1061-L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/329.js#L1061-L1068)

```diff
-     function oE(OO, yO, EO, kO, LO, zO, nO, dO, BO) {
-       const HO = OO.ph(386, yO, 56 + BO.length);
-       if (HO < 0) return !1;
-       const QO = OO.view;
-       QO.setUint32(HO + 0, EO, !0), QO.setUint8(HO + 4, kO);
-       for (let hO = 0; hO < 4; hO++) QO.setFloat32(HO + 8 + 4 * hO, LO[hO], !0);
-       for (let hO = 0; hO < 3; hO++) QO.setFloat64(HO + 24 + 8 * hO, zO[hO], !0);
-       return QO.setUint32(HO + 48, nO, !0), QO.setUint32(HO + 52, dO, !0), hE(QO).set(BO, QO.byteOffset + HO + 56), !0
+     function xD(DD) {
+       kD = DD
```

#### 31. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L1071-L1080` → after: `L186-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L186-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/329.js#L186-L187) · [Before (L1071-L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/329.js#L1071-L1080)

```diff
-     function iE(OO, yO, EO, kO, LO, zO, nO, dO, BO) {
-       const HO = OO.ph(387, yO, 56);
-       if (HO < 0) return !1;
-       const QO = OO.view;
-       QO.setUint32(HO + 0, EO, !0), QO.setUint16(HO + 4, kO, !0), QO.setUint8(HO + 6, LO);
-       for (let hO = 0; hO < 3; hO++) QO.setFloat64(HO + 8 + 8 * hO, zO[hO], !0);
-       for (let hO = 0; hO < 2; hO++) QO.setFloat32(HO + 32 + 4 * hO, nO[hO], !0);
-       QO.setFloat32(HO + 40, dO, !0);
-       for (let hO = 0; hO < 3; hO++) QO.setFloat32(HO + 44 + 4 * hO, BO[hO], !0);
-       return !0
+     function dD() {
+       return kD
```

#### 32. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L1083-L1086` → after: `L190-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L190-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/329.js#L190-L191) · [Before (L1083-L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/329.js#L1083-L1086)

```diff
-     function lE(OO, yO, EO) {
-       const kO = OO.ph(388, yO, 4);
-       if (kO < 0) return !1;
-       return OO.view.setUint32(kO + 0, EO, !0), !0
+     function uD(DD) {
+       sD = DD
```

#### 33. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L1089-L1093` → after: `L194-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L194-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/329.js#L194-L195) · [Before (L1089-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/329.js#L1089-L1093)

```diff
-     function TE(OO, yO, EO, kO) {
-       const LO = OO.ph(389, yO, 8);
-       if (LO < 0) return !1;
-       const zO = OO.view;
-       return zO.setInt32(LO + 0, EO, !0), zO.setFloat32(LO + 4, kO, !0), !0
+     function pD() {
+       return sD
```

#### 34. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L1096-L1100` → after: `L198-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L198-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/329.js#L198-L199) · [Before (L1096-L1100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/329.js#L1096-L1100)

```diff
-     function uE(OO, yO, EO, kO) {
-       const LO = OO.ph(390, yO, 8);
-       if (LO < 0) return !1;
-       const zO = OO.view;
-       return zO.setInt32(LO + 0, EO, !0), zO.setFloat32(LO + 4, kO, !0), !0
+     function zD(DD) {
+       UD = DD
```

#### 35. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L1103-L1107` → after: `L202-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/329.js#L202-L203) · [Before (L1103-L1107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/329.js#L1103-L1107)

```diff
-     function qE(OO, yO, EO, kO, LO, zO) {
-       const nO = OO.ph(391, yO, 12);
-       if (nO < 0) return !1;
-       const dO = OO.view;
-       return dO.setFloat32(nO + 0, EO, !0), dO.setFloat32(nO + 4, kO, !0), dO.setUint8(nO + 8, LO), dO.setUint8(nO + 9, zO), !0
+     function jD() {
+       return UD
```

#### 36. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L1110-L1113` → after: `L206-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L206-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/329.js#L206-L208) · [Before (L1110-L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/329.js#L1110-L1113)

```diff
-     function xE(OO, yO, EO) {
-       const kO = OO.ph(392, yO, 4);
-       if (kO < 0) return !1;
-       return OO.view.setUint32(kO + 0, EO, !0), !0
+     function tD() {
+       var DD, JD;
+       return !0 === (null === (DD = sD) || void 0 === DD || null === (JD = DD.currentViewer) || void 0 === JD ? void 0 : JD.inPlayback)
```

#### 37. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L1116-L1120` → after: `L270-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L270-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/329.js#L270-L271) · [Before (L1116-L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/329.js#L1116-L1120)

```diff
-     function NE(OO, yO, EO, kO, LO) {
-       const zO = OO.ph(393, yO, 12);
-       if (zO < 0) return !1;
-       const nO = OO.view;
-       return nO.setUint32(zO + 0, EO, !0), nO.setUint16(zO + 4, kO, !0), nO.setFloat32(zO + 8, LO, !0), !0
+     function UD(DD, JD) {
+       return !ArrayBuffer.isView(DD) || DD instanceof DataView ? Array.isArray(DD) ? DD.map((DD => JD(DD))) : DD : Array.from(DD, (DD => JD(DD)))
```

#### 38. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L1123-L1131` → after: `L274-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L274-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/329.js#L274-L280) · [Before (L1123-L1131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/329.js#L1123-L1131)

```diff
-     function IE(OO, yO, EO, kO, LO, zO, nO, dO, BO, HO, QO, hO) {
-       const VO = OO.ph(394, yO, 56 + hO.length);
-       if (VO < 0) return !1;
-       const tO = OO.view;
-       tO.setUint32(VO + 0, EO, !0), tO.setUint16(VO + 4, kO, !0), tO.setUint8(VO + 6, LO), tO.setUint8(VO + 7, zO);
-       for (let gO = 0; gO < 3; gO++) tO.setFloat64(VO + 8 + 8 * gO, nO[gO], !0);
-       tO.setFloat32(VO + 32, dO, !0), tO.setInt32(VO + 36, BO, !0);
-       for (let gO = 0; gO < 3; gO++) tO.setFloat32(VO + 40 + 4 * gO, HO[gO], !0);
-       return tO.setFloat32(VO + 52, QO, !0), hE(tO).set(hO, tO.byteOffset + VO + 56), !0
+     function xD(DD) {
+       if ("string" !== typeof DD) return DD;
+       for (let JD = 0; JD < DD.length; JD++) {
+         const FD = DD.charCodeAt(JD);
+         if (FD >= 55296 && FD <= 57343) return uD.decode(dD.encode(DD))
+       }
+       return DD
```

#### 39. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L1134-L1137` → after: `L285-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L285-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/329.js#L285-L286) · [Before (L1134-L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/329.js#L1134-L1137)

```diff
-     function YE(OO, yO, EO) {
-       const kO = OO.ph(398, yO, 4);
-       if (kO < 0) return !1;
-       return OO.view.setUint32(kO + 0, EO, !0), !0
+     function pD(DD) {
+       return DD
```

#### 40. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L1140-L1144` → after: `L290-L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L290-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/329.js#L290-L291) · [Before (L1140-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/329.js#L1140-L1144)

```diff
-     function XE(OO, yO, EO, kO, LO) {
-       const zO = OO.ph(399, yO, 12);
-       if (zO < 0) return !1;
-       const nO = OO.view;
-       return nO.setUint32(zO + 0, EO, !0), nO.setUint32(zO + 4, kO, !0), nO.setFloat32(zO + 8, LO, !0), !0
+     function jD(DD) {
+       return null === DD || "object" !== typeof DD ? DD : [xD(DD.policy), xD(DD.Vz)]
```

#### 41. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L1147-L1150` → after: `L294-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L294-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/329.js#L294-L295) · [Before (L1147-L1150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/329.js#L1147-L1150)

```diff
-     function aE(OO, yO, EO) {
-       const kO = OO.ph(448, yO, 4);
-       if (kO < 0) return !1;
-       return OO.view.setFloat32(kO + 0, EO, !0), !0
+     function tD(DD) {
+       return null === DD || "object" !== typeof DD ? DD : [UD(DD.Ys, pD), UD(DD.mu, pD)]
```

#### 42. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L1153-L1158` → after: `L298-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L298-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/329.js#L298-L300) · [Before (L1153-L1158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/329.js#L1153-L1158)

```diff
-     function CE(OO, yO, EO, kO) {
-       const LO = OO.ph(450, yO, 12);
-       if (LO < 0) return !1;
-       const zO = OO.view;
-       for (let nO = 0; nO < 2; nO++) zO.setFloat32(LO + 0 + 4 * nO, EO[nO], !0);
-       return zO.setUint8(LO + 8, kO), !0
+     function eD(DD) {
+       return null === (JD = DD) || "object" !== typeof JD ? JD : [xD(JD.au), xD(JD.Ru)];
+       var JD
```

#### 43. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L1161-L1165` → after: `L303-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L303-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/329.js#L303-L305) · [Before (L1161-L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/329.js#L1161-L1165)

```diff
-     function PE(OO, yO, EO, kO) {
-       const LO = OO.ph(452, yO, 8);
-       if (LO < 0) return !1;
-       const zO = OO.view;
-       return zO.setFloat32(LO + 0, EO, !0), zO.setUint8(LO + 4, kO), !0
+     function yD(DD) {
+       return null === (JD = DD) || "object" !== typeof JD ? JD : [JD.id, JD.Ix];
+       var JD
```

#### 44. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L1168-L1172` → after: `L308-L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L308-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/329.js#L308-L310) · [Before (L1168-L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/329.js#L1168-L1172)

```diff
-     function rE(OO, yO, EO, kO, LO) {
-       const zO = OO.ph(454, yO, 4);
-       if (zO < 0) return !1;
-       const nO = OO.view;
-       return nO.setUint8(zO + 0, EO), nO.setUint8(zO + 1, kO), nO.setUint8(zO + 2, LO), !0
+     function hD(DD) {
+       return null === (JD = DD) || "object" !== typeof JD ? JD : [JD.Ps, xD(JD.ls), JD.Os, xD(JD.ws), JD.FU, JD.kU, JD.Hu, xD(JD.ou), xD(JD.gu)];
+       var JD
```

#### 45. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L1175-L1180` → after: `L313-L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L313-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/329.js#L313-L315) · [Before (L1175-L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/329.js#L1175-L1180)

```diff
-     function WE(OO, yO, EO, kO) {
-       const LO = OO.ph(455, yO, 40);
-       if (LO < 0) return !1;
-       const zO = OO.view;
-       for (let nO = 0; nO < 9; nO++) zO.setInt32(LO + 0 + 4 * nO, EO[nO], !0);
-       return zO.setUint32(LO + 36, kO, !0), !0
+     function rD(DD) {
+       return null === (JD = DD) || "object" !== typeof JD ? JD : [UD(JD.Nz, pD), JD.az];
+       var JD
```

#### 46. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L1183-L1187` → after: `L318-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L318-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/329.js#L318-L320) · [Before (L1183-L1187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/329.js#L1183-L1187)

```diff
-     function AE(OO, yO, EO, kO) {
-       const LO = OO.ph(456, yO, 8);
-       if (LO < 0) return !1;
-       const zO = OO.view;
-       return zO.setFloat32(LO + 0, EO, !0), zO.setUint8(LO + 4, kO), !0
+     function GD(DD) {
+       return null === (JD = DD) || "object" !== typeof JD ? JD : [UD(JD.Xp, (DD => xD(DD))), xD(JD.wp), JD.Wp];
+       var JD
```

#### 47. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L1190-L1196` → after: `L323-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L323-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/329.js#L323-L325) · [Before (L1190-L1196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/329.js#L1190-L1196)

```diff
-     function eE(OO, yO, EO, kO, LO) {
-       const zO = OO.ph(457, yO, 16);
-       if (zO < 0) return !1;
-       const nO = OO.view;
-       for (let dO = 0; dO < 3; dO++) nO.setInt32(zO + 0 + 4 * dO, EO[dO], !0);
-       for (let dO = 0; dO < 3; dO++) nO.setInt8(zO + 12 + 1 * dO, kO[dO]);
-       return nO.setUint8(zO + 15, LO), !0
+     function BD(DD) {
+       return null === (JD = DD) || "object" !== typeof JD ? JD : [UD(JD.dz, pD), xD(JD.uz), xD(JD.pz), JD.zz];
+       var JD
```

#### 48. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L1199-L1204` → after: `L328-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L328-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/329.js#L328-L330) · [Before (L1199-L1204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/329.js#L1199-L1204)

```diff
-     function SE(OO, yO, EO, kO) {
-       const LO = OO.ph(458, yO, 16);
-       if (LO < 0) return !1;
-       const zO = OO.view;
-       for (let nO = 0; nO < 3; nO++) zO.setFloat32(LO + 0 + 4 * nO, EO[nO], !0);
-       return zO.setFloat32(LO + 12, kO, !0), !0
+     function LD(DD) {
+       return null === (JD = DD) || "object" !== typeof JD ? JD : [xD(JD.BD), xD(JD.LD)];
+       var JD
```

#### 49. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L1207-L1211` → after: `L333-L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L333-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/329.js#L333-L335) · [Before (L1207-L1211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/329.js#L1207-L1211)

```diff
-     function ME(OO, yO, EO, kO) {
-       const LO = OO.ph(530, yO, 4 + kO.length);
-       if (LO < 0) return !1;
-       const zO = OO.view;
-       return zO.setUint8(LO + 0, EO), hE(zO).set(kO, zO.byteOffset + LO + 4), !0
+     function SD(DD) {
+       return null === (JD = DD) || "object" !== typeof JD ? JD : [xD(JD.Qp)];
+       var JD
```

#### 50. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L1214-L1218` → after: `L338-L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L338-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/329.js#L338-L339) · [Before (L1214-L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/329.js#L1214-L1218)

```diff
-     function Ok(OO, yO, EO, kO, LO, zO) {
-       const nO = OO.ph(531, yO, 12 + zO.length);
-       if (nO < 0) return !1;
-       const dO = OO.view;
-       return dO.setFloat32(nO + 0, EO, !0), dO.setFloat32(nO + 4, kO, !0), dO.setUint32(nO + 8, LO, !0), hE(dO).set(zO, dO.byteOffset + nO + 12), !0
+     function fD(DD) {
+       return xD(DD)
```

#### 51. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L1221-L1225` → after: `L342-L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L342-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/329.js#L342-L344) · [Before (L1221-L1225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/329.js#L1221-L1225)

```diff
-     function yk(OO, yO, EO, kO, LO, zO) {
-       const nO = OO.ph(532, yO, 12 + zO.length);
-       if (nO < 0) return !1;
-       const dO = OO.view;
-       return dO.setInt32(nO + 0, EO, !0), dO.setInt32(nO + 4, kO, !0), dO.setUint32(nO + 8, LO, !0), hE(dO).set(zO, dO.byteOffset + nO + 12), !0
+     function nD(DD) {
+       return null === (JD = DD) || "object" !== typeof JD ? JD : [xD(JD.oz), xD(JD.gz), xD(JD.policy), xD(JD.Vz), UD(JD.vz, (DD => xD(DD)))];
+       var JD
```

#### 52. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L1228-L1232` → after: `L347-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L347-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/329.js#L347-L348) · [Before (L1228-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/329.js#L1228-L1232)

```diff
-     function Ek(OO, yO, EO, kO, LO) {
-       const zO = OO.ph(533, yO, 8 + LO.length);
-       if (zO < 0) return !1;
-       const nO = OO.view;
-       return nO.setInt32(zO + 0, EO, !0), nO.setInt32(zO + 4, kO, !0), hE(nO).set(LO, nO.byteOffset + zO + 8), !0
+     function qD(DD) {
+       return jD(DD)
```

#### 53. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L1235-L1236` → after: `L351-L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L351-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/329.js#L351-L352) · [Before (L1235-L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/329.js#L1235-L1236)

```diff
-     function kk(OO, yO) {
-       return !(OO.ph(576, yO, 0) < 0)
+     function ID(DD) {
+       return jD(DD)
```

#### 54. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L1239-L1246` → after: `L355-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L355-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/329.js#L355-L357) · [Before (L1239-L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/329.js#L1239-L1246)

```diff
-     function Lk(OO, yO, EO, kO, LO, zO) {
-       const nO = OO.ph(577, yO, 36 + zO.length);
-       if (nO < 0) return !1;
-       const dO = OO.view;
-       dO.setUint8(nO + 0, EO);
-       for (let BO = 0; BO < 16; BO++) dO.setUint8(nO + 4 + 1 * BO, kO[BO]);
-       for (let BO = 0; BO < 16; BO++) dO.setUint8(nO + 20 + 1 * BO, LO[BO]);
-       return hE(dO).set(zO, dO.byteOffset + nO + 36), !0
+     function cD(DD) {
+       return null === (JD = DD) || "object" !== typeof JD ? JD : [xD(JD.Ap)];
+       var JD
```

#### 55. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L1249-L1253` → after: `L360-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L360-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/329.js#L360-L361) · [Before (L1249-L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/329.js#L1249-L1253)

```diff
-     function zk(OO, yO, EO, kO) {
-       const LO = OO.ph(578, yO, 4 + kO.length);
-       if (LO < 0) return !1;
-       const zO = OO.view;
-       return zO.setUint8(LO + 0, EO), hE(zO).set(kO, zO.byteOffset + LO + 4), !0
+     function CD(DD) {
+       return DD
```

#### 56. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L1256-L1260` → after: `L364-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L364-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/329.js#L364-L366) · [Before (L1256-L1260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/329.js#L1256-L1260)

```diff
-     function nk(OO, yO, EO, kO, LO, zO, nO, dO) {
-       const BO = OO.ph(579, yO, 36);
-       if (BO < 0) return !1;
-       const HO = OO.view;
-       return HO.setFloat64(BO + 0, EO, !0), HO.setFloat64(BO + 8, kO, !0), HO.setFloat64(BO + 16, LO, !0), HO.setFloat64(BO + 24, zO, !0), HO.setUint16(BO + 32, nO, !0), HO.setUint8(BO + 34, dO), !0
+     function ZD(DD) {
+       return null === (JD = DD) || "object" !== typeof JD ? JD : [xD(JD.Yz), xD(JD.Mz)];
+       var JD
```

#### 57. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L1262-L1409` → after: `L368-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L368-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/329.js#L368-L404) · [Before (L1262-L1409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/329.js#L1262-L1409)

```diff
-     class dk {
-       constructor(OO, yO) {
-         this.core = OO, this.afterCall = yO
-       }
-       canModify(OO, yO, EO) {
-         const kO = this.core.H6(OO, yO, EO);
-         return this.afterCall(), kO
-       }
-       terrainBlocked(OO, yO, EO, kO, LO) {
-         const zO = this.core.RyO(OO, yO, EO, kO, LO);
-         return this.afterCall(), zO
-       }
-       HV(OO, yO, EO, kO) {
-         const LO = this.core.Ew(OO, yO, EO, kO);
-         return this.afterCall(), LO
-       }
- ... (132 more removed lines; see GitHub link above)
+ 
+     function VD(DD) {
+       return xD(DD)
+     }
+ 
+     function bD(DD) {
+       return tD(DD)
+     }
+ 
+     function TD(DD) {
+       return tD(DD)
+     }
+ 
+     function iD(DD) {
+       return null === (JD = DD) || "object" !== typeof JD ? JD : [xD(JD.bz)];
+       var JD
+ ... (21 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/330.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/330.js` (104 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2)

#### 1. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L4)

```diff
-   42824: (OO, yO, EO) => {
+   42615: (DD, JD, FD) => {
```

#### 2. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L6-L8` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L6-L7) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L6-L8)

```diff
-       e: () => BO,
-       f: () => dO,
-       i: () => nO
+       c: () => fp,
+       e: () => Qe
```

#### 3. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L10-L16` → after: `L9-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L9-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L9-L131) · [Before (L10-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L10-L16)

```diff
-     var kO = EO(42833),
-       LO = EO(7266),
-       zO = EO(42842);
- 
-     function nO(OO) {
-       return OO.payloadKind === LO.sc.Msgpack ? (0, kO.b)(OO.payload) : void 0
-     }
+     const kD = "0.9.4",
+       sD = {
+         DEBUG: !1,
+         LIB_VERSION: "1.438.7",
+         LIB_NAME: "web",
+         JS_SDK_VERSION: kD
+       };
+     var UD = sD;
+     const xD = "$early_access_features",
+       dD = "$active_feature_flags",
+       uD = "$feature_flag_details",
+       pD = "$feature_flag_errors",
+       zD = "$feature_flag_evaluated_at",
+       jD = "$feature_flag_request_id",
+       tD = "$minimal_flag_called_events",
+       eD = "$enabled_feature_flags",
+ ... (107 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L19` → after: `L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L134) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L19)

```diff
-       if (yO.payloadKind === LO.sc.Bytes || yO.payloadKind === LO.sc.MsgpackBin) return (0, zO.b)(OO, yO.payload)
+       return -1 !== DD.indexOf(JD)
```

#### 5. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L23` → after: `L144-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L144-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L144-L161) · [Before (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L23)

```diff
-       return null !== OO && "object" === typeof OO
+       var JD;
+       const FD = [];
+       return null !== (JD = JSON.stringify(DD, (function(DD, JD) {
+         if ("bigint" == typeof JD) return JD.toString();
+         if ("function" != typeof JD && "symbol" != typeof JD) {
+           if (JD instanceof Error) return {
+             name: JD.name,
+             message: JD.message,
+             stack: JD.stack
+           };
+           if (JD && "object" == typeof JD) {
+             for (; FD.length > 0 && FD[FD.length - 1] !== this;) FD.pop();
+             if (FD.includes(JD)) return "[Circular]";
+             FD.push(JD)
+           }
+           return JD
+ ... (2 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L25-L40` → after: `L163-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L163-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L163-L188) · [Before (L25-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L25-L40)

```diff
-   },
-   42847: (OO, yO, EO) => {
-     EO.d(yO, {
-       e: () => hO,
-       g: () => VO,
-       i: () => tO,
-       j: () => QO,
-       k: () => bO
-     });
-     var kO = EO(7266),
-       LO = EO(40767);
-     const zO = new Map,
-       nO = new Set,
-       dO = new Set;
-     let BO = 0,
-       HO = 0;
+     const rF = Object.prototype,
+       GF = rF.hasOwnProperty,
+       BF = rF.toString,
+       LF = Array.isArray || function(DD) {
+         return "[object Array]" === BF.call(DD)
+       },
+       SF = DD => "function" == typeof DD,
+       fF = DD => DD === Object(DD) && !LF(DD),
+       nF = DD => {
+         if (fF(DD)) {
+           for (const JD in DD)
+             if (GF.call(DD, JD)) return !1;
+           return !0
+         }
+         return !1
+       },
+ ... (10 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L42-L46` → after: `L190-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L190-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L190-L191) · [Before (L42-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L42-L46)

```diff
-     function QO(OO, yO) {
-       let EO = zO.get(OO);
-       return EO || (EO = new Set, zO.set(OO, EO)), EO.add(yO), () => {
-         EO.delete(yO)
-       }
+     function KF(DD) {
+       return null === DD || "object" != typeof DD
```

#### 8. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L49-L50` → after: `L194-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L194-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L194-L195) · [Before (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L49-L50)

```diff
-     function hO() {
-       return 0 !== BO
+     function EF(DD, JD) {
+       return {}.toString.call(DD) === `[object ${JD}]`
```

#### 9. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L54-L55` → after: `L199-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L199-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L199-L207) · [Before (L54-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L54-L55)

```diff
-       return nO.add(OO), () => {
-         nO.delete(OO)
+       switch ({}.toString.call(DD)) {
+         case "[object Error]":
+         case "[object Exception]":
+         case "[object DOMException]":
+         case "[object DOMError]":
+         case "[object WebAssembly.Exception]":
+           return !0;
+         default:
+           return NF(DD, Error)
```

#### 10. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L60-L61` → after: `L212-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L212-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L212-L219) · [Before (L60-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L60-L61)

```diff
-       return dO.add(OO), () => {
-         dO.delete(OO)
+       return "u" > typeof Event && NF(DD, Event)
+     }
+ 
+     function NF(DD, JD) {
+       try {
+         return DD instanceof JD
+       } catch (DD) {
+         return !1
```

#### 11. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L64` → after: `L222-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L222-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L222-L224) · [Before (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L64)

```diff
-     const gO = "A raw message listener threw";
+     const aF = [!0, "true", 1, "1", "yes"],
+       RF = DD => tF(aF, DD),
+       HF = [!1, "false", 0, "0", "no"];
```

#### 12. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L66-L69` → after: `L226-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L226-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L226-L229) · [Before (L66-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L66-L69)

```diff
-     function wO(OO) {
-       let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nO;
-       for (const kO of yO) try {
-         kO()
+     function oF(DD, JD, FD, kD, sD, UD, xD) {
+       try {
+         var dD = DD[UD](xD),
+           uD = dD.value
```

#### 13. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L71` → after: `L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L231) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L71)

```diff
-         OO ? (0, LO.m)(EO, gO) : console.error(gO, EO)
+         return void FD(DD)
```

#### 14. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L74-L86` → after: `L235-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L235-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L235-L244) · [Before (L74-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L74-L86)

```diff
-     const bO = {
-       fire: function(OO) {
-         if ("connection" === OO.type) {
-           const yO = OO.phase === kO.C.Activated && OO.conn !== BO && OO.conn > HO,
-             EO = (OO.phase === kO.C.Left || OO.phase === kO.C.Closed) && OO.conn === BO;
-           return void(yO || EO ? (BO = yO ? OO.conn : 0, wO(!0)) : OO.phase === kO.C.Resumed && 0 !== BO && OO.conn > HO && (BO = OO.conn, wO(!0, dO)))
-         }
-         const yO = zO.get(OO.Rd);
-         if (yO && OO.conn === BO && 0 !== BO)
-           for (const kO of yO) try {
-             kO(OO)
-           } catch (EO) {
-             (0, LO.m)(EO, gO)
+ 
+     function gF(DD) {
+       return function() {
+         var JD = this,
+           FD = arguments;
+         return new Promise((function(kD, sD) {
+           var UD = DD.apply(JD, FD);
+ 
+           function xD(DD) {
+             oF(UD, kD, sD, xD, dD, "next", DD)
```

#### 15. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L88-L90` → after: `L246-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L246-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L246-L251) · [Before (L88-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L88-L90)

```diff
-       },
-       close: function(OO) {
-         HO = Math.max(HO, OO, BO), 0 !== BO && (BO = 0, wO(!1))
+ 
+           function dD(DD) {
+             oF(UD, kD, sD, xD, dD, "throw", DD)
+           }
+           xD(void 0)
+         }))
```

#### 16. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L93-L99` → after: `L254-L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L254-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L254-L272) · [Before (L93-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L93-L99)

```diff
-   },
-   42833: (OO, yO, EO) => {
-     EO.d(yO, {
-       b: () => LO,
-       e: () => QO
-     });
-     const kO = new TextDecoder;
+     const vF = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatal … [truncated]
+       PF = new Map,
+       lF = function(DD) {
+         let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
+         if (!DD) return !1;
+         const FD = function(DD, JD) {
+             let FD = "";
+             for (let kD = 0; JD.length > kD; kD++) {
+               const DD = JD[kD];
+               FD += DD.length + ":" + DD
+             }
+             return DD.length + ":" + DD + "|" + JD.length + ":" + FD
+           }(DD, JD),
+           kD = PF.get(FD);
+         if (void 0 !== kD) return kD;
+         const sD = DD.toLowerCase(),
+ ... (3 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L101-L105` → after: `L274-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L274-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L274-L275) · [Before (L101-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L101-L105)

```diff
-     function LO(OO) {
-       const yO = new zO(OO),
-         EO = yO.value();
-       if (yO.at !== OO.length) throw new Error(`msgpack: ${OO.length-yO.at} bytes after the value`);
-       return EO
+     function OF(DD, JD, FD, kD, sD) {
+       return JD > FD && (kD.warn("min cannot be greater than max."), JD = FD), VF(DD) ? DD > FD ? (kD.warn(" cannot be  greater than max: " + FD + ". Using max value instead."), FD) : JD > DD ? (kD.warn(" cannot be less than min: " + JD + ". Using min value instead."), JD) : DD : … [truncated]
```

#### 18. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L107` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L277) · [Before (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L107)

```diff
-     class zO {
+     var QF = class {
```

#### 19. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L109-L215` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L279) · [Before (L109-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L109-L215)

```diff
-         this.bytes = OO, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(OO.buffer, OO.byteOffset, OO.byteLength)
-       }
-       value() {
-         const OO = this.u8();
-         if (OO <= 127) return OO;
-         if (OO >= 224) return OO - 256;
-         if (OO >= 128 && OO <= 143) return this.map(15 & OO);
-         if (OO >= 144 && OO <= 159) return this.array(15 & OO);
-         if (OO >= 160 && OO <= 191) return this.str(31 & OO);
-         switch (OO) {
-           case 192:
-             return null;
-           case 194:
-             return !1;
-           case 195:
-             return !0;
- ... (91 more removed lines; see GitHub link above)
+         this._buckets = {}, this._onBucketRateLimited = DD._onBucketRateLimited, this._bucketSize = OF(DD.bucketSize, 0, 100, DD._logger), this._refillRate = OF(DD.refillRate, 0, this._bucketSize, DD._logger), this._refillInterval = OF(DD.refillInterval, 0, 864e5, DD._logger)
```

#### 20. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L217-L219` → after: `L281-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L281-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L281-L283) · [Before (L217-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L217-L219)

```diff
-       bin(OO) {
-         const yO = this.take(OO);
-         return this.bytes.subarray(yO, yO + OO)
+       _applyRefill(DD, JD) {
+         const FD = Math.floor((JD - DD.lastAccess) / this._refillInterval);
+         FD > 0 && (DD.tokens = Math.min(DD.tokens + FD * this._refillRate, this._bucketSize), DD.lastAccess = DD.lastAccess + FD * this._refillInterval)
```

#### 21. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L221-L222` → after: `L285-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L285-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L285-L293) · [Before (L221-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L221-L222)

```diff
-       enter() {
-         if (++this.depth > 512) throw new Error("msgpack: nested too deep")
+       consumeRateLimit(DD) {
+         var JD;
+         const FD = Date.now(),
+           kD = String(DD);
+         let sD = this._buckets[kD];
+         return sD ? this._applyRefill(sD, FD) : (sD = {
+           tokens: this._bucketSize,
+           lastAccess: FD
+         }, this._buckets[kD] = sD), 0 === sD.tokens || (sD.tokens--, 0 === sD.tokens && (null === (JD = this._onBucketRateLimited) || void 0 === JD || JD.call(this, DD)), 0 === sD.tokens)
```

#### 22. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L224-L228` → after: `L295-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L295-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L295-L296) · [Before (L224-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L224-L228)

```diff
-       array(OO) {
-         this.enter();
-         const yO = [];
-         for (let EO = 0; EO < OO; EO++) yO.push(this.value());
-         return this.depth--, yO
+       stop() {
+         this._buckets = {}
```

#### 23. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L230-L236` → after: `L298-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L298-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L298-L404) · [Before (L230-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L230-L236)

```diff
-       map(OO) {
-         this.enter();
-         const yO = {};
-         for (let EO = 0; EO < OO; EO++) {
-           const OO = this.value(),
-             EO = this.value();
-           yO["__proto__" === OO ? "__proto_" : String(OO)] = EO
+     };
+     const XF = "Mobile",
+       wF = "Android",
+       WF = "Tablet",
+       AF = "Android Tablet",
+       Dk = "iPad",
+       Jk = "Apple Watch",
+       Fk = "Safari",
+       kk = "BlackBerry",
+       sk = "Samsung Internet",
+       Uk = "Chrome",
+       xk = "Chrome iOS",
+       dk = "Internet Explorer",
+       uk = "Internet Explorer Mobile",
+       pk = "Opera",
+       zk = "Microsoft Edge",
+ ... (91 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L238-L257` → after: `L406-L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L406-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L406-L419) · [Before (L238-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L238-L257)

```diff
-         return this.depth--, yO
-       }
-       ext(OO) {
-         const yO = this.view.getInt8(this.take(1)),
-           EO = this.take(OO);
-         if (0 !== yO) {
-           if (-1 === yO) {
-             if (1 === OO) return new Date(NaN);
-             if (4 === OO) return new Date(1e3 * this.view.getUint32(EO, !1));
-             if (8 === OO) {
-               const OO = this.view.getUint32(EO, !1),
-                 yO = OO >>> 2,
-                 kO = 4294967296 * (3 & OO) + this.view.getUint32(EO + 4, !1);
-               return new Date(1e3 * kO + yO / 1e6)
-             }
-             if (12 === OO) {
- ... (4 more removed lines; see GitHub link above)
+         return null
+       },
+       Xk = [
+         [new RegExp("Xbox; Xbox (.*?)[);]", "i"), DD => [hk, DD && DD[1] || ""]],
+         [new RegExp(ek, "i"), [ek, ""]],
+         [new RegExp(yk, "i"), [yk, ""]],
+         [vk, [kk, ""]],
+         [new RegExp(Bk, "i"), (DD, JD) => {
+           if (/Phone/.test(JD) || /WPDesktop/.test(JD)) return [Lk, ""];
+           if (new RegExp(XF).test(JD) && !/IEMobile\b/.test(JD)) return ["Windows Mobile", ""];
+           const FD = /Windows NT ([0-9.]+)/i.exec(JD);
+           if (FD && FD[1]) {
+             let DD = Pk[FD[1]] || "";
+             return /arm/i.test(JD) && (DD = "RT"), [Bk, DD]
```

#### 25. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L259` → after: `L421-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L421-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L421-L440) · [Before (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L259)

```diff
-           throw new Error(`msgpack: ext type ${yO} of ${OO} bytes`)
+           return [Bk, ""]
+         }],
+         [/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, DD => DD && DD[3] ? ["iOS", [DD[3], DD[4], DD[5] || "0"].join(".")] : ["iOS", ""]],
+         [/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, DD => {
+           let JD = "";
+           return DD && DD.length >= 3 && (JD = qF(DD[2]) ? DD[3] : DD[2]), ["watchOS", JD]
+         }],
+         [new RegExp("(Android (\\d+)\\.(\\d+)\\.?(\\d+)?|Android)", "i"), DD => DD && DD[2] ? [wF, [DD[2], DD[3], DD[4] || "0"].join(".")] : [wF, ""]],
+         [/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i, DD => {
+           const JD = ["Mac OS X", ""];
+           return DD && DD[1] && (JD[1] = [DD[1], DD[2], DD[3] || "0"].join(".")), JD
+         }],
+         [/Mac/i, ["Mac OS X", ""]],
+         [/CrOS/, ["Chrome OS", ""]],
+         [/Linux|debian/i, ["Linux", ""]]
+       ],
+ ... (4 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L261-L266` → after: `L442-L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L442-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L442-L474) · [Before (L261-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L261-L266)

```diff
-       }
-     }
-     const nO = new TextEncoder,
-       dO = -(2n ** 63n),
-       BO = 2n ** 63n - 1n,
-       HO = 2n ** 64n - 1n;
+         return ["", ""]
+       },
+       Wk = function(DD) {
+         return gk.test(DD) ? ek : Hk.test(DD) ? yk : Rk.test(DD) ? hk : new RegExp(fk, "i").test(DD) ? fk : new RegExp("(Windows Phone|WPDesktop)", "i").test(DD) ? Lk : /iPad/.test(DD) ? Dk : /iPod/.test(DD) ? "iPod Touch" : /iPhone/.test(DD) ? "iPhone" : /(watch)(?: ?os[,/]|\d,\ … [truncated]
+       },
+       Ak = function(DD, JD) {
+         var FD;
+         const kD = Wk(DD);
+         return kD === Dk || kD === AF || "Kobo" === kD || "Kindle Fire" === kD || kD === qk ? WF : kD === ek || kD === hk || kD === yk || kD === fk ? "Console" : kD === Jk ? "Wearable" : kD ? XF : "Android" === (null == JD ? void 0 : JD.userAgentDataPlatform) && (null !== (FD = n … [truncated]
+         var sD, UD, xD
+       },
+       Ds = /\bFBAV\/(\d+(?:\.\d+)*)/i,
+       Fs = [
+         [/\bInstagram(?:[ /](\d+(?:\.\d+)*))?\b/i, "Instagram"],
+         [/\bBarcelona[ /](\d+(?:\.\d+)*)?/i, "Threads"],
+         [/\b(?:MessengerForiOS|(?:FBAN|FB_IAB)\/Orca-Android)\b/i, "Messenger", Ds],
+ ... (17 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L269-L309` → after: `L477-L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L477-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L477-L483) · [Before (L269-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L269-L309)

```diff
-       const yO = new hO;
-       return yO.value(OO, 0), yO.bytes()
-     }
-     class hO {
-       constructor() {
-         this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
-       }
-       bytes() {
-         return this.buf.subarray(0, this.at)
-       }
-       value(OO, yO) {
-         if (yO > 512) throw new Error("msgpack: nested too deep");
-         switch (typeof OO) {
-           case "undefined":
-             return this.u8(212), this.u8(0), void this.u8(0);
-           case "boolean":
- ... (25 more removed lines; see GitHub link above)
+       let JD = "";
+       for (let FD = 0; DD.length > FD; FD++) {
+         const kD = DD.charCodeAt(FD);
+         if (55296 > kD || kD > 56319) JD += 56320 > kD || kD > 57343 ? DD[FD] : "\ufffd";
+         else {
+           const kD = DD.charCodeAt(FD + 1);
+           56320 > kD || kD > 57343 ? JD += "\ufffd" : (JD += DD[FD] + DD[FD + 1], FD++)
```

#### 28. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L312-L342` → after: `L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L486) · [Before (L312-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L312-L342)

```diff
-       number(OO) {
-         Number.isInteger(OO) && OO >= -2147483648 && OO <= 4294967295 ? OO >= 0 ? OO < 128 ? this.u8(OO) : OO < 256 ? (this.u8(204), this.u8(OO)) : OO < 65536 ? (this.u8(205), this.u16(OO)) : (this.u8(206), this.u32(OO)) : OO >= -32 ? this.u8(OO + 256) : OO >= -128 ? (this.u8(208 … [truncated]
-       }
-       bigint(OO) {
-         const yO = OO >= dO && OO <= BO;
-         if (!yO && (OO < 0n || OO > HO)) throw new Error("msgpack: a BigInt past 64 bits");
-         this.u8(yO ? 211 : 207), this.room(8), yO ? this.view.setBigInt64(this.at, OO, !1) : this.view.setBigUint64(this.at, OO, !1), this.at += 8
-       }
-       string(OO) {
-         const yO = nO.encode(OO);
-         this.head(yO.length, 217, 160, 218, 219), this.room(yO.length), this.buf.set(yO, this.at), this.at += yO.length
-       }
-       head(OO, yO, EO, kO, LO) {
-         EO >= 0 && OO < (160 === EO ? 32 : 16) ? this.u8(EO | OO) : yO !== kO && OO < 256 ? (this.u8(yO), this.u8(OO)) : OO < 65536 ? (this.u8(kO), this.u16(OO)) : (this.u8(LO), this.u32(OO))
-       }
-       room(OO) {
- ... (15 more removed lines; see GitHub link above)
+       return JD
```

#### 29. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L344-L411` → after: `L488-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L488-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L488-L495) · [Before (L344-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L344-L411)

```diff
-   },
-   42842: (OO, yO, EO) => {
-     EO.d(yO, {
-       b: () => nO
-     });
-     var kO = EO(42822);
-     const LO = new TextDecoder("utf-8", {
-       ignoreBOM: !0
-     });
-     class zO {
-       constructor(OO) {
-         this.buf = OO, this.at = 0, this.view = null
-       }
-       bool() {
-         return 0 !== this.u8()
-       }
- ... (52 more removed lines; see GitHub link above)
+ 
+     function xs(DD, JD) {
+       if (!JD) return DD;
+       let FD = [];
+       try {
+         FD = Object.keys(JD)
+       } catch (DD) {
+         FD = []
```

#### 30. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L413-L419` → after: `L497-L502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L497-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L497-L502) · [Before (L413-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L413-L419)

```diff
-       map(OO) {
-         const yO = {};
-         for (let EO = this.long(); 0 !== EO; EO = this.long()) {
-           EO = this.block(EO);
-           for (let kO = 0; kO < EO; kO++) {
-             yO[this.str()] = OO(this)
-           }
+       for (const kD of FD) {
+         let FD;
+         try {
+           FD = JD[kD]
+         } catch (DD) {
+           FD = ss
```

#### 31. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L421` → after: `L504-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L504-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L504-L509) · [Before (L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L421)

```diff
-         return yO
+         Object.defineProperty(DD, kD, {
+           value: FD,
+           enumerable: !0,
+           writable: !0,
+           configurable: !0
+         })
```

#### 32. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L423-L429` → after: `L511-L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L511-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L511-L524) · [Before (L423-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L423-L429)

```diff
-       end() {
-         if (this.at !== this.buf.length) throw new RangeError(`avro: ${this.buf.length-this.at} bytes after the value`)
-       }
-       block(OO) {
-         let yO = OO;
-         if (yO < 0 && (yO = -yO, this.long()), yO > this.buf.length - this.at) throw new RangeError(`avro: block of ${yO} items in ${this.buf.length-this.at} bytes`);
-         return yO
+       return DD
+     }
+     Date, Date;
+     const ds = 3e5;
+     var us = class {
+       record(DD) {
+         if ("too-large" === DD.kind) return;
+         if ("retry-later" !== DD.kind) return void this.reset();
+         if (!DD.retryAfterMs) return;
+         const JD = this.isOpen(),
+           FD = Date.now(),
+           kD = Math.min(DD.retryAfterMs, ds);
+         if (!JD) return this._installedAt = FD, void(this._until = FD + kD);
+         this._until = Math.max(this._until, Math.min(FD + kD, this._installedAt + ds))
```

#### 33. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L431-L432` → after: `L526-L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L526-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L526-L530) · [Before (L431-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L431-L432)

```diff
-       floats() {
-         return this.view ??= new DataView(this.buf.buffer, this.buf.byteOffset, this.buf.byteLength), this.view
+       remainingMs() {
+         const DD = Date.now();
+         if (this._installedAt - 5e3 > DD) return this.reset(), 0;
+         const JD = Math.min(ds, Math.max(0, this._until - DD));
+         return 0 === JD && this.reset(), JD
```

#### 34. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L434-L437` → after: `L532-L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L532-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L532-L533) · [Before (L434-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L434-L437)

```diff
-       size() {
-         const OO = this.long();
-         if (OO < 0) throw new RangeError(`avro: length ${OO}`);
-         return OO
+       isOpen() {
+         return this.remainingMs() > 0
```

#### 35. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L439-L442` → after: `L535-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L535-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L535-L536) · [Before (L439-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L439-L442)

```diff
-       u8() {
-         const OO = this.buf[this.at];
-         if (void 0 === OO) throw new RangeError("avro: truncated");
-         return this.at++, OO
+       reset() {
+         this._until = 0, this._installedAt = 0
```

#### 36. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L444-L447` → after: `L538-L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L538-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L538-L539) · [Before (L444-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L444-L447)

```diff
-       take(OO) {
-         const yO = this.at;
-         if (OO > this.buf.length - yO) throw new RangeError("avro: truncated");
-         return this.at = yO + OO, yO
+       constructor() {
+         this._until = 0, this._installedAt = 0
```

#### 37. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L449` → after: `L541-L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L541-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L541-L542) · [Before (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L449)

```diff
-     }
+     };
+     const ps = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
```

#### 38. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L452-L454` → after: `L545-L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L545-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L545-L546) · [Before (L452-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L452-L454)

```diff
-       const EO = new zO(yO),
-         LO = (0, kO.lb)(OO, EO);
-       return EO.end(), LO
+       return "string" == typeof(FD = DD) && ps.test(FD) ? DD : JD();
+       var FD
```

#### 39. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L513-L681` → after: `L550-L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L550-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L550-L559) · [Before (L513-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L513-L681)

```diff
-       switch (OO) {
-         case kO:
-           return function(OO) {
-             return {
-               mO: WO(OO),
-               jO: OO.float(),
-               sO: OO.long()
-             }
-           }(yO);
-         case LO:
-           return function(OO) {
-             return {
-               zO: iO(OO),
-               nO: iO(OO)
-             }
-           }(yO);
- ... (153 more removed lines; see GitHub link above)
+       const FD = new Error(JD);
+       try {
+         Object.defineProperty(FD, "name", {
+           value: DD,
+           writable: !0,
+           enumerable: !0,
+           configurable: !0
+         })
+       } catch (DD) {}
+       return FD
```

#### 40. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L685-L687` → after: `L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L563) · [Before (L685-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L685-L687)

```diff
-       return {
-         entityName: OO.str()
-       }
+       return DD ? DD.split("#")[0] : DD
```

#### 41. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L691-L692` → after: `L567-L571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L567-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L567-L571) · [Before (L691-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L691-L692)

```diff
-       const yO = OO.index(4);
-       return 0 === yO ? OO.str() : 1 === yO ? OO.long() : 2 === yO ? OO.bool() : mO(OO)
+       try {
+         return DD()
+       } catch (DD) {
+         return
+       }
```

#### 42. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L695-L698` → after: `L574-L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L574-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L574-L576) · [Before (L695-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L695-L698)

```diff
-     function sO(OO) {
-       return 0 === OO.index(2) ? null : function(OO) {
-         return OO.map(jO)
-       }(OO)
+     function hs(DD, JD) {
+       const FD = setTimeout(DD, JD);
+       return null != FD && FD.unref && (null == FD || FD.unref()), FD
```

#### 43. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L701-L705` → after: `L579-L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L579-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L579-L580) · [Before (L701-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L701-L705)

```diff
-     function oO(OO) {
-       return {
-         translationKey: OO.str(),
-         params: sO(OO)
-       }
+     function rs(DD, JD, FD) {
+       return Gs.apply(this, arguments)
```

#### 44. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L708-L709` → after: `L583-L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L583-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L583-L599) · [Before (L708-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L708-L709)

```diff
-     function iO(OO) {
-       return 0 === OO.index(2) ? null : OO.str()
+     function Gs() {
+       return (Gs = gF((function*(DD, JD, FD) {
+         let kD;
+         try {
+           return yield Promise.race([DD, new Promise(((DD, sD) => {
+             kD = hs((() => {
+               try {
+                 null == FD || FD(), DD()
+               } catch (DD) {
+                 sD(DD)
+               }
+             }), JD)
+           }))])
+         } finally {
+           clearTimeout(kD)
+         }
+ ... (1 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L713-L719` → after: `L603-L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L603-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L603-L607) · [Before (L713-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L713-L719)

```diff
-       return 0 === OO.index(2) ? null : function(OO) {
-         return {
-           color: iO(OO),
-           colour: iO(OO),
-           fontSize: iO(OO)
-         }
-       }(OO)
+       return Bs = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
+         return typeof DD
+       } : function(DD) {
+         return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
+       }, Bs(DD)
```

#### 46. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L722-L726` → after: `L610-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L610-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L610-L628) · [Before (L722-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L722-L726)

```diff
-     function TO(OO) {
-       return {
-         icon: OO.str(),
-         style: lO(OO)
-       }
+     function Ls(DD, JD, FD) {
+       return (JD = function(DD) {
+         var JD = function(DD) {
+           if ("object" != Bs(DD) || !DD) return DD;
+           var JD = DD[Symbol.toPrimitive];
+           if (void 0 !== JD) {
+             var FD = JD.call(DD, "string");
+             if ("object" != Bs(FD)) return FD;
+             throw new TypeError("@@toPrimitive must return a primitive value.")
+           }
+           return String(DD)
+         }(DD);
+         return "symbol" == Bs(JD) ? JD : JD + ""
+       }(JD)) in DD ? Object.defineProperty(DD, JD, {
+         value: FD,
+         enumerable: !0,
+ ... (3 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L729-L736` → after: `L631-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L631-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L631-L637) · [Before (L729-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L729-L736)

```diff
-     function uO(OO) {
-       const yO = OO.index(3);
-       return 0 === yO ? {
-         string: OO.str()
-       } : 1 === yO ? {
-         styledEntityName: mO(OO)
-       } : {
-         styledTranslatedText: oO(OO)
+     function Ss(DD, JD) {
+       var FD = Object.keys(DD);
+       if (Object.getOwnPropertySymbols) {
+         var kD = Object.getOwnPropertySymbols(DD);
+         JD && (kD = kD.filter((function(JD) {
+           return Object.getOwnPropertyDescriptor(DD, JD).enumerable
+         }))), FD.push.apply(FD, kD)
```

#### 48. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L741-L742` → after: `L643-L651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L643-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L643-L651) · [Before (L741-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L741-L742)

```diff
-       const yO = OO.index(3);
-       return 0 === yO ? null : 1 === yO ? OO.str() : OO.long()
+       for (var JD = 1; arguments.length > JD; JD++) {
+         var FD = null != arguments[JD] ? arguments[JD] : {};
+         JD % 2 ? Ss(Object(FD), !0).forEach((function(JD) {
+           Ls(DD, JD, FD[JD])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(FD)) : Ss(Object(FD)).forEach((function(JD) {
+           Object.defineProperty(DD, JD, Object.getOwnPropertyDescriptor(FD, JD))
+         }))
+       }
+       return DD
```

#### 49. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L746` → after: `L656-L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L656-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L656-L684) · [Before (L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L746)

```diff
-       return 0 === OO.index(2) ? null : OO.float()
+       var JD;
+       const FD = globalThis._posthogChunkIds,
+         kD = globalThis._debugIds;
+       if (!FD && !kD) return;
+       const sD = FD ? Object.keys(FD) : [],
+         UD = kD ? Object.keys(kD) : [];
+       if (cs && Zs(FD, sD, qs) && Zs(kD, UD, Is)) return cs;
+       qs = FD ? fs({}, FD) : void 0, Is = kD ? fs({}, kD) : void 0, cs = {}, null !== (JD = ns) && void 0 !== JD || (ns = {});
+       const xD = (JD, FD) => {
+         for (const sD of JD) {
+           const JD = FD[sD];
+           if (!JD) continue;
+           const UD = null == ns ? void 0 : ns[sD];
+           if (UD) {
+             cs[UD] = JD;
+             continue
+ ... (13 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L749-L750` → after: `L687-L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L687-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L687-L703) · [Before (L749-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L749-L750)

```diff
-     function NO(OO) {
-       return 0 === OO.index(2) ? null : function(OO) {
+     function Zs(DD, JD, FD) {
+       return DD && FD ? JD.length === Object.keys(FD).length && JD.every((JD => DD[JD] === FD[JD])) : DD === FD
+     }
+     var Vs = class {
+       constructor(DD, JD) {
+         let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
+         this.coercers = DD, this.stackParser = JD, this.modifiers = FD
+       }
+       buildFromUnknown(DD) {
+         let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         const FD = JD && JD.mechanism || {
+             handled: !0,
+             type: "generic"
+           },
+           kD = this.buildCoercingContext(FD, JD, 0).apply(DD),
+           sD = this.buildParsingContext(JD),
+ ... (1 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L752-L757` → after: `L705-L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L705-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L705-L706) · [Before (L752-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L752-L757)

```diff
-           color: iO(OO),
-           colour: iO(OO),
-           fontWeight: qO(OO),
-           fontStyle: iO(OO),
-           fontSize: iO(OO),
-           opacity: xO(OO)
+           $exception_list: this.convertToExceptionList(UD, FD),
+           $exception_level: "error"
```

#### 52. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L768` → after: `L709-L889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L709-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L709-L889) · [Before (L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L768)

```diff
-     }
+       modifyFrames(DD) {
+         var JD = this;
+         return gF((function*() {
+           for (const FD of DD) FD.stacktrace && FD.stacktrace.frames && LF(FD.stacktrace.frames) && (FD.stacktrace.frames = yield JD.applyModifiers(FD.stacktrace.frames));
+           return DD
+         }))()
+       }
+       coerceFallback(DD) {
+         var JD;
+         return {
+           type: "Error",
+           value: "Unknown error",
+           stack: null === (JD = DD.syntheticException) || void 0 === JD ? void 0 : JD.stack,
+           synthetic: !0
+         }
+       }
+ ... (165 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L771` → after: `L892-L894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L892-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L892-L894) · [Before (L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L771)

```diff
-       return OO.str()
+       if (!DD || "<anonymous>" === DD) return !1;
+       const JD = bs.exec(DD);
+       return !JD || Ts.includes(JD[1].toLowerCase())
```

#### 54. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L774-L775` → after: `L897-L904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L897-L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L897-L904) · [Before (L774-L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L774-L775)

```diff
-     function XO(OO) {
-       return OO.wh(YO)
+     function ms(DD, JD, FD, kD, sD) {
+       const UD = {
+         platform: DD,
+         filename: JD,
+         function: "<anonymous>" === FD ? "?" : FD,
+         in_app: is(JD)
+       };
+       return qF(kD) || (UD.lineno = kD), qF(sD) || (UD.colno = sD), UD
```

#### 55. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L778-L779` → after: `L946-L947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L946-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L946-L947) · [Before (L778-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L778-L779)

```diff
-     function aO(OO) {
-       return 0 === OO.index(2) ? null : XO(OO)
+     function gs(DD, JD) {
+       return DD.filename === JD.filename && DD.function === JD.function && DD.module === JD.module && DD.lineno === JD.lineno && DD.colno === JD.colno
```

#### 56. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L783-L789` → after: `L951-L965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L951-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L951-L965) · [Before (L783-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L783-L789)

```diff
-       return {
-         type: OO.str(),
-         progress: OO.float(),
-         width: iO(OO),
-         height: iO(OO),
-         colours: aO(OO),
-         backgroundColour: iO(OO)
+       for (let JD = 1; 10 >= JD; JD++) {
+         const FD = DD.length - 2 * JD;
+         if (0 > FD) break;
+         let kD = !0;
+         for (let sD = 0; JD > sD; sD++)
+           if (!gs(DD[FD + sD], DD[FD + JD + sD])) {
+             kD = !1;
+             break
+           } if (kD) {
+           for (let kD = 0; JD > kD; kD++) DD[FD + kD] = DD[FD + JD + kD];
+           return DD.length = FD + JD, {
+             start: FD,
+             length: JD
+           }
+         }
```

#### 57. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L793-L798` → after: `L969-L972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L969-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L969-L972) · [Before (L793-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L793-L798)

```diff
-     function PO(OO) {
-       return {
-         type: OO.str(),
-         action: OO.str(),
-         style: NO(OO)
-       }
+     function Ps(DD, JD) {
+       const FD = JD.start + JD.length,
+         kD = Os(DD, JD);
+       kD && DD.splice(FD + kD === DD.length ? FD : JD.start, kD)
```

#### 58. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L801-L817` → after: `L975-L978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L975-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L975-L978) · [Before (L801-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L801-L817)

```diff
-     function rO(OO) {
-       const yO = OO.index(7);
-       return 0 === yO ? {
-         string: OO.str()
-       } : 1 === yO ? {
-         entityName: mO(OO)
-       } : 2 === yO ? {
-         translatedText: oO(OO)
-       } : 3 === yO ? {
-         styledIcon: TO(OO)
-       } : 4 === yO ? {
-         QO: IO(OO)
-       } : 5 === yO ? {
-         styledProgressBar: CO(OO)
-       } : {
-         styledKeyBinding: PO(OO)
- ... (1 more removed lines; see GitHub link above)
+     function ls(DD, JD) {
+       let FD = JD.start;
+       for (; FD > 0 && gs(DD[FD - 1], DD[FD - 1 + JD.length]);) FD--;
+       return JD.start - FD
```

#### 59. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L820-L821` → after: `L981-L985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L981-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L981-L985) · [Before (L820-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L820-L821)

```diff
-     function WO(OO) {
-       return OO.wh(rO)
+     function Os(DD, JD) {
+       const FD = JD.start + JD.length;
+       let kD = FD;
+       for (; DD.length > kD && gs(DD[kD], DD[kD - JD.length]);) kD++;
+       return kD - FD
```

#### 60. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L825-L826` → after: `L988-L992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L988-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L988-L992) · [Before (L825-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L825-L826)

```diff
-     function eO(OO) {
-       return AO[OO.index(5)]
+     function Qs(DD, JD) {
+       const FD = JD[0];
+       let kD = DD.length - (FD ? ls(DD, FD) : 0);
+       for (const sD of JD) kD -= Os(DD, sD);
+       return kD
```

#### 61. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L829-L830` → after: `L995-L1001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L995-L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L995-L1001) · [Before (L829-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L829-L830)

```diff
-     function SO(OO) {
-       return 0 === OO.index(2) ? null : OO.double()
+     function Xs(DD, JD, FD) {
+       for (let kD = 0; DD.length > kD; kD++) {
+         const sD = DD[(JD + kD) % DD.length],
+           UD = DD[(FD + kD) % DD.length];
+         if (sD !== UD) return UD > sD
+       }
+       return !1
```

#### 62. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L832-L843` → after: `L1003-L1005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1003-L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L1003-L1005) · [Before (L832-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L832-L843)

```diff
- 
-     function MO(OO) {
-       return 0 === OO.index(2) ? null : function(OO) {
-         return {
-           lE: SO(OO),
-           TE: OO.double(),
-           uE: OO.double(),
-           qE: OO.bool(),
-           description: WO(OO),
-           xE: OO.str(),
-           scale: SO(OO),
-           rotation: SO(OO)
+     var ws = class {
+         match(DD) {
+           return this.isDOMException(DD) || this.isDOMError(DD)
```

#### 63. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L845-L861` → after: `L1007-L1015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1007-L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L1007-L1015) · [Before (L845-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L845-L861)

```diff
-       }(OO)
-     }
- 
-     function Oy(OO) {
-       return 0 === OO.index(2) ? null : OO.bool()
-     }
- 
-     function yy(OO) {
-       return 0 === OO.index(2) ? null : function(OO) {
-         return {
-           IE: OO.double(),
-           icon: OO.str(),
-           label: WO(OO),
-           YE: OO.bool(),
-           scale: SO(OO),
-           rotation: SO(OO),
- ... (1 more removed lines; see GitHub link above)
+         coerce(DD, JD) {
+           const FD = IF(DD.stack);
+           return {
+             type: this.getType(DD),
+             value: this.getValue(DD),
+             stack: FD ? DD.stack : void 0,
+             cause: DD.cause ? JD.next(DD.cause) : void 0,
+             synthetic: !1
+           }
```

#### 64. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L863-L879` → after: `L1017-L1018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1017-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L1017-L1018) · [Before (L863-L879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L863-L879)

```diff
-       }(OO)
-     }
- 
-     function Ey(OO) {
-       return 0 === OO.index(2) ? null : function(OO) {
-         return {
-           lE: SO(OO),
-           CE: OO.double(),
-           PE: OO.double(),
-           rE: OO.double(),
-           gravity: OO.double(),
-           WE: OO.double(),
-           AE: OO.double(),
-           eE: OO.double(),
-           qE: OO.bool(),
-           description: WO(OO),
- ... (1 more removed lines; see GitHub link above)
+         getType(DD) {
+           return this.isDOMError(DD) ? "DOMError" : "DOMException"
```

#### 65. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L881-L892` → after: `L1020-L1022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1020-L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L1020-L1022) · [Before (L881-L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L881-L892)

```diff
-       }(OO)
-     }
- 
-     function ky(OO) {
-       return 0 === OO.index(2) ? null : function(OO) {
-         return {
-           speed: OO.double(),
-           ME: OO.double(),
-           label: WO(OO),
-           icon: iO(OO),
-           scale: SO(OO),
-           rotation: SO(OO)
+         getValue(DD) {
+           const JD = DD.name || (this.isDOMError(DD) ? "DOMError" : "DOMException");
+           return DD.message ? `${JD}: ${DD.message}` : JD
```

#### 66. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L894-L902` → after: `L1024-L1097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1024-L1097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L1024-L1097) · [Before (L894-L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L894-L902)

```diff
-       }(OO)
-     }
- 
-     function Ly(OO) {
-       return 0 === OO.index(2) ? null : OO.long()
-     }
- 
-     function zy(OO) {
-       return 0 === OO.index(2) ? null : function(OO) {
+         isDOMException(DD) {
+           return EF(DD, "DOMException")
+         }
+         isDOMError(DD) {
+           return EF(DD, "DOMError")
+         }
+       },
+       Ws = class {
+         match(DD) {
+           return YF(DD)
+         }
+         coerce(DD, JD) {
+           var FD;
+           const kD = this.getStack(DD),
+             sD = void 0 === kD ? null === (FD = JD.syntheticException) || void 0 === FD ? void 0 : FD.stack : void 0,
+             UD = !!sD;
+ ... (58 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L904-L909` → after: `L1099-L1102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1099-L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L1099-L1102) · [Before (L904-L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L904-L909)

```diff
-           yk: OO.long(),
-           Ek: OO.double(),
-           kk: OO.double(),
-           Lk: Ly(OO),
-           label: WO(OO),
-           icon: iO(OO)
+           type: null != kD ? kD : "Error",
+           value: null != sD ? sD : DD,
+           stack: null === (FD = JD.syntheticException) || void 0 === FD ? void 0 : FD.stack,
+           synthetic: !0
```

#### 68. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L911-L912` → after: `L1104-L1112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1104-L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L1104-L1112) · [Before (L911-L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L911-L912)

```diff
-       }(OO)
-     }
+       }
+       getInfos(DD) {
+         let JD = "Error",
+           FD = DD;
+         const kD = DD.match(DU);
+         return kD && (JD = kD[1], FD = kD[2]), [JD, FD]
+       }
+     };
+     const FU = ["fatal", "error", "warning", "log", "info", "debug"];
```

#### 69. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L915-L921` → after: `L1115-L1120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1115-L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L1115-L1120) · [Before (L915-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L915-L921)

```diff
-       return {
-         type: eO(OO),
-         progressBar: MO(OO),
-         timedClick: yy(OO),
-         gravityBar: Ey(OO),
-         precisionBar: ky(OO),
-         rhythmClick: zy(OO)
+       let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
+       const FD = Object.keys(DD);
+       if (FD.sort(), !FD.length) return "[object has no keys]";
+       for (let kD = FD.length; kD > 0; kD--) {
+         const DD = FD.slice(0, kD).join(", ");
+         if (JD >= DD.length) return kD === FD.length ? DD : DD.length > JD ? `${DD.slice(0,JD)}...` : DD
```

#### 70. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L924` → after: `L1124-L1245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1124-L1245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L1124-L1245) · [Before (L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L924)

```diff
-     const dy = ["playerGone", "rateLimited"];
+     var sU = class {
+         match(DD) {
+           return "object" == typeof DD && null !== DD
+         }
+         coerce(DD, JD) {
+           var FD, kD;
+           const sD = this.getErrorPropertyFromObject(DD);
+           return sD ? JD.apply(sD) : {
+             type: this.getType(DD),
+             value: this.getValue(DD),
+             stack: null !== (FD = this.getStack(DD)) && void 0 !== FD ? FD : null === (kD = JD.syntheticException) || void 0 === kD ? void 0 : kD.stack,
+             level: this.isSeverityLevel(DD.level) ? DD.level : "error",
+             synthetic: !0
+           }
+         }
+         getType(DD) {
+ ... (106 more added lines; see GitHub link above)
```

#### 71. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L927-L929` → after: `L1248-L1252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1248-L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L1248-L1252) · [Before (L927-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L927-L929)

```diff
-       return 0 === OO.index(2) ? null : function(OO) {
-         return dy[OO.index(2)]
-       }(OO)
+       var JD;
+       return DD ? {
+         enabled: null !== (JD = DD.enabled) && void 0 !== JD ? JD : jU.enabled,
+         max_bytes: yU(DD.max_bytes, jU.max_bytes)
+       } : fs({}, jU)
```

#### 72. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L932-L933` → after: `L1315-L1318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1315-L1318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L1315-L1318) · [Before (L932-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L932-L933)

```diff
-     function Hy(OO) {
-       return OO.float()
+     function yU(DD, JD) {
+       if (!VF(DD) || 1 / 0 === DD || -1 / 0 === DD) return JD;
+       const FD = Math.floor(DD);
+       return 0 > FD ? JD : FD
```

#### 73. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L937` → after: `L1330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L1330) · [Before (L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L937)

```diff
-       return OO.wh(Hy)
+       return "string" == typeof DD || DD
```

#### 74. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L941` → after: `L1334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L1334) · [Before (L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L941)

```diff
-       return 0 === OO.index(2) ? null : Qy(OO)
+       return "string" == typeof DD ? DD : void 0
```

#### 75. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L944-L945` → after: `L1372-L1396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1372-L1396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L1372-L1396) · [Before (L944-L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L944-L945)

```diff
-     function Vy(OO) {
-       return 0 === OO.index(2) ? null : WO(OO)
+     function ZU() {
+       return ZU = gF((function*(DD) {
+         let JD = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           FD = arguments.length > 2 ? arguments[2] : void 0;
+         try {
+           const JD = (new TextEncoder).encode(DD),
+             FD = new globalThis.CompressionStream("gzip"),
+             sD = FD.writable.getWriter(),
+             UD = sD.write(JD).then((() => sD.close())).catch((kD = gF((function*(DD) {
+               try {
+                 yield sD.abort(DD)
+               } catch (DD) {}
+               throw DD
+             })), function(DD) {
+               return kD.apply(this, arguments)
+             })),
+ ... (9 more added lines; see GitHub link above)
```

#### 76. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L948-L949` → after: `L1399-L1414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1399-L1414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L1399-L1414) · [Before (L948-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L948-L949)

```diff
-     function ty(OO) {
-       return OO.long()
+     function VU(DD, JD) {
+       if (null == DD) return {};
+       var FD, kD, sD = function(DD, JD) {
+         if (null == DD) return {};
+         var FD = {};
+         for (var kD in DD)
+           if ({}.hasOwnProperty.call(DD, kD)) {
+             if (JD.includes(kD)) continue;
+             FD[kD] = DD[kD]
+           } return FD
+       }(DD, JD);
+       if (Object.getOwnPropertySymbols) {
+         var UD = Object.getOwnPropertySymbols(DD);
+         for (kD = 0; UD.length > kD; kD++) JD.includes(FD = UD[kD]) || {}.propertyIsEnumerable.call(DD, FD) && (sD[FD] = DD[FD])
+       }
+       return sD
```

#### 77. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L953-L955` → after: `L1443-L1445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1443-L1445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L1443-L1445) · [Before (L953-L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L953-L955)

```diff
-       return 0 === OO.index(2) ? null : function(OO) {
-         return OO.wh(ty)
-       }(OO)
+       return function(DD) {
+         return MU.test(DD)
+       }(DD) || vU.test(DD) || PU.test(DD)
```

#### 78. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L959-L964` → after: `L1449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L1449) · [Before (L959-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L959-L964)

```diff
-       return 0 === OO.index(2) ? null : function(OO) {
-         return {
-           AO: OO.str(),
-           Ey: OO.long()
-         }
-       }(OO)
+       return DD.split("&", 129).length > 128
```

#### 79. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L967-L969` → after: `L1452-L1458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1452-L1458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L1452-L1458) · [Before (L967-L969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L967-L969)

```diff
-     function by(OO) {
-       const yO = OO.index(3);
-       return 0 === yO ? null : 1 === yO ? OO.str() : oO(OO)
+     function sx(DD, JD, FD) {
+       return Fx(DD) || JD.includes(";") && function(DD) {
+         return DD.split(";").some((DD => Fx(DD.split("=", 1)[0])))
+       }(JD) ? bU : RU.test(JD) ? FD ? zx(JD, {
+         allowNestedUrls: !1,
+         stripPunctuation: !0
+       }) : bU : JD
```

#### 80. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L972` → after: `L1461-L1471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1461-L1471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L1461-L1471) · [Before (L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L972)

```diff
-     function Dy(OO) {
+     function Ux(DD, JD) {
+       const FD = new URLSearchParams;
+       let kD = !1,
+         sD = !1;
+       for (const [UD, xD] of new URLSearchParams(DD)) {
+         const DD = jx(UD),
+           dD = jx(xD);
+         kD || (kD = DD !== UD || dD !== xD);
+         const uD = sx(DD, dD, JD);
+         kD || (kD = uD !== dD), sD = Fx(DD) || uD !== dD, FD.append(DD, uD)
+       }
```

#### 81. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L974-L976` → after: `L1473-L1475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1473-L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L1473-L1475) · [Before (L974-L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L974-L976)

```diff
-         zk: OO.str(),
-         nk: OO.str(),
-         dk: OO.str()
+         changed: kD,
+         lastFieldSensitive: sD,
+         serialized: FD.toString()
```

#### 82. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L980` → after: `L1479-L1484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1479-L1484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L1479-L1484) · [Before (L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L980)

```diff
-     function Uy(OO) {
+     function xx(DD, JD) {
+       if (!DD.includes("=")) return {
+         value: dx(DD, JD),
+         lastFieldSensitive: !1
+       };
+       const FD = Ux(DD, JD);
```

#### 83. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L982-L985` → after: `L1486-L1487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1486-L1487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L1486-L1487) · [Before (L982-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L982-L985)

```diff
-         RO: OO.str(),
-         KO: iO(OO),
-         cO: iO(OO),
-         FO: XO(OO)
+         value: FD.changed ? FD.serialized : DD,
+         lastFieldSensitive: FD.lastFieldSensitive
```

#### 84. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L989-L990` → after: `L1491-L1495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1491-L1495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L1491-L1495) · [Before (L989-L990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L989-L990)

```diff
-     function Ry(OO) {
-       return OO.wh(Uy)
+     function dx(DD, JD) {
+       return JD ? zx(DD, {
+         allowNestedUrls: !1,
+         stripPunctuation: !0
+       }) : RU.test(DD) ? bU : DD
```

#### 85. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L993-L998` → after: `L1498-L1523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1498-L1523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L1498-L1523) · [Before (L993-L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L993-L998)

```diff
-     function Ky(OO) {
-       return {
-         ck: OO.str(),
-         x: OO.long(),
-         y: OO.long(),
-         z: OO.long()
+     function ux(DD, JD, FD) {
+       return "#" === DD ? !JD.fragment && (JD.fragment = !0) : "?" === DD && (JD.fragment ? "=" !== FD && !JD.fragmentQuery && (JD.fragmentQuery = !0) : !JD.query && (JD.query = !0))
+     }
+ 
+     function px(DD, JD) {
+       var FD;
+       if (DD.length > 8192 && oU.test(DD)) return bU;
+       const {
+         address: kD,
+         suffix: sD
+       } = JD.stripPunctuation ? function(DD) {
+         let JD = DD.length;
+         for (; JD > 0 && ".,;:!?)]}'".includes(DD[JD - 1]);) JD--;
+         return {
+           address: DD.slice(0, JD),
+           suffix: DD.slice(JD)
+ ... (10 more added lines; see GitHub link above)
```

#### 86. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1002-L1003` → after: `L1555-L1585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1555-L1585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L1555-L1585) · [Before (L1002-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L1002-L1003)

```diff
-     function cy(OO) {
-       return OO.wh(Ky)
+     function zx(DD, JD) {
+       return DD.replace(NU, (FD => function(DD, JD) {
+         const FD = function(DD) {
+           if (!DD.includes("://")) return [];
+           const JD = [...DD.matchAll(gU)].map((DD => DD.index)),
+             FD = [],
+             kD = {
+               query: !1,
+               fragment: !1,
+               fragmentQuery: !1
+             };
+           let sD = 0,
+             UD = !1,
+             xD = "";
+           for (let dD = 0; DD.length > dD && JD.length > sD; dD++) {
+             JD[sD] === dD && (dD > 0 && "=" !== xD && FD.push(dD), sD++);
+ ... (15 more added lines; see GitHub link above)
```

#### 87. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1007-L1013` → after: `L1589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L1589) · [Before (L1007-L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L1007-L1013)

```diff
-       return 0 === OO.index(2) ? null : function(OO) {
-         return {
-           ak: OO.float(),
-           Ck: OO.long(),
-           Pk: OO.long()
-         }
-       }(OO)
+       return DD.replace(YU, bU)
```

#### 88. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1017-L1025` → after: `L1593-L1598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1593-L1598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L1593-L1598) · [Before (L1017-L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L1017-L1025)

```diff
-       return {
-         blockName: OO.str(),
-         Tk: OO.bool(),
-         uk: OO.bool(),
-         qk: OO.bool(),
-         xk: OO.float(),
-         Nk: OO.float(),
-         Ik: OO.long(),
-         Yk: Fy(OO)
+       let JD = 0,
+         FD = !1;
+       for (let kD = DD.length - 1; kD >= 0; kD--) {
+         let sD = DD.charCodeAt(kD) - 48;
+         if (0 > sD || sD > 9) return !1;
+         FD && (sD *= 2, sD > 9 && (sD -= 9)), JD += sD, FD = !FD
```

#### 89. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1030-L1032` → after: `L1604-L1619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1604-L1619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L1604-L1619) · [Before (L1030-L1032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L1030-L1032)

```diff
-       return 0 === OO.index(2) ? null : function(OO) {
-         return OO.wh(fy)
-       }(OO)
+       const JD = [];
+       for (let UD = AU.exec(DD); null !== UD; UD = AU.exec(DD)) JD.push({
+         digits: UD[0],
+         start: UD.index,
+         end: UD.index + UD[0].length
+       });
+       let FD = "",
+         kD = 0,
+         sD = 0;
+       for (; JD.length > sD;) {
+         let UD = "",
+           xD = -1;
+         for (let DD = sD; JD.length > DD && (UD += JD[DD].digits, 19 >= UD.length); DD++) UD.length >= 13 && tx(UD) && (xD = DD);
+         0 > xD ? sD++ : (FD += DD.slice(kD, JD[sD].start) + bU, kD = JD[xD].end, sD = xD + 1)
+       }
+       return FD + DD.slice(kD)
```

#### 90. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1035-L1038` → after: `L1623-L1630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1623-L1630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L1623-L1630) · [Before (L1035-L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L1035-L1038)

```diff
-     function Zy(OO) {
-       return {
-         sk: OO.str(),
-         ik: Gy(OO)
+     function hx(DD, JD) {
+       try {
+         return Bx(DD, JD, {
+           ancestors: new WeakSet,
+           remainingNodes: 1e4
+         }, 0)
+       } catch (DD) {
+         return []
```

#### 91. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1042` → after: `L1634-L1713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1634-L1713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L1634-L1713) · [Before (L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L1042)

```diff
-     function vy(OO) {
+     function rx(DD, JD, FD, kD) {
+       if (0 >= FD.remainingNodes) return {
+         stringValue: ks
+       };
+       if (FD.remainingNodes--, TF(DD)) return {
+         boolValue: DD
+       };
+       if ("bigint" == typeof DD) return function(DD, JD) {
+         const FD = DD.toString(),
+           kD = BigInt("9223372036854775808");
+         return DD >= kD || -kD > DD ? (null == JD || JD.debug(`Attribute ${FD} is outside the int64 range; encoding it as a string`), {
+           stringValue: FD
+         }) : {
+           intValue: FD
+         }
+       }(DD, JD);
+ ... (64 more added lines; see GitHub link above)
```

#### 92. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1044-L1045` → after: `L1715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L1715) · [Before (L1044-L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L1044-L1045)

```diff
-         blockName: OO.str(),
-         frequency: OO.float()
+         stringValue: Us(String(DD))
```

#### 93. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1049-L1050` → after: `L1719-L1785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1719-L1785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L1719-L1785) · [Before (L1049-L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L1049-L1050)

```diff
-     function Jy(OO) {
-       return OO.wh(vy)
+     function Gx(DD, JD, FD, kD) {
+       const sD = [],
+         UD = Math.min(DD.length, 1e3);
+       let xD = 0;
+       for (; UD > xD && FD.remainingNodes > 0; xD++) try {
+         const UD = xD in DD ? DD[xD] : void 0;
+         if (ZF(UD)) continue;
+         sD.push(rx(UD, JD, FD, kD))
+       } catch (DD) {
+         sD.push({
+           stringValue: ss
+         })
+       }
+       return DD.length > xD && sD.push({
+         stringValue: ks
+       }), sD
+ ... (51 more added lines; see GitHub link above)
```

#### 94. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1054-L1058` → after: `L1830-L1833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1830-L1833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L1830-L1833) · [Before (L1054-L1058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L1054-L1058)

```diff
-       return {
-         Ak: OO.str(),
-         ek: OO.str(),
-         frequency: OO.float(),
-         Sk: Jy(OO)
+       try {
+         return Us(String(DD))
+       } catch (DD) {
+         return ss
```

#### 95. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1062-L1063` → after: `L1837-L1883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1837-L1883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L1837-L1883) · [Before (L1062-L1063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L1062-L1063)

```diff
-     function my(OO) {
-       return OO.wh(py)
+     function Cx(DD, JD, FD, kD) {
+       const sD = DD.level || "info",
+         {
+           text: UD,
+           number: xD
+         } = qx[sD] || Ix,
+         dD = function() {
+           let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
+           return String(DD) + "000000"
+         }(VF(kD) ? kD : void 0),
+         uD = {};
+       JD.distinctId && (uD.posthogDistinctId = JD.distinctId), JD.sessionId && (uD.sessionId = JD.sessionId), JD.windowId && (uD["window.id"] = JD.windowId), ZF(JD.sessionStartTimestamp) || (uD.sessionStartTimestamp = String(JD.sessionStartTimestamp)), ZF(JD.lastActivityTimestamp … [truncated]
+       const pD = fs({}, uD),
+         zD = DD.attributes;
+       if (zD) {
+         let DD = [];
+ ... (31 more added lines; see GitHub link above)
```

#### 96. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1066` → after: `L1886-L1890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1886-L1890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/330.js#L1886-L1890) · [Before (L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/330.js#L1066)

```diff
-     function jy(OO) {
+     function Zx(DD, JD, FD) {
+       return Lx(DD, JD, FD)
+     }
+ 
+     function Vx(DD, JD, FD, kD) {
```
