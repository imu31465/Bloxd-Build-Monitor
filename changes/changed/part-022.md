# Changed — Bundle Modifications Report (Part 022 / 084)

- **Updated at**: `2026-12-08T00:10 JST`
- **Part**: `22 / 84` (**282** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 021](part-021.md) · [Part 023 →](part-023.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/327.js` (tjvbl.ddc90569 → c6caxy.bad429cd · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/327.js` (94 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9)

#### 19. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L615-L617` → after: `L415-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L415-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L415-L426) · [Before (L615-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L615-L617)

```diff
-             if (["audio", "video"].includes(BF)) {
-               const cF = JF;
-               cF.rr_mediaState = FF.paused ? "paused" : "played", cF.rr_mediaCurrentTime = FF.currentTime, cF.rr_mediaPlaybackRate = FF.playbackRate, cF.rr_mediaMuted = FF.muted, cF.rr_mediaLoop = FF.loop, cF.rr_mediaVolume = FF.volume
+           },
+           metadata: Lb
+         }, Eb, Ob), (0, Yb.i)(null, null, Nb, {
+           kind: "field",
+           name: "_shadowEnabled",
+           static: !1,
+           private: !1,
+           access: {
+             has: bb => "_shadowEnabled" in bb,
+             get: bb => bb._shadowEnabled,
+             set: (bb, Lb) => {
+               bb._shadowEnabled = Lb
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L619-L629` → after: `L428-L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L428-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L428-L439) · [Before (L619-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L619-L629)

```diff
-             QF || (FF.scrollLeft && (JF.rr_scrollLeft = FF.scrollLeft), FF.scrollTop && (JF.rr_scrollTop = FF.scrollTop));
-             if (zF) {
-               const {
-                 width: cF,
-                 height: IF
-               } = FF.getBoundingClientRect();
-               JF = {
-                 class: JF.class,
-                 rr_width: `${cF}px`,
-                 rr_height: `${IF}px`
-               }
+           },
+           metadata: Lb
+         }, tb, Cb), (0, Yb.i)(null, null, sb, {
+           kind: "field",
+           name: "_excludeWithLayerMask",
+           static: !1,
+           private: !1,
+           access: {
+             has: bb => "_excludeWithLayerMask" in bb,
+             get: bb => bb._excludeWithLayerMask,
+             set: (bb, Lb) => {
+               bb._excludeWithLayerMask = Lb
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L631-L644` → after: `L441-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L441-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L441-L452) · [Before (L631-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L631-L644)

```diff
-             "iframe" !== BF || kF(JF.src) || (FF.contentDocument || (JF.rr_src = JF.src), delete JF.src);
-             let VF;
-             try {
-               customElements.get(BF) && (VF = !0)
-             } catch (tF) {}
-             return {
-               type: bF.Element,
-               tagName: BF,
-               attributes: JF,
-               childNodes: [],
-               isSVG: vF(FF) || void 0,
-               needBlock: zF,
-               rootId: YF,
-               isCustom: VF
+           },
+           metadata: Lb
+         }, qb, ub), (0, Yb.i)(null, null, xb, {
+           kind: "field",
+           name: "_includeOnlyWithLayerMask",
+           static: !1,
+           private: !1,
+           access: {
+             has: bb => "_includeOnlyWithLayerMask" in bb,
+             get: bb => bb._includeOnlyWithLayerMask,
+             set: (bb, Lb) => {
+               bb._includeOnlyWithLayerMask = Lb
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L646-L676` → after: `L454-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L454-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L454-L465) · [Before (L646-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L646-L676)

```diff
-           }(FF, {
-             doc: IF,
-             blockClass: sF,
-             blockSelector: AF,
-             inlineStylesheet: iF,
-             maskInputOptions: oF,
-             maskInputFn: GF,
-             dataURLOptions: kF,
-             inlineImages: QF,
-             recordCanvas: YF,
-             keepIframeSrcFn: zF,
-             newlyAddedElement: BF,
-             rootId: SF
-           });
-         case FF.TEXT_NODE:
-           return function(FF, cF) {
- ... (15 more removed lines; see GitHub link above)
+           },
+           metadata: Lb
+         }, cb, yb), (0, Yb.i)(null, null, zb, {
+           kind: "field",
+           name: "_lightmapMode",
+           static: !1,
+           private: !1,
+           access: {
+             has: bb => "_lightmapMode" in bb,
+             get: bb => bb._lightmapMode,
+             set: (bb, Lb) => {
+               bb._lightmapMode = Lb
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L678-L694` → after: `L467-L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L467-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L467-L491) · [Before (L678-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L678-L694)

```diff
-           }(FF, {
-             doc: IF,
-             needsMask: uF,
-             maskTextFn: rF,
-             rootId: SF,
-             cssCaptured: JF
-           });
-         case FF.CDATA_SECTION_NODE:
-           return {
-             type: bF.CDATA, textContent: "", rootId: SF
-           };
-         case FF.COMMENT_NODE:
-           return {
-             type: bF.Comment, textContent: VF.textContent(FF) || "", rootId: SF
-           };
-         default:
- ... (1 more removed lines; see GitHub link above)
+           },
+           metadata: Lb
+         }, Wb, Db), Lb && Object.defineProperty(bb, Symbol.metadata, {
+           enumerable: !0,
+           configurable: !0,
+           writable: !0,
+           value: Lb
+         })
+       })(), bb.FALLOFF_DEFAULT = Ab.c.FALLOFF_DEFAULT, bb.FALLOFF_PHYSICAL = Ab.c.FALLOFF_PHYSICAL, bb.FALLOFF_GLTF = Ab.c.FALLOFF_GLTF, bb.FALLOFF_STANDARD = Ab.c.FALLOFF_STANDARD, bb.LIGHTMAP_DEFAULT = Ab.c.LIGHTMAP_DEFAULT, bb.LIGHTMAP_SPECULAR = Ab.c.LIGHTMAP_SPECULAR, bb.LIG … [truncated]
+     })()
+   },
+   44415: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => Fb
+     });
+     var Yb = Qb(44185),
+ ... (9 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L697-L832` → after: `L494-L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L494-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L494-L508) · [Before (L697-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L697-L832)

```diff
- 
-     function uc(FF) {
-       return void 0 === FF || null === FF ? "" : FF.toLowerCase()
-     }
- 
-     function ic(FF) {
-       return !0 === FF || "all" === FF ? {
-         script: !0,
-         comment: !0,
-         headFavicon: !0,
-         headWhitespace: !0,
-         headMetaSocial: !0,
-         headMetaRobots: !0,
-         headMetaHttpEquiv: !0,
-         headMetaVerification: !0,
-         headMetaAuthorship: "all" === FF,
- ... (120 more removed lines; see GitHub link above)
+     let Fb = (() => {
+       var bb;
+       let Lb, Qb, Fb, wb, Xb, Gb = [],
+         Tb = [],
+         kb = [],
+         ib = [],
+         ab = [],
+         lb = [],
+         Nb = [],
+         sb = [],
+         xb = [],
+         zb = [];
+       return bb = class {
+         static AddNodeConstructor(bb, Lb) {
+           this._NodeConstructors[bb] = Lb
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L834-L849` → after: `L510-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L510-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L510-L512) · [Before (L834-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L834-L849)

```diff
-         let RF = null;
-         if (tF(FF) && (RF = VF.shadowRoot(FF)))
-           for (const FF of Array.from(VF.childNodes(RF))) {
-             const IF = bc(FF, cF);
-             IF && (pF(RF) && (IF.isShadow = !0), XF.childNodes.push(IF))
-           }
-       }
-       const lF = VF.parentNode(FF);
-       return lF && RF(lF) && pF(lF) && (XF.isShadow = !0), XF.type === bF.Element && "iframe" === XF.tagName && function(FF, cF, IF) {
-         const KF = FF.contentWindow;
-         if (!KF) return;
-         let sF, AF = !1;
-         try {
-           sF = KF.document.readyState
-         } catch (iF) {
-           return
+         static Construct(bb, Lb, Qb, Yb) {
+           const Vb = this._NodeConstructors[bb];
+           return Vb ? Vb(Lb, Qb, Yb) : null
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L851-L857` → after: `L514-L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L514-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L514-L515) · [Before (L851-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L851-L857)

```diff
-         if ("complete" !== sF) {
-           const KF = setTimeout((() => {
-             AF || (cF(), AF = !0)
-           }), IF);
-           return void FF.addEventListener("load", (() => {
-             clearTimeout(KF), AF = !0, cF()
-           }))
+         set accessibilityTag(bb) {
+           this._accessibilityTag = bb, this.onAccessibilityTagChangedObservable.notifyObservers(bb)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L859-L890` → after: `L517-L518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L517-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L517-L518) · [Before (L859-L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L859-L890)

```diff
-         const uF = "about:blank";
-         if (KF.location.href !== uF || FF.src === uF || "" === FF.src) return setTimeout(cF, 0), FF.addEventListener("load", cF);
-         FF.addEventListener("load", cF)
-       }(FF, (() => {
-         const cF = FF.contentDocument;
-         if (cF && fF) {
-           const IF = bc(cF, {
-             doc: cF,
-             mirror: KF,
-             blockClass: sF,
-             blockSelector: AF,
-             needsMask: aF,
-             maskTextClass: uF,
-             maskTextSelector: iF,
-             skipChild: !1,
-             inlineStylesheet: rF,
- ... (16 more removed lines; see GitHub link above)
+         get accessibilityTag() {
+           return this._accessibilityTag
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L892-L897` → after: `L520-L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L520-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L520-L521) · [Before (L892-L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L892-L897)

```diff
-       }), MF), XF.type === bF.Element && "link" === XF.tagName && "string" === typeof XF.attributes.rel && ("stylesheet" === XF.attributes.rel || "preload" === XF.attributes.rel && "string" === typeof XF.attributes.href && "css" === qF(XF.attributes.href)) && function(FF, cF, IF) … [truncated]
-         let KF, sF = !1;
-         try {
-           KF = FF.sheet
-         } catch (uF) {
-           return
+         get doNotSerialize() {
+           return !!this._nodeDataStorage._doNotSerialize || !!this._parentNode && this._parentNode.doNotSerialize
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L899-L933` → after: `L523-L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L523-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L523-L524) · [Before (L899-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L899-L933)

```diff
-         if (KF) return;
-         const AF = setTimeout((() => {
-           sF || (cF(), sF = !0)
-         }), IF);
-         FF.addEventListener("load", (() => {
-           clearTimeout(AF), sF = !0, cF()
-         }))
-       }(FF, (() => {
-         if (eF) {
-           const cF = bc(FF, {
-             doc: IF,
-             mirror: KF,
-             blockClass: sF,
-             blockSelector: AF,
-             needsMask: aF,
-             maskTextClass: uF,
- ... (19 more removed lines; see GitHub link above)
+         set doNotSerialize(bb) {
+           this._nodeDataStorage._doNotSerialize = bb
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L935-L957` → after: `L526-L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L526-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L526-L527) · [Before (L935-L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L935-L957)

```diff
-       }), DF), XF
-     }
-     const oc = new RegExp(/(max|min)-device-(width|height)/.source, "g"),
-       rc = {
-         postcssPlugin: "postcss-custom-selectors",
-         prepare: () => ({
-           postcssPlugin: "postcss-custom-selectors",
-           AtRule: function(FF) {
-             FF.params.match(oc) && (FF.params = FF.params.replace(oc, "$1-$2"))
-           }
-         })
-       },
-       Gc = {
-         postcssPlugin: "postcss-hover-classes",
-         prepare: function() {
-           const FF = [];
- ... (7 more removed lines; see GitHub link above)
+         nC() {
+           return this._nodeDataStorage._isDisposed
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L959-L1021` → after: `L529-L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L529-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L529-L533) · [Before (L959-L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L959-L1021)

```diff
-       };
- 
-     function kc(FF) {
-       return FF && FF.__esModule && Object.prototype.hasOwnProperty.call(FF, "default") ? FF.default : FF
-     }
- 
-     function Qc(FF) {
-       if (FF.__esModule) return FF;
-       var cF = FF.default;
-       if ("function" == typeof cF) {
-         var IF = function FF() {
-           return this instanceof FF ? Reflect.construct(cF, arguments, this.constructor) : cF.apply(this, arguments)
-         };
-         IF.prototype = cF.prototype
-       } else IF = {};
-       return Object.defineProperty(IF, "__esModule", {
- ... (47 more removed lines; see GitHub link above)
+         set parent(bb) {
+           if (this._parentNode === bb) return;
+           const Lb = this._parentNode;
+           if (this._parentNode && void 0 !== this._parentNode._children && null !== this._parentNode._children) {
+             const Lb = this._parentNode._children.indexOf(this); - 1 !== Lb && this._parentNode._children.splice(Lb, 1), bb || this._nodeDataStorage._isDisposed || this._addToSceneRootNodes()
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L1023-L1041` → after: `L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L535) · [Before (L1023-L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L1023-L1041)

```diff
-         };
-       return zc.exports = cF(), zc.exports.createColors = cF, zc.exports
-     }
-     const Jc = Qc(Object.freeze(Object.defineProperty({
-       __proto__: null,
-       default: {}
-     }, Symbol.toStringTag, {
-       value: "Module"
-     })));
-     var Sc, Vc;
- 
-     function tc() {
-       if (Vc) return Sc;
-       Vc = 1;
-       let FF = Bc(),
-         cF = Jc;
- ... (3 more removed lines; see GitHub link above)
+           this._parentNode = bb, this._isDirty = !0, this._parentNode && (void 0 !== this._parentNode._children && null !== this._parentNode._children || (this._parentNode._children = new Array), this._parentNode._children.push(this), Lb || this._removeFromSceneRootNodes()), this … [truncated]
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L1043-L1044` → after: `L537-L538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L537-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L537-L538) · [Before (L1043-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L1043-L1044)

```diff
-         setMessage() {
-           this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
+         get parent() {
+           return this._parentNode
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L1046-L1070` → after: `L540-L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L540-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L540-L541) · [Before (L1046-L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L1046-L1070)

```diff
-         showSourceCode(IF) {
-           if (!this.source) return "";
-           let KF = this.source;
-           null == IF && (IF = FF.isColorSupported), cF && IF && (KF = cF(KF));
-           let sF, AF, uF = KF.split(/\r?\n/),
-             iF = Math.max(this.line - 3, 0),
-             bF = Math.min(this.line + 2, uF.length),
-             oF = String(bF).length;
-           if (IF) {
-             let {
-               bold: cF,
-               gray: IF,
-               red: KF
-             } = FF.createColors(!0);
-             sF = FF => cF(KF(FF)), AF = FF => IF(FF)
-           } else sF = AF = FF => FF;
- ... (9 more removed lines; see GitHub link above)
+         get inheritVisibility() {
+           return this._nodeDataStorage._inheritVisibility
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L1072-L1074` → after: `L543-L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L543-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L543-L544) · [Before (L1072-L1074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L1072-L1074)

```diff
-         toString() {
-           let FF = this.showSourceCode();
-           return FF && (FF = "\n\n" + FF + "\n"), this.name + ": " + this.message + FF
+         set inheritVisibility(bb) {
+           this._nodeDataStorage._inheritVisibility = bb
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L1076-L1104` → after: `L546-L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L546-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L546-L547) · [Before (L1076-L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L1076-L1104)

```diff
-       }
-       return Sc = IF, IF.default = IF, Sc
-     }
-     var Rc, pc, fc, Mc, ec, Dc, Lc, Cc, xc, ac, qc, Pc, Tc, dc, Xc, yc, lc, Hc, Oc, Uc, hc, mc, nc, Zc, jc, Nc, wc, Ec, gc, Wc, vc, FI, cI, II, KI, sI, AI, uI, iI, bI, oI, rI, GI, kI, QI, YI, zI, BI, JI, SI, VI, tI, RI, pI = {};
- 
-     function fI() {
-       return Rc || (Rc = 1, pI.isClean = Symbol("isClean"), pI.my = Symbol("my")), pI
-     }
- 
-     function MI() {
-       if (fc) return pc;
-       fc = 1;
-       const FF = {
-         after: "\n",
-         beforeClose: "\n",
-         beforeComment: "\n",
- ... (13 more removed lines; see GitHub link above)
+         get isVisible() {
+           return !(this.inheritVisibility && this._parentNode && !this._parentNode.isVisible) && this._nodeDataStorage._isVisible
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L1106-L1113` → after: `L549-L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L549-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L549-L550) · [Before (L1106-L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L1106-L1113)

```diff
-         atrule(FF, cF) {
-           let IF = "@" + FF.name,
-             KF = FF.params ? this.rawValue(FF, "params") : "";
-           if ("undefined" !== typeof FF.raws.afterName ? IF += FF.raws.afterName : KF && (IF += " "), FF.nodes) this.block(FF, IF + KF);
-           else {
-             let sF = (FF.raws.between || "") + (cF ? ";" : "");
-             this.builder(IF + KF + sF, FF)
-           }
+         set isVisible(bb) {
+           this._nodeDataStorage._isVisible = bb
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L1115-L1126` → after: `L552-L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L552-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L552-L553) · [Before (L1115-L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L1115-L1126)

```diff
-         beforeAfter(FF, cF) {
-           let IF;
-           IF = "decl" === FF.type ? this.raw(FF, null, "beforeDecl") : "comment" === FF.type ? this.raw(FF, null, "beforeComment") : "before" === cF ? this.raw(FF, null, "beforeRule") : this.raw(FF, null, "beforeClose");
-           let KF = FF.parent,
-             sF = 0;
-           for (; KF && "root" !== KF.type;) sF += 1, KF = KF.parent;
-           if (IF.includes("\n")) {
-             let cF = this.raw(FF, null, "indent");
-             if (cF.length)
-               for (let FF = 0; FF < sF; FF++) IF += cF
-           }
-           return IF
+         _serializeAsParent(bb) {
+           bb.parentId = this.uniqueId
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L1128-L1130` → after: `L555-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L555-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L555-L556) · [Before (L1128-L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L1128-L1130)

```diff
-         block(FF, cF) {
-           let IF, KF = this.raw(FF, "between", "beforeOpen");
-           this.builder(cF + KF + "{", FF, "start"), FF.nodes && FF.nodes.length ? (this.body(FF), IF = this.raw(FF, "after")) : IF = this.raw(FF, "after", "emptyBody"), IF && this.builder(IF), this.builder("}", FF, "end")
+         _addToSceneRootNodes() {
+           -1 === this._nodeDataStorage._sceneRootNodesIndex && (this._nodeDataStorage._sceneRootNodesIndex = this._scene.rootNodes.length, this._scene.rootNodes.push(this))
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L1132-L1139` → after: `L558-L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L558-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L558-L562) · [Before (L1132-L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L1132-L1139)

```diff
-         body(FF) {
-           let cF = FF.nodes.length - 1;
-           for (; cF > 0 && "comment" === FF.nodes[cF].type;) cF -= 1;
-           let IF = this.raw(FF, "semicolon");
-           for (let KF = 0; KF < FF.nodes.length; KF++) {
-             let sF = FF.nodes[KF],
-               AF = this.raw(sF, "before");
-             AF && this.builder(AF), this.stringify(sF, cF !== KF || IF)
+         _removeFromSceneRootNodes() {
+           if (-1 !== this._nodeDataStorage._sceneRootNodesIndex) {
+             const bb = this._scene.rootNodes,
+               Lb = bb.length - 1;
+             bb[this._nodeDataStorage._sceneRootNodesIndex] = bb[Lb], bb[this._nodeDataStorage._sceneRootNodesIndex]._nodeDataStorage._sceneRootNodesIndex = this._nodeDataStorage._sceneRootNodesIndex, this._scene.rootNodes.pop(), this._nodeDataStorage._sceneRootNodesIndex = -1
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L1142-L1145` → after: `L565-L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L565-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L565-L566) · [Before (L1142-L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L1142-L1145)

```diff
-         comment(FF) {
-           let cF = this.raw(FF, "left", "commentLeft"),
-             IF = this.raw(FF, "right", "commentRight");
-           this.builder("/*" + cF + FF.text + IF + "*/", FF)
+         get animationPropertiesOverride() {
+           return this._animationPropertiesOverride ? this._animationPropertiesOverride : this._scene.animationPropertiesOverride
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L1147-L1150` → after: `L568-L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L568-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L568-L569) · [Before (L1147-L1150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L1147-L1150)

```diff
-         decl(FF, cF) {
-           let IF = this.raw(FF, "between", "colon"),
-             KF = FF.prop + IF + this.rawValue(FF, "value");
-           FF.important && (KF += FF.raws.important || " !important"), cF && (KF += ";"), this.builder(KF, FF)
+         set animationPropertiesOverride(bb) {
+           this._animationPropertiesOverride = bb
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L1152-L1153` → after: `L571-L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L571-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L571-L572) · [Before (L1152-L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L1152-L1153)

```diff
-         document(FF) {
-           this.body(FF)
+         getClassName() {
+           return "Node"
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L1155-L1174` → after: `L574-L575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L574-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L574-L575) · [Before (L1155-L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L1155-L1174)

```diff
-         raw(cF, IF, KF) {
-           let sF;
-           if (KF || (KF = IF), IF && (sF = cF.raws[IF], "undefined" !== typeof sF)) return sF;
-           let AF = cF.parent;
-           if ("before" === KF) {
-             if (!AF || "root" === AF.type && AF.first === cF) return "";
-             if (AF && "document" === AF.type) return ""
-           }
-           if (!AF) return FF[KF];
-           let uF = cF.root();
-           if (uF.rawCache || (uF.rawCache = {}), "undefined" !== typeof uF.rawCache[KF]) return uF.rawCache[KF];
-           if ("before" === KF || "after" === KF) return this.beforeAfter(cF, KF);
-           {
-             let FF = "raw" + ((iF = KF)[0].toUpperCase() + iF.slice(1));
-             this[FF] ? sF = this[FF](uF, cF) : uF.walk((FF => {
-               if (sF = FF.raws[IF], "undefined" !== typeof sF) return !1
- ... (4 more removed lines; see GitHub link above)
+         set onDispose(bb) {
+           this._onDisposeObserver && this.x_.remove(this._onDisposeObserver), this._onDisposeObserver = this.x_.add(bb)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L1176-L1180` → after: `L577-L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L577-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L577-L578) · [Before (L1176-L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L1176-L1180)

```diff
-         rawBeforeClose(FF) {
-           let cF;
-           return FF.walk((FF => {
-             if (FF.nodes && FF.nodes.length > 0 && "undefined" !== typeof FF.raws.after) return cF = FF.raws.after, cF.includes("\n") && (cF = cF.replace(/[^\n]+$/, "")), !1
-           })), cF && (cF = cF.replace(/\S/g, "")), cF
+         get onEnabledStateChangedObservable() {
+           return this._nodeDataStorage._onEnabledStateChangedObservable
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L1182-L1186` → after: `L580-L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L580-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L580-L582) · [Before (L1182-L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L1182-L1186)

```diff
-         rawBeforeComment(FF, cF) {
-           let IF;
-           return FF.walkComments((FF => {
-             if ("undefined" !== typeof FF.raws.before) return IF = FF.raws.before, IF.includes("\n") && (IF = IF.replace(/[^\n]+$/, "")), !1
-           })), "undefined" === typeof IF ? IF = this.raw(cF, null, "beforeDecl") : IF && (IF = IF.replace(/\S/g, "")), IF
+         get onEffectiveEnabledStateChangedObservable() {
+           var bb;
+           return (bb = this._nodeDataStorage)._onEffectiveEnabledStateChangedObservable ?? (bb._onEffectiveEnabledStateChangedObservable = new Sb.c)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L1188-L1192` → after: `L584-L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L584-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L584-L585) · [Before (L1188-L1192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L1188-L1192)

```diff
-         rawBeforeDecl(FF, cF) {
-           let IF;
-           return FF.walkDecls((FF => {
-             if ("undefined" !== typeof FF.raws.before) return IF = FF.raws.before, IF.includes("\n") && (IF = IF.replace(/[^\n]+$/, "")), !1
-           })), "undefined" === typeof IF ? IF = this.raw(cF, null, "beforeRule") : IF && (IF = IF.replace(/\S/g, "")), IF
+         get onClonedObservable() {
+           return this._nodeDataStorage._onClonedObservable
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L1194-L1198` → after: `L587-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L587-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L587-L590) · [Before (L1194-L1198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L1194-L1198)

```diff
-         rawBeforeOpen(FF) {
-           let cF;
-           return FF.walk((FF => {
-             if ("decl" !== FF.type && (cF = FF.raws.between, "undefined" !== typeof cF)) return !1
-           })), cF
+         constructor(bb) {
+           let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+             Qb = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+           this._isDirty = !1, this._nodeDataStorage = new Ab, this.name = (0, Yb.l)(this, Gb, void 0), this.id = ((0, Yb.l)(this, Tb), (0, Yb.l)(this, kb, void 0)), this.uniqueId = ((0, Yb.l)(this, ib), (0, Yb.l)(this, ab, void 0)), this.state = ((0, Yb.l)(this, lb), (0, Yb.l)(th … [truncated]
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L1200-L1204` → after: `L592-L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L592-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L592-L593) · [Before (L1200-L1204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L1200-L1204)

```diff
-         rawBeforeRule(FF) {
-           let cF;
-           return FF.walk((IF => {
-             if (IF.nodes && (IF.parent !== FF || FF.first !== IF) && "undefined" !== typeof IF.raws.before) return cF = IF.raws.before, cF.includes("\n") && (cF = cF.replace(/[^\n]+$/, "")), !1
-           })), cF && (cF = cF.replace(/\S/g, "")), cF
+         N_() {
+           return this._scene
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L1206-L1210` → after: `L595-L596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L595-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L595-L596) · [Before (L1206-L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L1206-L1210)

```diff
-         rawColon(FF) {
-           let cF;
-           return FF.walkDecls((FF => {
-             if ("undefined" !== typeof FF.raws.between) return cF = FF.raws.between.replace(/[^\s:]/g, ""), !1
-           })), cF
+         MG() {
+           return this._scene.MG()
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L1212-L1216` → after: `L598-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L598-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L598-L602) · [Before (L1212-L1216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L1212-L1216)

```diff
-         rawEmptyBody(FF) {
-           let cF;
-           return FF.walk((FF => {
-             if (FF.nodes && 0 === FF.nodes.length && (cF = FF.raws.after, "undefined" !== typeof cF)) return !1
-           })), cF
+         addBehavior(bb) {
+           let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+           return -1 !== this._behaviors.indexOf(bb) || (bb.init(), this._scene.isLoading && !Lb ? this._scene.onDataLoadedObservable.addOnce((() => {
+             this._behaviors.includes(bb) && bb.attach(this)
+           })) : bb.attach(this), this._behaviors.push(bb)), this
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L1218-L1227` → after: `L604-L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L604-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L604-L606) · [Before (L1218-L1227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L1218-L1227)

```diff
-         rawIndent(FF) {
-           if (FF.raws.indent) return FF.raws.indent;
-           let cF;
-           return FF.walk((IF => {
-             let KF = IF.parent;
-             if (KF && KF !== FF && KF.parent && KF.parent === FF && "undefined" !== typeof IF.raws.before) {
-               let FF = IF.raws.before.split("\n");
-               return cF = FF[FF.length - 1], cF = cF.replace(/\S/g, ""), !1
-             }
-           })), cF
+         removeBehavior(bb) {
+           const Lb = this._behaviors.indexOf(bb);
+           return -1 === Lb || (this._behaviors.splice(Lb, 1), bb.detach()), this
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L1229-L1233` → after: `L608-L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L608-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L608-L609) · [Before (L1229-L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L1229-L1233)

```diff
-         rawSemicolon(FF) {
-           let cF;
-           return FF.walk((FF => {
-             if (FF.nodes && FF.nodes.length && "decl" === FF.last.type && (cF = FF.raws.semicolon, "undefined" !== typeof cF)) return !1
-           })), cF
+         get behaviors() {
+           return this._behaviors
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L1235-L1238` → after: `L611-L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L611-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L611-L614) · [Before (L1235-L1238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L1235-L1238)

```diff
-         rawValue(FF, cF) {
-           let IF = FF[cF],
-             KF = FF.raws[cF];
-           return KF && KF.value === IF ? KF.raw : IF
+         getBehaviorByName(bb) {
+           for (const Lb of this._behaviors)
+             if (Lb.name === bb) return Lb;
+           return null
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L1240-L1241` → after: `L616-L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L616-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L616-L617) · [Before (L1240-L1241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L1240-L1241)

```diff
-         root(FF) {
-           this.body(FF), FF.raws.after && this.builder(FF.raws.after)
+         getWorldMatrix() {
+           return this._currentRenderId !== this._scene.getRenderId() && this.computeWorldMatrix(), this._worldMatrix
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L1243-L1244` → after: `L619-L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L619-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L619-L620) · [Before (L1243-L1244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L1243-L1244)

```diff
-         rule(FF) {
-           this.block(FF, this.rawValue(FF, "selector")), FF.raws.ownSemicolon && this.builder(FF.raws.ownSemicolon, FF, "end")
+         _getWorldMatrixDeterminant() {
+           return this._worldMatrixDeterminantIsDirty && (this._worldMatrixDeterminantIsDirty = !1, this._worldMatrixDeterminant = this._worldMatrix.determinant()), this._worldMatrixDeterminant
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L1246-L1248` → after: `L622-L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L622-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L622-L623) · [Before (L1246-L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L1246-L1248)

```diff
-         stringify(FF, cF) {
-           if (!this[FF.type]) throw new Error("Unknown AST node type " + FF.type + ". Maybe you need to change PostCSS stringifier.");
-           this[FF.type](FF, cF)
+         get worldMatrixFromCache() {
+           return this._worldMatrix
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L1250-L1280` → after: `L625-L626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L625-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L625-L626) · [Before (L1250-L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L1250-L1280)

```diff
-       }
-       return pc = cF, cF.default = cF, pc
-     }
- 
-     function eI() {
-       if (ec) return Mc;
-       ec = 1;
-       let FF = MI();
- 
-       function cF(cF, IF) {
-         new FF(IF).stringify(cF)
-       }
-       return Mc = cF, cF.default = cF, Mc
-     }
- 
-     function DI() {
- ... (15 more removed lines; see GitHub link above)
+         _initCache() {
+           this._cache = {}
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L1282-L1292` → after: `L628-L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L628-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L628-L629) · [Before (L1282-L1292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L1282-L1292)

```diff
-         return IF
-       }
-       class uF {
-         constructor() {
-           let IF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-           this.raws = {}, this[FF] = !1, this[cF] = !0;
-           for (let FF in IF)
-             if ("nodes" === FF) {
-               this.nodes = [];
-               for (let cF of IF[FF]) "function" === typeof cF.clone ? this.append(cF.clone()) : this.append(cF)
-             } else this[FF] = IF[FF]
+         updateCache(bb) {
+           !bb && this.isSynchronized() || this._updateCache()
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L1294-L1299` → after: `L631-L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L631-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L631-L632) · [Before (L1294-L1299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L1294-L1299)

```diff
-         addToError(FF) {
-           if (FF.postcssNode = this, FF.stack && this.source && /\n\s{4}at /.test(FF.stack)) {
-             let cF = this.source;
-             FF.stack = FF.stack.replace(/\n\s{4}at /, `$&${cF.input.from}:${cF.start.line}:${cF.start.column}$&`)
-           }
-           return FF
+         _getActionManagerForTrigger(bb) {
+           return this.parent ? this.parent._getActionManagerForTrigger(bb, !1) : null
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L1301-L1302` → after: `L634-L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L634-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L634-L636) · [Before (L1301-L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L1301-L1302)

```diff
-         after(FF) {
-           return this.parent.insertAfter(this, FF), this
+         _updateCache(bb) {}
+         _isSynchronized() {
+           return !0
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L1304-L1307` → after: `L638-L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L638-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L638-L639) · [Before (L1304-L1307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L1304-L1307)

```diff
-         assign() {
-           let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-           for (let cF in FF) this[cF] = FF[cF];
-           return this
+         _markSyncedWithParent() {
+           this._parentNode && (this._parentUpdateId = this._parentNode._childUpdateId)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L1309-L1310` → after: `L641-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L641-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L641-L642) · [Before (L1309-L1310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L1309-L1310)

```diff
-         before(FF) {
-           return this.parent.insertBefore(this, FF), this
+         isSynchronizedWithParent() {
+           return !this._parentNode || !this._parentNode._isDirty && this._parentUpdateId === this._parentNode._childUpdateId && this._parentNode.isSynchronized()
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L1312-L1313` → after: `L644-L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L644-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L644-L645) · [Before (L1312-L1313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L1312-L1313)

```diff
-         cleanRaws(FF) {
-           delete this.raws.before, delete this.raws.after, FF || delete this.raws.between
+         isSynchronized() {
+           return !(this._parentNode && !this.isSynchronizedWithParent()) && this._isSynchronized()
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L1315-L1319` → after: `L647-L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L647-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L647-L648) · [Before (L1315-L1319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L1315-L1319)

```diff
-         clone() {
-           let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
-             cF = AF(this);
-           for (let IF in FF) cF[IF] = FF[IF];
-           return cF
+         isReady() {
+           return this._nodeDataStorage._isReady
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L1321-L1324` → after: `L650-L651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L650-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L650-L651) · [Before (L1321-L1324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L1321-L1324)

```diff
-         cloneAfter() {
-           let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
-             cF = this.clone(FF);
-           return this.parent.insertAfter(this, cF), cF
+         qHb(bb) {
+           return this._currentRenderId = Number.MAX_VALUE, this._isDirty = !0, this
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L1326-L1329` → after: `L653-L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L653-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L653-L654) · [Before (L1326-L1329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L1326-L1329)

```diff
-         cloneBefore() {
-           let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
-             cF = this.clone(FF);
-           return this.parent.insertBefore(this, cF), cF
+         isEnabled() {
+           return !1 === (!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0]) ? this._nodeDataStorage._isEnabled : !!this._nodeDataStorage._isEnabled && this._nodeDataStorage._isParentEnabled
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L1331-L1346` → after: `L656-L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L656-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L656-L658) · [Before (L1331-L1346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L1331-L1346)

```diff
-         error(FF) {
-           let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-           if (this.source) {
-             let {
-               end: IF,
-               start: KF
-             } = this.rangeBy(cF);
-             return this.source.input.error(FF, {
-               column: KF.column,
-               line: KF.line
-             }, {
-               column: IF.column,
-               line: IF.line
-             }, cF)
-           }
-           return new IF(FF)
+         _hasEffectiveEnabledStateObservers() {
+           const bb = this._nodeDataStorage._onEffectiveEnabledStateChangedObservable;
+           return !!bb && bb.hasObservers()
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L1348-L1351` → after: `L660-L667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L660-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L660-L667) · [Before (L1348-L1351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L1348-L1351)

```diff
-         getProxyProcessor() {
-           return {
-             get: (FF, cF) => "proxyOf" === cF ? FF : "root" === cF ? () => FF.root().toProxy() : FF[cF],
-             set: (FF, cF, IF) => (FF[cF] === IF || (FF[cF] = IF, "prop" !== cF && "value" !== cF && "name" !== cF && "params" !== cF && "important" !== cF && "text" !== cF || FF.markDirty()), !0)
+         _syncParentEnabledState() {
+           const bb = this._hasEffectiveEnabledStateObservers(),
+             Lb = bb ? this.isEnabled() : null;
+           if (this._nodeDataStorage._isParentEnabled = !this._parentNode || this._parentNode.isEnabled(), this._children)
+             for (const Qb of this._children) Qb._syncParentEnabledState();
+           if (bb) {
+             const bb = this.isEnabled();
+             bb !== Lb && this._nodeDataStorage._onEffectiveEnabledStateChangedObservable.notifyObservers(bb)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L1354-L1358` → after: `L670-L676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L670-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L670-L676) · [Before (L1354-L1358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L1354-L1358)

```diff
-         markDirty() {
-           if (this[FF]) {
-             this[FF] = !1;
-             let cF = this;
-             for (; cF = cF.parent;) cF[FF] = !1
+         NK(bb) {
+           if (this._nodeDataStorage._isEnabled === bb) return;
+           const Lb = this._hasEffectiveEnabledStateObservers(),
+             Qb = Lb ? this.isEnabled() : null;
+           if (this._nodeDataStorage._isEnabled = bb, this._syncParentEnabledState(), this._nodeDataStorage._onEnabledStateChangedObservable.notifyObservers(bb), Lb) {
+             const bb = this.isEnabled();
+             bb !== Qb && this._nodeDataStorage._onEffectiveEnabledStateChangedObservable.notifyObservers(bb)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L1361-L1364` → after: `L679-L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L679-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L679-L680) · [Before (L1361-L1364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L1361-L1364)

```diff
-         next() {
-           if (!this.parent) return;
-           let FF = this.parent.index(this);
-           return this.parent.nodes[FF + 1]
+         isDescendantOf(bb) {
+           return !!this.parent && (this.parent === bb || this.parent.isDescendantOf(bb))
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L1366-L1382` → after: `L682-L689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L682-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L682-L689) · [Before (L1366-L1382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L1366-L1382)

```diff
-         positionBy(FF, cF) {
-           let IF = this.source.start;
-           if (FF.index) IF = this.positionInside(FF.index, cF);
-           else if (FF.word) {
-             let KF = (cF = this.toString()).indexOf(FF.word); - 1 !== KF && (IF = this.positionInside(KF, cF))
-           }
-           return IF
-         }
-         positionInside(FF, cF) {
-           let IF = cF || this.toString(),
-             KF = this.source.start.column,
-             sF = this.source.start.line;
-           for (let AF = 0; AF < FF; AF++) "\n" === IF[AF] ? (KF = 1, sF += 1) : KF += 1;
-           return {
-             column: KF,
-             line: sF
- ... (1 more removed lines; see GitHub link above)
+         _getDescendants(bb) {
+           let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+             Qb = arguments.length > 2 ? arguments[2] : void 0;
+           if (this._children)
+             for (let Yb = 0; Yb < this._children.length; Yb++) {
+               const Vb = this._children[Yb];
+               Qb && !Qb(Vb) || bb.push(Vb), Lb || Vb._getDescendants(bb, !1, Qb)
+             }
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L1384-L1387` → after: `L691-L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L691-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L691-L693) · [Before (L1384-L1387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L1384-L1387)

```diff
-         prev() {
-           if (!this.parent) return;
-           let FF = this.parent.index(this);
-           return this.parent.nodes[FF - 1]
+         getDescendants(bb, Lb) {
+           const Qb = [];
+           return this._getDescendants(Qb, bb, Lb), Qb
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L1389-L1417` → after: `L695-L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L695-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L695-L697) · [Before (L1389-L1417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L1389-L1417)

```diff
-         rangeBy(FF) {
-           let cF = {
-               column: this.source.start.column,
-               line: this.source.start.line
-             },
-             IF = this.source.end ? {
-               column: this.source.end.column + 1,
-               line: this.source.end.line
-             } : {
-               column: cF.column + 1,
-               line: cF.line
-             };
-           if (FF.word) {
-             let KF = this.toString(),
-               sF = KF.indexOf(FF.word); - 1 !== sF && (cF = this.positionInside(sF, KF), IF = this.positionInside(sF + FF.word.length, KF))
-           } else FF.start ? cF = {
- ... (13 more removed lines; see GitHub link above)
+         getChildMeshes(bb, Lb) {
+           const Qb = [];
+           return this._getDescendants(Qb, bb, (bb => (!Lb || Lb(bb)) && void 0 !== bb.cullingStrategy)), Qb
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L1419-L1420` → after: `L699-L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L699-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L699-L701) · [Before (L1419-L1420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L1419-L1420)

```diff
-         raw(FF, cF) {
-           return (new KF).raw(this, FF, cF)
+         getChildren(bb) {
+           let Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+           return this.getDescendants(Lb, bb)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L1422-L1423` → after: `L703-L704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L703-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L703-L704) · [Before (L1422-L1423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L1422-L1423)

```diff
-         remove() {
-           return this.parent && this.parent.removeChild(this), this.parent = void 0, this
+         _setReady(bb) {
+           bb !== this._nodeDataStorage._isReady && (bb ? (this.onReady && this.onReady(this), this._nodeDataStorage._isReady = !0) : this._nodeDataStorage._isReady = !1)
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L1425-L1431` → after: `L706-L709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L706-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L706-L709) · [Before (L1425-L1431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L1425-L1431)

```diff
-         replaceWith() {
-           if (this.parent) {
-             let KF = this,
-               sF = !1;
-             for (var FF = arguments.length, cF = new Array(FF), IF = 0; IF < FF; IF++) cF[IF] = arguments[IF];
-             for (let FF of cF) FF === this ? sF = !0 : sF ? (this.parent.insertAfter(KF, FF), KF = FF) : this.parent.insertBefore(KF, FF);
-             sF || this.remove()
+         getAnimationByName(bb) {
+           for (let Lb = 0; Lb < this.animations.length; Lb++) {
+             const Qb = this.animations[Lb];
+             if (Qb.name === bb) return Qb
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L1433-L1438` → after: `L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L711) · [Before (L1433-L1438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L1433-L1438)

```diff
-           return this
-         }
-         root() {
-           let FF = this;
-           for (; FF.parent && "document" !== FF.parent.type;) FF = FF.parent;
-           return FF
+           return null
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L1440-L1458` → after: `L713-L716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L713-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L713-L716) · [Before (L1440-L1458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L1440-L1458)

```diff
-         toJSON(FF, cF) {
-           let IF = {},
-             KF = null == cF;
-           cF = cF || new Map;
-           let sF = 0;
-           for (let AF in this) {
-             if (!Object.prototype.hasOwnProperty.call(this, AF)) continue;
-             if ("parent" === AF || "proxyCache" === AF) continue;
-             let FF = this[AF];
-             if (Array.isArray(FF)) IF[AF] = FF.map((FF => "object" === typeof FF && FF.toJSON ? FF.toJSON(null, cF) : FF));
-             else if ("object" === typeof FF && FF.toJSON) IF[AF] = FF.toJSON(null, cF);
-             else if ("source" === AF) {
-               let KF = cF.get(FF.input);
-               null == KF && (KF = sF, cF.set(FF.input, sF), sF++), IF[AF] = {
-                 end: FF.end,
-                 inputId: KF,
- ... (3 more removed lines; see GitHub link above)
+         createAnimationRange(Lb, Qb, Yb) {
+           if (!this._ranges[Lb]) {
+             this._ranges[Lb] = bb._AnimationRangeFactory(Lb, Qb, Yb);
+             for (let bb = 0, Vb = this.animations.length; bb < Vb; bb++) this.animations[bb] && this.animations[bb].createRange(Lb, Qb, Yb)
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L1480-L1496` → after: `L719-L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L719-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L719-L722) · [Before (L1480-L1496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L1480-L1496)

```diff
-         get proxyOf() {
-           return this
-         }
-       }
-       return Dc = uF, uF.default = uF, Dc
-     }
- 
-     function LI() {
-       if (xc) return Cc;
-       xc = 1;
-       let FF = DI();
-       class cF extends FF {
-         constructor(FF) {
-           FF && "undefined" !== typeof FF.value && "string" !== typeof FF.value && (FF = {
-             ...FF,
-             value: String(FF.value)
- ... (1 more removed lines; see GitHub link above)
+         deleteAnimationRange(bb) {
+           let Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+           for (let Qb = 0, Yb = this.animations.length; Qb < Yb; Qb++) this.animations[Qb] && this.animations[Qb].deleteRange(bb, Lb);
+           this._ranges[bb] = null
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L1498-L1499` → after: `L724-L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L724-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L724-L725) · [Before (L1498-L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L1498-L1499)

```diff
-         get variable() {
-           return this.prop.startsWith("--") || "$" === this.prop[0]
+         getAnimationRange(bb) {
+           return this._ranges[bb] || null
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L1501-L1521` → after: `L727-L734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L727-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L727-L734) · [Before (L1501-L1521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L1501-L1521)

```diff
-       }
-       return Cc = cF, cF.default = cF, Cc
-     }
- 
-     function CI() {
-       if (qc) return ac;
-       qc = 1;
-       return ac = {
-         nanoid: function() {
-           let FF = "",
-             cF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
-           for (; cF--;) FF += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
-           return FF
-         },
-         customAlphabet: function(FF) {
-           let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
- ... (5 more removed lines; see GitHub link above)
+         clone(Lb, Qb, Yb) {
+           const Vb = mb.b.Clone((() => new bb(Lb, this.N_())), this);
+           if (Qb && (Vb.parent = Qb), !Yb) {
+             const bb = this.getDescendants(!0);
+             for (let Qb = 0; Qb < bb.length; Qb++) {
+               const Yb = bb[Qb];
+               Yb.clone(Lb + "." + Yb.name, Vb)
+             }
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L1524-L1562` → after: `L738-L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L738-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L738-L742) · [Before (L1524-L1562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L1524-L1562)

```diff
-       }, ac
-     }
- 
-     function xI() {
-       if (Tc) return Pc;
-       Tc = 1;
-       let {
-         SourceMapConsumer: FF,
-         SourceMapGenerator: cF
-       } = Jc, {
-         existsSync: IF,
-         readFileSync: KF
-       } = Jc, {
-         dirname: sF,
-         join: AF
-       } = Jc;
- ... (23 more removed lines; see GitHub link above)
+         getAnimationRanges() {
+           const bb = [];
+           let Lb;
+           for (Lb in this._ranges) bb.push(this._ranges[Lb]);
+           return bb
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L1564-L1569` → after: `L744-L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L744-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L744-L746) · [Before (L1564-L1569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L1564-L1569)

```diff
-         loadAnnotation(FF) {
-           let cF = FF.match(/\/\*\s*# sourceMappingURL=/gm);
-           if (!cF) return;
-           let IF = FF.lastIndexOf(cF.pop()),
-             KF = FF.indexOf("*/", IF);
-           IF > -1 && KF > -1 && (this.annotation = this.getAnnotationURL(FF.substring(IF, KF)))
+         beginAnimation(bb, Lb, Qb, Yb) {
+           const Vb = this.getAnimationRange(bb);
+           return Vb ? this._scene.beginAnimation(this, Vb.from, Vb.to, Lb, Qb, Yb) : null
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L1571-L1572` → after: `L748-L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L748-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L748-L756) · [Before (L1571-L1572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L1571-L1572)

```diff
-         loadFile(FF) {
-           if (this.root = sF(FF), IF(FF)) return this.mapFile = FF, KF(FF, "utf-8").toString().trim()
+         serializeAnimationRanges() {
+           const bb = [];
+           for (const Lb in this._ranges) {
+             const Qb = this._ranges[Lb];
+             if (!Qb) continue;
+             const Yb = {};
+             Yb.name = Lb, Yb.from = Qb.from, Yb.to = Qb.to, bb.push(Yb)
+           }
+           return bb
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L1574-L1575` → after: `L758-L786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L758-L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L758-L786) · [Before (L1574-L1575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L1574-L1575)

```diff
-         loadMap(IF, KF) {
-           if (!1 === KF) return !1;
+         computeWorldMatrix(bb) {
+           return this._worldMatrix || (this._worldMatrix = Vb.c.Identity()), this._worldMatrix
+         }
+         dispose(bb) {
+           let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+           if (this._nodeDataStorage._isDisposed = !0, !bb) {
+             const Qb = this.getDescendants(!0);
+             for (const Yb of Qb) Yb.dispose(bb, Lb)
+           }
+           this.parent ? this.parent = null : this._removeFromSceneRootNodes(), this.x_.notifyObservers(this), this.x_.clear(), this.onEnabledStateChangedObservable.clear(), this._nodeDataStorage._onEffectiveEnabledStateChangedObservable?.clear(), this.onClonedObservable.clear();
+           for (const Qb of this._behaviors) Qb.detach();
+           this._behaviors.length = 0, this.metadata = null
+         }
+         static ParseAnimationRanges(bb, Lb, Qb) {
+           if (Lb.mk)
+             for (let Yb = 0; Yb < Lb.mk.length; Yb++) {
+ ... (13 more added lines; see GitHub link above)
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L1577-L1595` → after: `L788-L796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L788-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L788-L796) · [Before (L1577-L1595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L1577-L1595)

```diff
-             if ("string" === typeof KF) return KF;
-             if ("function" !== typeof KF) {
-               if (KF instanceof FF) return cF.fromSourceMap(KF).toString();
-               if (KF instanceof cF) return KF.toString();
-               if (this.isMap(KF)) return JSON.stringify(KF);
-               throw new Error("Unsupported previous source map format: " + KF.toString())
-             } {
-               let FF = KF(IF);
-               if (FF) {
-                 let cF = this.loadFile(FF);
-                 if (!cF) throw new Error("Unable to load previous source map: " + FF.toString());
-                 return cF
-               }
-             }
-           } else {
-             if (this.inline) return this.decodeInline(this.annotation);
- ... (3 more removed lines; see GitHub link above)
+             const Qb = this.getDescendants(!1);
+             for (const Hb of Qb) {
+               const Qb = Hb;
+               if (Qb.computeWorldMatrix(!0), Yb && !Yb(Qb)) continue;
+               if (!Qb.W9 || 0 === Qb.getTotalVertices()) continue;
+               const Sb = Qb.W9().boundingBox,
+                 rb = Sb.minimumWorld,
+                 fb = Sb.maximumWorld;
+               Vb.l.CheckExtends(rb, bb, Lb), Vb.l.CheckExtends(fb, bb, Lb)
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L1598-L9686` → after: `L799-L815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L799-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L799-L815) · [Before (L1598-L9686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L1598-L9686)

```diff
-         }
-         startWith(FF, cF) {
-           return !!FF && FF.substr(0, cF.length) === cF
-         }
-         withContent() {
-           return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
-         }
-       }
-       return Pc = uF, uF.default = uF, Pc
-     }
- 
-     function aI() {
-       if (Xc) return dc;
-       Xc = 1;
-       let {
-         SourceMapConsumer: FF,
- ... (8073 more removed lines; see GitHub link above)
+           return {
+             min: bb,
+             max: Lb
+           }
+         }
+       }, (() => {
+         const Vb = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+         Lb = [(0, Hb.E)()], Qb = [(0, Hb.E)()], Fb = [(0, Hb.E)()], wb = [(0, Hb.E)()], Xb = [(0, Hb.E)()], (0, Yb.i)(null, null, Lb, {
+           kind: "field",
+           name: "name",
+           static: !1,
+           private: !1,
+           access: {
+             has: bb => "name" in bb,
+             get: bb => bb.name,
+             set: (bb, Lb) => {
+ ... (1 more added lines; see GitHub link above)
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L9689-L9706` → after: `L818-L828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L818-L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L818-L828) · [Before (L9689-L9706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L9689-L9706)

```diff
-           paused: {
-             on: {
-               PLAY: {
-                 target: "playing",
-                 actions: ["recordTimeOffset", "play"]
-               },
-               CAST_EVENT: {
-                 target: "paused",
-                 actions: "castEvent"
-               },
-               TO_LIVE: {
-                 target: "live",
-                 actions: ["startLive"]
-               },
-               ADD_EVENT: {
-                 target: "paused",
- ... (2 more removed lines; see GitHub link above)
+           metadata: Vb
+         }, Gb, Tb), (0, Yb.i)(null, null, Qb, {
+           kind: "field",
+           name: "id",
+           static: !1,
+           private: !1,
+           access: {
+             has: bb => "id" in bb,
+             get: bb => bb.id,
+             set: (bb, Lb) => {
+               bb.id = Lb
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L9709-L9732` → after: `L831-L841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L831-L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L831-L841) · [Before (L9709-L9732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L9709-L9732)

```diff
-           live: {
-             on: {
-               ADD_EVENT: {
-                 target: "live",
-                 actions: ["addEvent"]
-               },
-               CAST_EVENT: {
-                 target: "live",
-                 actions: ["castEvent"]
-               }
-             }
-           }
-         }
-       }, {
-         actions: {
-           castEvent: Oi({
- ... (8 more removed lines; see GitHub link above)
+           metadata: Vb
+         }, kb, ib), (0, Yb.i)(null, null, Fb, {
+           kind: "field",
+           name: "uniqueId",
+           static: !1,
+           private: !1,
+           access: {
+             has: bb => "uniqueId" in bb,
+             get: bb => bb.uniqueId,
+             set: (bb, Lb) => {
+               bb.uniqueId = Lb
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L9768-L9952` → after: `L844-L854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L844-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L844-L854) · [Before (L9768-L9952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L9768-L9952)

```diff
-           pause(FF) {
-             FF.timer.clear()
-           },
-           resetLastPlayedEvent: Oi((FF => ({
-             ...FF,
-             lastPlayedEvent: null
-           }))),
-           startLive: Oi({
-             baselineTime: (FF, cF) => (FF.timer.start(), "TO_LIVE" === cF.type && cF.payload.baselineTime ? cF.payload.baselineTime : Date.now())
-           }),
-           addEvent: Oi(((FF, cF) => {
-             const {
-               baselineTime: KF,
-               timer: sF,
-               events: AF
-             } = FF;
- ... (169 more removed lines; see GitHub link above)
+           metadata: Vb
+         }, ab, lb), (0, Yb.i)(null, null, wb, {
+           kind: "field",
+           name: "state",
+           static: !1,
+           private: !1,
+           access: {
+             has: bb => "state" in bb,
+             get: bb => bb.state,
+             set: (bb, Lb) => {
+               bb.state = Lb
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10137-L10221` → after: `L857-L867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L857-L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L857-L867) · [Before (L10137-L10221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L10137-L10221)

```diff
-           emit: function(cF, IF) {
-             var KF = FF.get(cF);
-             KF && KF.slice().map((function(FF) {
-               FF(IF)
-             })), (KF = FF.get("*")) && KF.slice().map((function(FF) {
-               FF(cF, IF)
-             }))
-           }
-         }
-       },
-       bb = "[replayer]",
-       ob = {
-         duration: 500,
-         lineCap: "round",
-         lineWidth: 3,
-         strokeStyle: "red"
- ... (69 more removed lines; see GitHub link above)
+           metadata: Vb
+         }, Nb, sb), (0, Yb.i)(null, null, Xb, {
+           kind: "field",
+           name: "metadata",
+           static: !1,
+           private: !1,
+           access: {
+             has: bb => "metadata" in bb,
+             get: bb => bb.metadata,
+             set: (bb, Lb) => {
+               bb.metadata = Lb
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10344-L10486` → after: `L870-L875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L870-L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L870-L875) · [Before (L10344-L10486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L10344-L10486)

```diff
-           initial: "normal",
-           states: {
-             normal: {
-               on: {
-                 FAST_FORWARD: {
-                   target: "skipping",
-                   actions: ["recordSpeed", "setSpeed"]
-                 },
-                 SET_SPEED: {
-                   target: "normal",
-                   actions: ["setSpeed"]
-                 }
-               }
-             },
-             skipping: {
-               on: {
- ... (127 more removed lines; see GitHub link above)
+           metadata: Vb
+         }, xb, zb), Vb && Object.defineProperty(bb, Symbol.metadata, {
+           enumerable: !0,
+           configurable: !0,
+           writable: !0,
+           value: Vb
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10488-L11249` → after: `L877-L880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L877-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L877-L880) · [Before (L10488-L11249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L10488-L11249)

```diff
-       }
-       addEvent(FF) {
-         const cF = this.config.unpackFn ? this.config.unpackFn(FF) : FF;
-         rb(cF) && this.mouse.classList.add("touch-device"), Promise.resolve().then((() => this.service.send({
-           type: "ADD_EVENT",
-           payload: {
-             event: cF
-           }
-         })))
-       }
-       enableInteract() {
-         this.iframe.setAttribute("scrolling", "auto"), this.iframe.style.pointerEvents = "auto"
-       }
-       disableInteract() {
-         this.iframe.setAttribute("scrolling", "no"), this.iframe.style.pointerEvents = "none"
-       }
- ... (746 more removed lines; see GitHub link above)
+       })(), bb._AnimationRangeFactory = (bb, Lb, Qb) => {
+         throw (0, fb.h)("AnimationRange")
+       }, bb._NodeConstructors = {}, bb
+     })()
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/328.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/328.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/328.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/328.js#L4)

```diff
-   43954: (FF, cF, IF) => {
+   45190: (bb, Lb, Qb) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/328.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/328.js#L6-L7)

```diff
-       e: () => kF,
-       installListedShaderPack: () => GF
+       b: () => Cb
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L9-L26` → after: `L8-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L8-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/328.js#L8-L343) · [Before (L9-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/328.js#L9-L26)

```diff
-     var KF = IF(8377),
-       sF = IF(4446),
-       AF = IF(1400),
-       uF = IF(8422),
-       iF = IF(4443),
-       bF = IF(4441),
-       oF = IF(8463),
-       rF = IF(8449);
-     async function GF(FF) {
-       const cF = await (0, uF.loadPageShaderPackCompiler)();
-       if (null === cF) return {
-         kind: "failed",
-         reason: "compiler"
-       };
-       const IF = await kF(FF, cF);
-       return "failed" === IF.kind ? IF : await (0, oF.saveShaderPack)(IF.stored, cF) ? ((0, bF.e)(), IF) : {
- ... (2 more removed lines; see GitHub link above)
+     var Yb = Qb(44185),
+       Vb = Qb(44189),
+       Hb = Qb(40655),
+       Sb = Qb(40628),
+       rb = Qb(40659),
+       fb = Qb(44415),
+       mb = Qb(44600),
+       Ab = Qb(44382),
+       Fb = Qb(44091),
+       wb = Qb(40630);
+     class Xb {
+       constructor() {
+         this._zoomStopsAnimation = !1, this._idleRotationSpeed = .05, this._idleRotationWaitTime = 2e3, this._idleRotationSpinupTime = 2e3, this.targetAlpha = null, this._attachedCamera = null, this._isPointerDown = !1, this._lastFrameTime = null, this._lastInteractionTime = -1 / … [truncated]
+       }
+       get name() {
+         return "AutoRotation"
+ ... (320 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L29-L81` → after: `L346-L1002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L346-L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/328.js#L346-L1002) · [Before (L29-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/328.js#L29-L81)

```diff
-     async function kF(FF, cF) {
-       const IF = await async function(FF) {
-         let {
-           packId: cF,
-           sourceHash: IF
-         } = FF;
-         try {
-           const FF = await fetch(`${AF.clientSideServerUrls.s3Url}/${(0,KF.S)(cF,IF)}`, {
-             headers: {
-               Accept: "application/json"
-             }
-           });
-           if (!FF.ok) return console.error(`Failed to download shader pack ${cF} (${FF.status})`), null;
-           const sF = await FF.json();
-           return "object" !== typeof sF || null === sF ? (console.error(`Shader pack ${cF}'s source isn't an object`), null) : sF
-         } catch (sF) {
- ... (37 more removed lines; see GitHub link above)
+     ib.EasingFunction = new class extends Gb {
+       constructor() {
+         let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 2;
+         super(), this.exponent = bb
+       }
+       easeInCore(bb) {
+         return this.exponent <= 0 ? bb : (Math.exp(this.exponent * bb) - 1) / (Math.exp(this.exponent) - 1)
+       }
+     }, ib.EasingMode = Gb.EASINGMODE_EASEINOUT, ib.IgnoreBoundsSizeMode = 0, ib.FitFrustumSidesMode = 1;
+     var ab = Qb(44413),
+       lb = Qb(44404),
+       Nb = Qb(44437),
+       sb = Qb(44290);
+     let xb = (() => {
+         var bb;
+         let Lb, Qb = [],
+ ... (641 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/329.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/329.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe)

#### 1. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L5-L27` → after: `L4-L2730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L4-L2730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/329.js#L4-L2730) · [Before (L5-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/329.js#L5-L27)

```diff
-   43960: (FF, cF, IF) => {
-     IF.r(cF), IF.d(cF, {
-       FirebaseError: () => KF.c,
-       SDK_VERSION: () => KF.f,
-       _DEFAULT_ENTRY_NAME: () => KF.j,
-       cuF: () => KF.k,
-       _addOrOverwriteComponent: () => KF.l,
-       _apps: () => KF.n,
-       _clearComponents: () => KF.r,
-       _components: () => KF.s,
-       _getProvider: () => KF.u,
-       _registerComponent: () => KF.y,
-       _removeServiceInstance: () => KF.A,
-       deleteApp: () => KF.E,
-       getApp: () => KF.I,
-       getApps: () => KF.G,
- ... (7 more removed lines; see GitHub link above)
+   44592: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => Vb
+     });
+     var Yb = Qb(44191);
+ 
+     function Vb(bb) {
+       return class extends bb {
+         constructor() {
+           super(...arguments);
+           const bb = new.target;
+           if (!bb[Symbol.metadata]) {
+             const Lb = Object.getPrototypeOf(bb)?.[Symbol.metadata];
+             bb[Symbol.metadata] = Lb ? Object.create(Lb) : {}
+           }
+           const Lb = (0, Yb.e)(bb[Symbol.metadata]);
+ ... (2711 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/330.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/330.js` (87 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca)

#### 1. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L5` → after: `L4-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L4-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/330.js#L4-L296) · [Before (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/330.js#L5)

```diff
-   43977: (FF, cF, IF) => {
+   44487: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => Yb
+     });
+     class Yb {
+       constructor(bb, Lb, Qb) {
+         this.bu = bb, this.bv = Lb, this.distance = Qb, this.faceId = 0, this.subMeshId = 0, this._internalSubMeshId = 0
+       }
+     }
+   },
+   44500: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => Sb
+     });
+     var Yb = Qb(40638),
+       Vb = Qb(40628),
+ ... (277 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L19-L20` → after: `L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/330.js#L299) · [Before (L19-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/330.js#L19-L20)

```diff
-       bb: () => JF,
-       c: () => fF,
+       e: () => fb,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L22-L30` → after: `L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/330.js#L301) · [Before (L22-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/330.js#L22-L30)

```diff
-       fb: () => xF,
-       hb: () => CF,
-       ib: () => tF,
-       j: () => RF,
-       l: () => iF,
-       o: () => uF,
-       r: () => HF,
-       u: () => qF,
-       y: () => DF
+       h: () => Sb
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L32-L37` → after: `L303-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L303-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/330.js#L303-L385) · [Before (L32-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/330.js#L32-L37)

```diff
-     const KF = function(FF) {
-         const cF = [];
-         let IF = 0;
-         for (let KF = 0; KF < FF.length; KF++) {
-           let sF = FF.charCodeAt(KF);
-           sF < 128 ? cF[IF++] = sF : sF < 2048 ? (cF[IF++] = sF >> 6 | 192, cF[IF++] = 63 & sF | 128) : 55296 === (64512 & sF) && KF + 1 < FF.length && 56320 === (64512 & FF.charCodeAt(KF + 1)) ? (sF = 65536 + ((1023 & sF) << 10) + (1023 & FF.charCodeAt(++KF)), cF[IF++] = sF >> 1 … [truncated]
+     var Yb = Qb(44354),
+       Vb = Qb(40628);
+ 
+     function Hb(bb) {
+       -1 === bb.indexOf("vClipPlane") && bb.push("vClipPlane"), -1 === bb.indexOf("vClipPlane2") && bb.push("vClipPlane2"), -1 === bb.indexOf("vClipPlane3") && bb.push("vClipPlane3"), -1 === bb.indexOf("vClipPlane4") && bb.push("vClipPlane4"), -1 === bb.indexOf("vClipPlane5") &&  … [truncated]
+     }
+ 
+     function Sb(bb, Lb, Qb) {
+       const Yb = !!(bb.clipPlane ?? Lb.clipPlane),
+         Vb = !!(bb.clipPlane2 ?? Lb.clipPlane2),
+         Hb = !!(bb.clipPlane3 ?? Lb.clipPlane3),
+         Sb = !!(bb.clipPlane4 ?? Lb.clipPlane4),
+         rb = !!(bb.clipPlane5 ?? Lb.clipPlane5),
+         fb = !!(bb.clipPlane6 ?? Lb.clipPlane6);
+       Yb && Qb.push("#define CLIPPLANE"), Vb && Qb.push("#define CLIPPLANE2"), Hb && Qb.push("#define CLIPPLANE3"), Sb && Qb.push("#define CLIPPLANE4"), rb && Qb.push("#define CLIPPLANE5"), fb && Qb.push("#define CLIPPLANE6")
+     }
+ ... (67 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L40-L69` → after: `L388-L796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L388-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/330.js#L388-L796) · [Before (L40-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/330.js#L40-L69)

```diff
-       },
-       sF = {
-         byteToCharMap_: null,
-         charToByteMap_: null,
-         byteToCharMapWebSafe_: null,
-         charToByteMapWebSafe_: null,
-         ENCODED_VALS_BASE: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
-         get ENCODED_VALS() {
-           return this.ENCODED_VALS_BASE + "+/="
-         },
-         get ENCODED_VALS_WEBSAFE() {
-           return this.ENCODED_VALS_BASE + "-_."
-         },
-         HAS_NATIVE_SUPPORT: "function" === typeof atob,
-         encodeByteArray(FF, cF) {
-           if (!Array.isArray(FF)) throw Error("encodeByteArray takes an array as a parameter");
- ... (14 more removed lines; see GitHub link above)
+       }
+     }
+   },
+   44475: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => ab
+     });
+     var Yb = Qb(44185),
+       Vb = Qb(44189),
+       Hb = Qb(44290),
+       Sb = Qb(40655),
+       rb = Qb(40647),
+       fb = Qb(44484),
+       mb = Qb(44326),
+       Ab = Qb(42366),
+       Fb = Qb(41349),
+ ... (393 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L71-L77` → after: `L798-L999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L798-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/330.js#L798-L999) · [Before (L71-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/330.js#L71-L77)

```diff
-           return KF.join("")
-         },
-         encodeString(FF, cF) {
-           return this.HAS_NATIVE_SUPPORT && !cF ? btoa(FF) : this.encodeByteArray(KF(FF), cF)
-         },
-         decodeString(FF, cF) {
-           return this.HAS_NATIVE_SUPPORT && !cF ? atob(FF) : function(FF) {
+           return this._scene.forceWireframe
+         }
+         set wireframe(Lb) {
+           this.fillMode = Lb ? bb.WireFrameFillMode : bb.TriangleFillMode
+         }
+         get pointsCloud() {
+           switch (this._fillMode) {
+             case bb.PointFillMode:
+             case bb.PointListDrawMode:
+               return !0
+           }
+           return this._scene.forcePointsCloud
+         }
+         set pointsCloud(Lb) {
+           this.fillMode = Lb ? bb.PointFillMode : bb.TriangleFillMode
+         }
+ ... (186 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L79-L94` → after: `L1001-L1003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1001-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/330.js#L1001-L1003) · [Before (L79-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/330.js#L79-L94)

```diff
-             let IF = 0,
-               KF = 0;
-             for (; IF < FF.length;) {
-               const sF = FF[IF++];
-               if (sF < 128) cF[KF++] = String.fromCharCode(sF);
-               else if (sF > 191 && sF < 224) {
-                 const AF = FF[IF++];
-                 cF[KF++] = String.fromCharCode((31 & sF) << 6 | 63 & AF)
-               } else if (sF > 239 && sF < 365) {
-                 const AF = ((7 & sF) << 18 | (63 & FF[IF++]) << 12 | (63 & FF[IF++]) << 6 | 63 & FF[IF++]) - 65536;
-                 cF[KF++] = String.fromCharCode(55296 + (AF >> 10)), cF[KF++] = String.fromCharCode(56320 + (1023 & AF))
-               } else {
-                 const AF = FF[IF++],
-                   uF = FF[IF++];
-                 cF[KF++] = String.fromCharCode((15 & sF) << 12 | (63 & AF) << 6 | 63 & uF)
-               }
+             for (const Lb in this.meshMap) {
+               const Qb = this.meshMap[Lb];
+               Qb && bb.push(Qb)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L96-L116` → after: `L1005-L1026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1005-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/330.js#L1005-L1026) · [Before (L96-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/330.js#L96-L116)

```diff
-             return cF.join("")
-           }(this.decodeStringToByteArray(FF, cF))
-         },
-         decodeStringToByteArray(FF, cF) {
-           this.init_();
-           const IF = cF ? this.charToByteMapWebSafe_ : this.charToByteMap_,
-             KF = [];
-           for (let sF = 0; sF < FF.length;) {
-             const cF = IF[FF.charAt(sF++)],
-               uF = sF < FF.length ? IF[FF.charAt(sF)] : 0;
-             ++sF;
-             const iF = sF < FF.length ? IF[FF.charAt(sF)] : 64;
-             ++sF;
-             const bF = sF < FF.length ? IF[FF.charAt(sF)] : 64;
-             if (++sF, null == cF || null == uF || null == iF || null == bF) throw new AF;
-             const oF = cF << 2 | uF >> 4;
- ... (5 more removed lines; see GitHub link above)
+             return bb
+           }
+           return this._scene.meshes.filter((bb => bb.material === this))
+         }
+         forceCompilation(bb, Lb, Qb, Yb) {
+           const Vb = {
+               clipPlane: !1,
+               useInstances: !1,
+               ...Qb
+             },
+             Hb = this.N_(),
+             Sb = this.allowShaderHotSwapping;
+           this.allowShaderHotSwapping = !1;
+           const rb = () => {
+             if (!this._scene || !this._scene.MG()) return;
+             const Qb = Hb.clipPlane;
+ ... (6 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L118` → after: `L1028-L1106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1028-L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/330.js#L1028-L1106) · [Before (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/330.js#L118)

```diff
-             }
+               Qb && (this.allowShaderHotSwapping = Sb, Hb && Yb && Yb(Hb), Lb && Lb(this))
+             } else this.isReady() ? (this.allowShaderHotSwapping = Sb, Lb && Lb(this)) : setTimeout(rb, 16);
+             Vb.clipPlane && (Hb.clipPlane = Qb)
+           };
+           rb()
+         }
+         async forceCompilationAsync(bb, Lb) {
+           return await new Promise(((Qb, Yb) => {
+             this.forceCompilation(bb, (() => {
+               Qb()
+             }), Lb, (bb => {
+               Yb(bb)
+             }))
+           }))
+         }
+         qHb(Lb) {
+ ... (63 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L120-L125` → after: `L1108-L1116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1108-L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/330.js#L1108-L1116) · [Before (L120-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/330.js#L120-L125)

```diff
-           return KF
-         },
-         init_() {
-           if (!this.byteToCharMap_) {
-             this.byteToCharMap_ = {}, this.charToByteMap_ = {}, this.byteToCharMapWebSafe_ = {}, this.charToByteMapWebSafe_ = {};
-             for (let FF = 0; FF < this.ENCODED_VALS.length; FF++) this.byteToCharMap_[FF] = this.ENCODED_VALS.charAt(FF), this.charToByteMap_[this.byteToCharMap_[FF]] = FF, this.byteToCharMapWebSafe_[FF] = this.ENCODED_VALS_WEBSAFE.charAt(FF), this.charToByteMapWebSafe_[this.byte … [truncated]
+         }
+         setPrePassRenderer(bb) {
+           return !1
+         }
+         dispose(bb, Lb, Qb) {
+           const Yb = this.N_();
+           if (Yb.stopAnimation(this), Yb.freeProcessedMaterials(), Yb.removeMaterial(this), this._eventInfo.forceDisposeTextures = Lb, this._callbackPluginEventGeneric(2, this._eventInfo), this._parentContainer) {
+             const bb = this._parentContainer.materials.indexOf(this);
+             bb > -1 && this._parentContainer.materials.splice(bb, 1), this._parentContainer = null
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L128-L144` → after: `L1129-L1144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1129-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/330.js#L1129-L1144) · [Before (L128-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/330.js#L128-L144)

```diff
-       };
-     class AF extends Error {
-       constructor() {
-         super(...arguments), this.name = "DecodeBase64StringError"
-       }
-     }
-     const uF = function(FF) {
-         return function(FF) {
-           const cF = KF(FF);
-           return sF.encodeByteArray(cF, !0)
-         }(FF).replace(/\./g, "")
-       },
-       iF = function(FF) {
-         try {
-           return sF.decodeString(FF, !0)
-         } catch (cF) {
- ... (1 more removed lines; see GitHub link above)
+         _disposeMeshResources(bb) {
+           if (!bb) return;
+           const Lb = bb.geometry,
+             Qb = bb._internalAbstractMeshDataInfo._materialForRenderPass;
+           if (this._storeEffectOnSubMeshes) {
+             if (bb.bC && Qb)
+               for (const Yb of bb.bC) {
+                 const bb = Yb._drawWrappers;
+                 for (let Vb = 0; Vb < bb.length; Vb++) {
+                   const Hb = bb[Vb]?.effect;
+                   if (!Hb) continue;
+                   Qb[Vb] === this && (Lb?._releaseVertexArrayObject(Hb), Yb._removeDrawWrapper(Vb, !0, !0))
+                 }
+               }
+           } else Lb?._releaseVertexArrayObject(this._drawWrapper.effect);
+           bb.material !== this || bb.rFb || (bb.material = null)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L146-L164` → after: `L1146-L1173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1146-L1173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/330.js#L1146-L1173) · [Before (L146-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/330.js#L146-L164)

```diff
-         return null
-       };
-     const bF = () => function() {
-         if ("undefined" !== typeof self) return self;
-         if ("undefined" !== typeof window) return window;
-         if ("undefined" !== typeof IF.g) return IF.g;
-         throw new Error("Unable to locate global object.")
-       }().__FIREBASE_DEFAULTS__,
-       oF = () => {
-         try {
-           return bF() || (() => {
-             if ("undefined" === typeof process) return
-           })() || (() => {
-             if ("undefined" === typeof document) return;
-             let FF;
-             try {
- ... (3 more removed lines; see GitHub link above)
+         serialize() {
+           const bb = Xb.b.Serialize(this);
+           return bb.stencil = this.stencil.serialize(), bb.uniqueId = this.uniqueId, this._serializePlugins(bb), bb
+         }
+         _serializePlugins(bb) {
+           if (bb.plugins = {}, this.pluginManager)
+             for (const Lb of this.pluginManager._plugins) Lb.doNotSerialize || (bb.plugins[Lb.getClassName()] = Lb.serialize())
+         }
+         static ParseAlphaMode(bb, Lb) {
+           void 0 !== bb._alphaMode ? Lb._alphaMode = Array.isArray(bb._alphaMode) ? [...bb._alphaMode] : [bb._alphaMode] : void 0 !== bb.alphaMode ? Lb._alphaMode = Array.isArray(bb.alphaMode) ? [...bb.alphaMode] : [bb.alphaMode] : Lb._alphaMode = [2]
+         }
+         static Parse(Lb, Qb, Yb) {
+           if (Lb.customType) {
+             if ("BABYLON.PBRMaterial" === Lb.customType && Lb.overloadedAlbedo && (Lb.customType = "BABYLON.LegacyPBRMaterial", !BABYLON.LegacyPBRMaterial)) return Ab.d.Error("Your scene is trying to load a legacy version of the PBRMaterial, please, include it from the materials  … [truncated]
+           } else Lb.customType = "BABYLON.StandardMaterial";
+           const Vb = Hb.g.Instantiate(Lb.customType).Parse(Lb, Qb, Yb);
+ ... (12 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L172-L184` → after: `L1176-L1563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1176-L1563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/330.js#L1176-L1563) · [Before (L172-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/330.js#L172-L184)

```diff
-       },
-       rF = FF => {
-         var cF, IF;
-         return null === (IF = null === (cF = oF()) || void 0 === cF ? void 0 : cF.emulatorHosts) || void 0 === IF ? void 0 : IF[FF]
-       },
-       GF = () => {
-         var FF;
-         return null === (FF = oF()) || void 0 === FF ? void 0 : FF.config
-       },
-       kF = FF => {
-         var cF;
-         return null === (cF = oF()) || void 0 === cF ? void 0 : cF[`_${FF}`]
-       };
+       }, (() => {
+         const Hb = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+         Lb = [(0, Vb.E)()], Qb = [(0, Vb.E)()], ib = [(0, Vb.E)()], ab = [(0, Vb.E)()], lb = [(0, Vb.E)()], Nb = [(0, Vb.E)()], sb = [(0, Vb.E)()], xb = [(0, Vb.E)("alpha")], zb = [(0, Vb.E)("backFaceCulling")], Pb = [(0, Vb.E)("textureRepetitionMode")], gb = [(0, Vb.E)("textureR … [truncated]
+           kind: "getter",
+           name: "pointsCloud",
+           static: !1,
+           private: !1,
+           access: {
+             has: bb => "pointsCloud" in bb,
+             get: bb => bb.pointsCloud
+           },
+           metadata: Hb
+         }, null, Wb), (0, Yb.i)(bb, null, qb, {
+           kind: "getter",
+           name: "fillMode",
+           static: !1,
+ ... (372 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L186-L189` → after: `L1565-L1566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1565-L1566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/330.js#L1565-L1566) · [Before (L186-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/330.js#L186-L189)

```diff
-       constructor() {
-         this.reject = () => {}, this.resolve = () => {}, this.promise = new Promise(((FF, cF) => {
-           this.resolve = FF, this.reject = cF
-         }))
+       static get DiffuseTextureEnabled() {
+         return this._DiffuseTextureEnabled
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L191-L194` → after: `L1568-L1713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1568-L1713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/330.js#L1568-L1713) · [Before (L191-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/330.js#L191-L194)

```diff
-       wrapCallback(FF) {
-         return (cF, IF) => {
-           cF ? this.reject(cF) : this.resolve(IF), "function" === typeof FF && (this.promise.catch((() => {})), 1 === FF.length ? FF(cF) : FF(cF, IF))
-         }
+       static set DiffuseTextureEnabled(bb) {
+         this._DiffuseTextureEnabled !== bb && (this._DiffuseTextureEnabled = bb, Yb.e.MarkAllMaterialsAsDirty(1))
+       }
+       static get BaseWeightTextureEnabled() {
+         return this._BaseWeightTextureEnabled
+       }
+       static set BaseWeightTextureEnabled(bb) {
+         this._BaseWeightTextureEnabled !== bb && (this._BaseWeightTextureEnabled = bb, Yb.e.MarkAllMaterialsAsDirty(1))
+       }
+       static get BaseDiffuseRoughnessTextureEnabled() {
+         return this._BaseDiffuseRoughnessTextureEnabled
+       }
+       static set BaseDiffuseRoughnessTextureEnabled(bb) {
+         this._BaseDiffuseRoughnessTextureEnabled !== bb && (this._BaseDiffuseRoughnessTextureEnabled = bb, Yb.e.MarkAllMaterialsAsDirty(1))
+       }
+       static get DetailTextureEnabled() {
+ ... (130 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L198-L199` → after: `L1776-L1778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1776-L1778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/330.js#L1776-L1778) · [Before (L198-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/330.js#L198-L199)

```diff
-     function YF() {
-       return "undefined" !== typeof navigator && "string" === typeof navigator.userAgent ? navigator.userAgent : ""
+     function Fb(bb, Lb, Qb) {
+       let Yb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       Qb && bb.fogEnabled && (!Lb || Lb.applyFog) && 0 !== bb.fogMode && (Qb.setFloat4("vFogInfos", bb.fogMode, bb.fogStart, bb.fogEnd, bb.fogDensity), Yb ? (bb.fogColor.toLinearSpaceToRef(mb, bb.MG().useExactSrgbConversions), Qb.setColor3("vFogColor", mb)) : Qb.setColor3("vFogCo … [truncated]
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L202-L203` → after: `L1781-L1783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1781-L1783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/330.js#L1781-L1783) · [Before (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/330.js#L202-L203)

```diff
-     function zF() {
-       return "undefined" !== typeof window && !!(window.cordova || window.phonegap || window.PhoneGap) && /ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(YF())
+     function wb(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb, mb) {
+       const Fb = bb.numMaxInfluencers || bb.numInfluencers;
+       return Fb <= 0 ? 0 : (Lb.push("#define MORPHTARGETS"), bb.hasPositions && Lb.push("#define MORPHTARGETTEXTURE_HASPOSITIONS"), bb.hasNormals && Lb.push("#define MORPHTARGETTEXTURE_HASNORMALS"), bb.hasTangents && Lb.push("#define MORPHTARGETTEXTURE_HASTANGENTS"), bb.hasUVs && … [truncated]
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L206-L208` → after: `L1786-L1800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1786-L1800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/330.js#L1786-L1800) · [Before (L206-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/330.js#L206-L208)

```diff
-     function BF() {
-       const FF = "object" === typeof chrome ? chrome.runtime : "object" === typeof browser ? browser.runtime : void 0;
-       return "object" === typeof FF && void 0 !== FF.id
+     function Xb(bb, Lb, Qb) {
+       let Hb = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
+       const Sb = Qb.NUM_MORPH_INFLUENCERS;
+       if (Sb > 0 && Vb.e.LastCreatedEngine) {
+         const rb = Vb.e.LastCreatedEngine.getCaps().maxVertexAttribs,
+           fb = Lb.morphTargetManager;
+         if (fb?.isUsingTextureForTargets) return;
+         const mb = fb && fb.supportsPositions && Hb,
+           Ab = fb && fb.supportsNormals && Qb.NORMAL,
+           Fb = fb && fb.supportsTangents && Qb.TANGENT,
+           wb = fb && fb.supportsUVs && Qb.UV1,
+           Xb = fb && fb.supportsUV2s && Qb.UV2,
+           Gb = fb && fb.supportsColors && Qb.VERTEXCOLOR;
+         for (let Qb = 0; Qb < Sb; Qb++) mb && bb.push("position" + Qb), Ab && bb.push("normal" + Qb), Fb && bb.push("tangent" + Qb), wb && bb.push("uv_" + Qb), Xb && bb.push("uv2_" + Qb), Gb && bb.push("color" + Qb), bb.length > rb && Yb.d.Error("Cannot add more vertex attributes … [truncated]
+       }
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L211-L212` → after: `L1803-L1805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1803-L1805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/330.js#L1803-L1805) · [Before (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/330.js#L211-L212)

```diff
-     function JF() {
-       return "object" === typeof navigator && "ReactNative" === navigator.product
+     function Gb(bb) {
+       let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+       bb.push("world0"), bb.push("world1"), bb.push("world2"), bb.push("world3"), Lb && (bb.push("previousWorld0"), bb.push("previousWorld1"), bb.push("previousWorld2"), bb.push("previousWorld3"))
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L215-L217` → after: `L1808-L1810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1808-L1810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/330.js#L1808-L1810) · [Before (L215-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/330.js#L215-L217)

```diff
-     function SF() {
-       const FF = YF();
-       return FF.indexOf("MSIE ") >= 0 || FF.indexOf("Trident/") >= 0
+     function Tb(bb, Lb) {
+       const Qb = bb.morphTargetManager;
+       bb && Qb && Lb.setFloatArray("morphTargetInfluences", Qb.influences)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L220-L225` → after: `L1813-L1814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1813-L1814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/330.js#L1813-L1814) · [Before (L220-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/330.js#L220-L225)

```diff
-     function VF() {
-       try {
-         return "object" === typeof indexedDB
-       } catch (FF) {
-         return !1
-       }
+     function kb(bb, Lb) {
+       Lb.bindToEffect(bb, "Scene")
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L228-L243` → after: `L1817-L1829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1817-L1829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/330.js#L1817-L1829) · [Before (L228-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/330.js#L228-L243)

```diff
-     function tF() {
-       return new Promise(((FF, cF) => {
-         try {
-           let IF = !0;
-           const KF = "validate-browser-context-for-indexeddb-analytics-module",
-             sF = self.indexedDB.open(KF);
-           sF.onsuccess = () => {
-             sF.result.close(), IF || self.indexedDB.deleteDatabase(KF), FF(!0)
-           }, sF.onupgradeneeded = () => {
-             IF = !1
-           }, sF.onerror = () => {
-             var FF;
-             cF((null === (FF = sF.error) || void 0 === FF ? void 0 : FF.message) || "")
-           }
-         } catch (IF) {
-           cF(IF)
+     function ib(bb, Lb, Qb, Yb) {
+       let Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
+         Hb = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+         Sb = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
+         fb = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
+         mb = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
+         Ab = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
+         Fb = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
+         wb = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 0;
+       if (bb.texturesEnabled && Vb && rb.c.ReflectionTextureEnabled) {
+         if (Qb.OYb("reflectionMatrix", Vb.getReflectionTextureMatrix()), Qb.updateFloat2("vReflectionInfos", Vb.level * bb.iblIntensity, wb), fb && Vb.boundingBoxSize) {
+           const bb = Vb;
+           Qb.updateVector3("vReflectionPosition", bb.boundingBoxPosition), Qb.updateVector3("vReflectionSize", bb.boundingBoxSize)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L245` → after: `L1831-L1845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1831-L1845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/330.js#L1831-L1845) · [Before (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/330.js#L245)

```diff
-       }))
+         if (Hb) {
+           const bb = Vb.getSize().width;
+           Qb.updateFloat2("vReflectionFilteringInfo", bb, Math.log2(bb))
+         }
+         if (Ab && !Lb.USEIRRADIANCEMAP) {
+           const bb = Vb.sphericalPolynomial;
+           if (Lb.USESPHERICALFROMREFLECTIONMAP && bb)
+             if (Lb.SPHERICAL_HARMONICS) {
+               const Lb = bb.preScaledHarmonics;
+               Qb.updateVector3("vSphericalL00", Lb.l00), Qb.updateVector3("vSphericalL1_1", Lb.l1_1), Qb.updateVector3("vSphericalL10", Lb.l10), Qb.updateVector3("vSphericalL11", Lb.l11), Qb.updateVector3("vSphericalL2_2", Lb.l2_2), Qb.updateVector3("vSphericalL2_1", Lb.l2_1), Qb … [truncated]
+             } else Qb.updateFloat3("vSphericalX", bb.x.x, bb.x.y, bb.x.z), Qb.updateFloat3("vSphericalY", bb.y.x, bb.y.y, bb.y.z), Qb.updateFloat3("vSphericalZ", bb.z.x, bb.z.y, bb.z.z), Qb.updateFloat3("vSphericalXX_ZZ", bb.xx.x - bb.zz.x, bb.xx.y - bb.zz.y, bb.xx.z - bb.zz.z),  … [truncated]
+         } else mb && Lb.USEIRRADIANCEMAP && Lb.USE_IRRADIANCE_DOMINANT_DIRECTION && Vb.irradianceTexture && Qb.updateVector3("vReflectionDominantDirection", Vb.irradianceTexture._dominantDirection);
+         Sb && Qb.updateFloat3("vReflectionMicrosurfaceInfos", Vb.getSize().width, Vb.lodGenerationScale, Vb.lodGenerationOffset)
+       }
+       Fb && Qb.updateColor3("vReflectionColor", Yb)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L248-L253` → after: `L1848-L1854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1848-L1854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/330.js#L1848-L1854) · [Before (L248-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/330.js#L248-L253)

```diff
-     function RF() {
-       return !("undefined" === typeof navigator || !navigator.cookieEnabled)
-     }
-     class pF extends Error {
-       constructor(FF, cF, IF) {
-         super(cF), this.code = FF, this.customData = IF, this.name = "FirebaseError", Object.setPrototypeOf(this, pF.prototype), Error.captureStackTrace && Error.captureStackTrace(this, fF.prototype.create)
+     function ab(bb, Lb, Qb) {
+       let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
+         Vb = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+       if (Yb && rb.c.ReflectionTextureEnabled) {
+         Lb.LODBASEDMICROSFURACE ? Qb.setTexture("reflectionSampler", Yb) : (Qb.setTexture("reflectionSampler", Yb._lodTextureMid || Yb), Qb.setTexture("reflectionSamplerLow", Yb._lodTextureLow || Yb), Qb.setTexture("reflectionSamplerHigh", Yb._lodTextureHigh || Yb)), Lb.USEIRRADI … [truncated]
+         const Hb = bb.iblCdfGenerator;
+         Vb && Hb && Qb.setTexture("icdfSampler", Hb.getIcdfTexture())
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L256-L272` → after: `L1857-L1859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1857-L1859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/330.js#L1857-L1859) · [Before (L256-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/330.js#L256-L272)

```diff
-     class fF {
-       constructor(FF, cF, IF) {
-         this.service = FF, this.serviceName = cF, this.errors = IF
-       }
-       create(FF) {
-         const cF = (arguments.length <= 1 ? void 0 : arguments[1]) || {},
-           IF = `${this.service}/${FF}`,
-           KF = this.errors[FF],
-           sF = KF ? function(FF, cF) {
-             return FF.replace(MF, ((FF, IF) => {
-               const KF = cF[IF];
-               return null != KF ? String(KF) : `<${IF}?>`
-             }))
-           }(KF, cF) : "Error",
-           AF = `${this.serviceName}: ${sF} (${IF}).`;
-         return new pF(IF, AF, cF)
- ... (1 more removed lines; see GitHub link above)
+ 
+     function lb(bb, Lb, Qb) {
+       Lb._needUVs = !0, Lb[Qb] = !0, bb.optimizeUVAllocation && bb.getTextureMatrix().isIdentityAs3x2() ? (Lb[Qb + "DIRECTUV"] = bb.coordinatesIndex + 1, Lb["MAINUV" + (bb.coordinatesIndex + 1)] = !0) : Lb[Qb + "DIRECTUV"] = 0
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L276-L279` → after: `L1862-L1864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1862-L1864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/330.js#L1862-L1864) · [Before (L276-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/330.js#L276-L279)

```diff
-     function eF(FF) {
-       for (const cF in FF)
-         if (Object.prototype.hasOwnProperty.call(FF, cF)) return !1;
-       return !0
+     function Nb(bb, Lb, Qb) {
+       const Yb = bb.getTextureMatrix();
+       Lb.OYb(Qb + "Matrix", Yb)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L282-L296` → after: `L1867-L1868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1867-L1868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/330.js#L1867-L1868) · [Before (L282-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/330.js#L282-L296)

```diff
-     function DF(FF, cF) {
-       if (FF === cF) return !0;
-       const IF = Object.keys(FF),
-         KF = Object.keys(cF);
-       for (const sF of IF) {
-         if (!KF.includes(sF)) return !1;
-         const IF = FF[sF],
-           AF = cF[sF];
-         if (LF(IF) && LF(AF)) {
-           if (!DF(IF, AF)) return !1
-         } else if (IF !== AF) return !1
-       }
-       for (const sF of KF)
-         if (!IF.includes(sF)) return !1;
-       return !0
+     function sb(bb, Lb, Qb) {
+       Qb.BAKED_VERTEX_ANIMATION_TEXTURE && Qb.INSTANCES && bb.push("bakedVertexAnimationSettingsInstanced")
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L299-L300` → after: `L1871-L1882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1871-L1882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/330.js#L1871-L1882) · [Before (L299-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/330.js#L299-L300)

```diff
-     function LF(FF) {
-       return null !== FF && "object" === typeof FF
+     function xb(bb, Lb, Qb) {
+       var Yb;
+       if (Lb && bb && (bb.computeBonesUsingShaders && Lb._bonesComputationForcedToCPU && (bb.computeBonesUsingShaders = !1), bb.useBones && bb.computeBonesUsingShaders && bb.skeleton)) {
+         const Vb = bb.skeleton;
+         if (Vb.isUsingTextureForMatrices && Lb.getUniformIndex("boneTextureInfo") > -1) {
+           const Qb = Vb.getTransformMatrixTexture(bb);
+           Lb.setTexture("boneSampler", Qb), Lb.setFloat2("boneTextureInfo", Vb._textureWidth, Vb._textureHeight)
+         } else {
+           const Hb = Vb.getTransformMatrices(bb);
+           Hb && (Lb.setMatrices("mBones", Hb), Qb && bb.N_().prePassRenderer && bb.N_().prePassRenderer.getIndex(2) && (Qb.previousBones[bb.uniqueId] || (Qb.previousBones[bb.uniqueId] = Hb.slice()), Lb.setMatrices("mPreviousBones", Qb.previousBones[bb.uniqueId]), Yb = Hb, Qb.prev … [truncated]
+         }
+       }
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L303-L308` → after: `L1885-L1887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1885-L1887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/330.js#L1885-L1887) · [Before (L303-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/330.js#L303-L308)

```diff
-     function CF(FF) {
-       const cF = [];
-       for (const [IF, KF] of Object.entries(FF)) Array.isArray(KF) ? KF.forEach((FF => {
-         cF.push(encodeURIComponent(IF) + "=" + encodeURIComponent(FF))
-       })) : cF.push(encodeURIComponent(IF) + "=" + encodeURIComponent(KF));
-       return cF.length ? "&" + cF.join("&") : ""
+     function zb(bb, Lb, Qb, Yb, Vb) {
+       let Hb = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
+       bb._bindLight(Lb, Qb, Yb, Vb, Hb)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L311-L318` → after: `L1892-L1897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1892-L1897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/330.js#L1892-L1897) · [Before (L311-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/330.js#L311-L318)

```diff
-     function xF(FF) {
-       const cF = {};
-       return FF.replace(/^\?/, "").split("&").forEach((FF => {
-         if (FF) {
-           const [IF, KF] = FF.split("=");
-           cF[decodeURIComponent(IF)] = decodeURIComponent(KF)
-         }
-       })), cF
+     function Jb(bb, Lb, Qb, Yb) {
+       let Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 4;
+       const Hb = Math.min(Lb.lightSources.length, Vb);
+       for (let Sb = 0; Sb < Hb; Sb++) {
+         zb(Lb.lightSources[Sb], Sb, bb, Qb, "boolean" === typeof Yb ? Yb : Yb.SPECULARTERM, Lb.receiveShadows)
+       }
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L321-L325` → after: `L1900-L1901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1900-L1901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/330.js#L1900-L1901) · [Before (L321-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/330.js#L321-L325)

```diff
-     function aF(FF) {
-       const cF = FF.indexOf("?");
-       if (!cF) return "";
-       const IF = FF.indexOf("#", cF);
-       return FF.substring(cF, IF > 0 ? IF : void 0)
+     function eb(bb, Lb, Qb, Yb) {
+       Qb.NUM_BONE_INFLUENCERS > 0 && (Yb.addCPUSkinningFallback(0, Lb), bb.push("matricesIndices"), bb.push("matricesWeights"), Qb.NUM_BONE_INFLUENCERS > 4 && (bb.push("matricesIndicesExtra"), bb.push("matricesWeightsExtra")))
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L329-L330` → after: `L1905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/330.js#L1905) · [Before (L329-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/330.js#L329-L330)

```diff
-       const IF = new PF(FF, cF);
-       return IF.subscribe.bind(IF)
+       (Lb.INSTANCES || Lb.THIN_INSTANCES) && Gb(bb, !!Lb.PREPASS_VELOCITY), Lb.INSTANCESCOLOR && bb.push("instanceColor")
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L332-L394` → after: `L1907-L1927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1907-L1927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/330.js#L1907-L1927) · [Before (L332-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/330.js#L332-L394)

```diff
-     class PF {
-       constructor(FF, cF) {
-         this.observers = [], this.unsubscribes = [], this.observerCount = 0, this.task = Promise.resolve(), this.finalized = !1, this.onNoObservers = cF, this.task.then((() => {
-           FF(this)
-         })).catch((FF => {
-           this.error(FF)
-         }))
-       }
-       next(FF) {
-         this.forEachObserver((cF => {
-           cF.next(FF)
-         }))
-       }
-       error(FF) {
-         this.forEachObserver((cF => {
-           cF.error(FF)
- ... (47 more removed lines; see GitHub link above)
+ 
+     function pb(bb, Lb) {
+       let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 4,
+         Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+         Vb = 0;
+       for (let Hb = 0; Hb < Qb && bb["LIGHT" + Hb]; Hb++) Hb > 0 && (Vb = Yb + Hb, Lb.addFallback(Vb, "LIGHT" + Hb)), bb.SHADOWS || (bb["SHADOW" + Hb] && Lb.addFallback(Yb, "SHADOW" + Hb), bb["SHADOWPCF" + Hb] && Lb.addFallback(Yb, "SHADOWPCF" + Hb), bb["SHADOWPCSS" + Hb] && Lb.a … [truncated]
+       return Vb
+     }
+ 
+     function Mb(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
+       let rb = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
+         fb = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
+         mb = arguments.length > 9 ? arguments[9] : void 0,
+         Ab = arguments.length > 10 ? arguments[10] : void 0;
+       if (Sb._areMiscDirty) {
+         Sb.LOGARITHMICDEPTH = Qb, Sb.POINTSIZE = Yb, Sb.FOG = Vb && function(bb, Lb) {
+ ... (5 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L398-L402` → after: `L1931-L1939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1931-L1939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/330.js#L1931-L1939) · [Before (L398-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/330.js#L398-L402)

```diff
-     function TF() {}
-     const dF = 1e3,
-       XF = 2,
-       yF = 144e5,
-       lF = .5;
+     function ob(bb, Lb, Qb) {
+       let Yb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       if (!bb.lightsEnabled || Yb) return !0;
+       const Vb = Lb.lightSources,
+         Hb = Math.min(Vb.length, Qb);
+       for (let Sb = 0; Sb < Hb; Sb++)
+         if (!Vb[Sb].areLightTexturesReady()) return !1;
+       return !0
+     }
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L404-L408` → after: `L1941-L1973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1941-L1973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/330.js#L1941-L1973) · [Before (L404-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/330.js#L404-L408)

```diff
-     function HF(FF) {
-       let cF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : XF;
-       const IF = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dF) * Math.pow(cF, FF),
-         KF = Math.round(lF * IF * (Math.random() - .5) * 2);
-       return Math.min(yF, IF + KF)
+     function jb(bb, Lb, Qb, Vb) {
+       let Hb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 4,
+         Sb = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+       if (!Qb._areLightsDirty) return Qb._needNormals;
+       const rb = Hb;
+       Hb = function(bb, Lb) {
+         const Qb = bb.MG().getCaps().maxUniformBuffersPerShaderStage;
+         if (null == Qb) return Lb;
+         const Yb = Math.max(Qb - Pb, 1);
+         return Math.min(Lb, Yb)
+       }(bb, Hb);
+       let fb = 0;
+       const mb = {
+         needNormals: Qb._needNormals,
+         needRebuild: !1,
+         lightmapMode: !1,
+ ... (17 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L411-L412` → after: `L1976-L2014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1976-L2014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/330.js#L1976-L2014) · [Before (L411-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/330.js#L411-L412)

```diff
-     function OF(FF) {
-       return FF && FF._delegate ? FF._delegate : FF
+     function Ib(bb, Lb, Qb) {
+       let Yb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+         Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 8,
+         Hb = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+       if (Lb && rb.c.ReflectionTextureEnabled) {
+         if (!Lb.isReadyOrNotBlocking()) return !1;
+         Qb._needNormals = !0, Qb.REFLECTION = !0, Qb.GAMMAREFLECTION = Lb.gammaSpace, Qb.RGBDREFLECTION = Lb.isRGBD, Qb.LODINREFLECTIONALPHA = Lb.lodLevelInAlpha, Qb.LINEARSPECULARREFLECTION = Lb.linearSpecularLOD, Qb.USEIRRADIANCEMAP = !1, Qb.LODBASEDMICROSFURACE = bb.MG().getCa … [truncated]
+         const Sb = bb.MG();
+         switch (Yb && Vb > 0 ? (Qb.NUM_SAMPLES = "" + Vb, Sb._features.needTypeSuffixInShaderConstants && (Qb.NUM_SAMPLES = Qb.NUM_SAMPLES + "u"), Qb.REALTIME_FILTERING = !0, bb.iblCdfGenerator && (Qb.IBL_CDF_FILTERING = !0)) : Qb.REALTIME_FILTERING = !1, Qb.INVERTCUBICMAP = 6 == … [truncated]
+           case 0:
+             Qb.REFLECTIONMAP_EXPLICIT = !0;
+             break;
+           case 2:
+             Qb.REFLECTIONMAP_PLANAR = !0;
+             break;
+           case 4:
+ ... (23 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L458-L468` → after: `L2017-L2033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR2017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L2017-L2033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/330.js#L2017-L2033) · [Before (L458-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/330.js#L458-L468)

```diff
-     function YF(FF) {
-       return FF !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (iF || (iF = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(FF) ? function() {
-         for (var cF = arguments.length, IF = new Array(cF), KF = 0; KF < cF; KF++) IF[KF] = arguments[KF];
-         return FF.apply(JF(this), IF), BF(bF.get(this))
-       } : function() {
-         for (var cF = arguments.length, IF = new Array(cF), KF = 0; KF < cF; KF++) IF[KF] = arguments[KF];
-         return BF(FF.apply(JF(this), IF))
-       } : function(cF) {
-         for (var IF = arguments.length, KF = new Array(IF > 1 ? IF - 1 : 0), sF = 1; sF < IF; sF++) KF[sF - 1] = arguments[sF];
-         const AF = FF.call(JF(this), cF, ...KF);
-         return rF.set(AF, cF.sort ? cF.sort() : [cF]), BF(AF)
+     function Eb(bb, Lb, Qb, Yb, Vb, Sb, rb) {
+       switch (rb.needNormals = !0, void 0 === Vb["LIGHT" + Yb] && (rb.needRebuild = !0), Vb["LIGHT" + Yb] = !0, Vb["SPOTLIGHT" + Yb] = !1, Vb["HEMILIGHT" + Yb] = !1, Vb["POINTLIGHT" + Yb] = !1, Vb["DIRLIGHT" + Yb] = !1, Vb["AREALIGHT" + Yb] = !1, Vb["CLUSTLIGHT" + Yb] = !1, Qb.pr … [truncated]
+         case Hb.c.FALLOFF_GLTF:
+           Vb["LIGHT_FALLOFF_GLTF" + Yb] = !0;
+           break;
+         case Hb.c.FALLOFF_PHYSICAL:
+           Vb["LIGHT_FALLOFF_PHYSICAL" + Yb] = !0;
+           break;
+         case Hb.c.FALLOFF_STANDARD:
+           Vb["LIGHT_FALLOFF_STANDARD" + Yb] = !0
+       }
+       if (Sb && !Qb.specular.equalsFloats(0, 0, 0) && (rb.specularEnabled = !0), Vb["SHADOW" + Yb] = !1, Vb["SHADOWCSM" + Yb] = !1, Vb["SHADOWCSMDEBUG" + Yb] = !1, Vb["SHADOWCSMNUM_CASCADES" + Yb] = !1, Vb["SHADOWCSMUSESHADOWMAXZ" + Yb] = !1, Vb["SHADOWCSMNOBLEND" + Yb] = !1, Vb[ … [truncated]
+         const Lb = Qb.getShadowGenerator(bb.activeCamera) ?? Qb.getShadowGenerator();
+         if (Lb) {
+           const bb = Lb.getShadowMap();
+           bb && bb.renderList && bb.renderList.length > 0 && (rb.shadowEnabled = !0, Lb.prepareDefines(Vb, Yb))
+ ... (1 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L472-L489` → after: `L2038-L2052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR2038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L2038-L2052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/330.js#L2038-L2052) · [Before (L472-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/330.js#L472-L489)

```diff
-     function zF(FF) {
-       return "function" === typeof FF ? YF(FF) : (FF instanceof IDBTransaction && function(FF) {
-         if (oF.has(FF)) return;
-         const cF = new Promise(((cF, IF) => {
-           const KF = () => {
-               FF.removeEventListener("complete", sF), FF.removeEventListener("error", AF), FF.removeEventListener("abort", AF)
-             },
-             sF = () => {
-               cF(), KF()
-             },
-             AF = () => {
-               IF(FF.error || new DOMException("AbortError", "AbortError")), KF()
-             };
-           FF.addEventListener("complete", sF), FF.addEventListener("error", AF), FF.addEventListener("abort", AF)
-         }));
-         oF.set(FF, cF)
- ... (2 more removed lines; see GitHub link above)
+     function Ob(bb, Lb, Qb, Yb, Vb) {
+       let Hb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
+         rb = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
+         fb = function(bb, Lb) {
+           let Qb = !1;
+           if (bb.activeCamera) {
+             const Yb = Lb.CAMERA_ORTHOGRAPHIC ? 1 : 0,
+               Vb = Lb.CAMERA_PERSPECTIVE ? 1 : 0,
+               Hb = 1 === bb.activeCamera.mode ? 1 : 0,
+               Sb = 0 === bb.activeCamera.mode ? 1 : 0;
+             (Yb ^ Hb || Vb ^ Sb) && (Lb.CAMERA_ORTHOGRAPHIC = 1 === Hb, Lb.CAMERA_PERSPECTIVE = 1 === Sb, Qb = !0)
+           }
+           return Qb
+         }(bb, Yb);
+       !1 !== Hb && (fb = (0, Sb.f)(Qb, bb, Yb)), Yb.DEPTHPREPASS !== !Lb.getColorWrite() && (Yb.DEPTHPREPASS = !Yb.DEPTHPREPASS, fb = !0), Yb.INSTANCES !== Vb && (Yb.INSTANCES = Vb, fb = !0), Yb.THIN_INSTANCES !== rb && (Yb.THIN_INSTANCES = rb, fb = !0), fb && Yb.markAsUnprocesse … [truncated]
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L492-L512` → after: `L2059-L2103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR2059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L2059-L2103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/330.js#L2059-L2103) · [Before (L492-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/330.js#L492-L512)

```diff
-     function BF(FF) {
-       if (FF instanceof IDBRequest) return function(FF) {
-         const cF = new Promise(((cF, IF) => {
-           const KF = () => {
-               FF.removeEventListener("success", sF), FF.removeEventListener("error", AF)
-             },
-             sF = () => {
-               cF(BF(FF.result)), KF()
-             },
-             AF = () => {
-               IF(FF.error), KF()
-             };
-           FF.addEventListener("success", sF), FF.addEventListener("error", AF)
-         }));
-         return cF.then((cF => {
-           cF instanceof IDBCursor && bF.set(cF, FF)
- ... (5 more removed lines; see GitHub link above)
+     function qb(bb, Lb, Qb, Vb) {
+       let Hb = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+         Sb = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
+         rb = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
+       if (!Lb._areAttributesDirty && Lb._needNormals === Lb._normals && Lb._needUVs === Lb._uvs) return !1;
+       Lb._normals = Lb._needNormals, Lb._uvs = Lb._needUVs, Lb.NORMAL = Lb._needNormals && bb.isVerticesDataPresent("normal"), Lb._needNormals && bb.isVerticesDataPresent("tangent") && (Lb.TANGENT = !0);
+       for (let Yb = 1; Yb <= 6; ++Yb) Lb["UV" + Yb] = !!Lb._needUVs && bb.isVerticesDataPresent(`uv${1===Yb?"":Yb}`);
+       if (Qb) {
+         const Qb = bb.useVertexColors && bb.isVerticesDataPresent("color");
+         Lb.VERTEXCOLOR = Qb, Lb.VERTEXALPHA = bb.hasVertexAlpha && Qb && Sb
+       }
+       return bb.isVerticesDataPresent("instanceColor") && (bb.SFb || bb.hasThinInstances) && (Lb.INSTANCESCOLOR = !0), Vb && function(bb, Lb) {
+         if (bb.useBones && bb.computeBonesUsingShaders && bb.skeleton) {
+           Lb.NUM_BONE_INFLUENCERS = bb.numBoneInfluencers;
+           const Qb = void 0 !== Lb.BONETEXTURE;
+           if (bb.skeleton.isUsingTextureForMatrices && Qb) Lb.BONETEXTURE = !0;
+ ... (29 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L520-L553` → after: `L2107-L2109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR2107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L2107-L2109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/330.js#L2107-L2109) · [Before (L520-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/330.js#L520-L553)

```diff
-       if (!(FF instanceof IDBDatabase) || cF in FF || "string" !== typeof cF) return;
-       if (tF.get(cF)) return tF.get(cF);
-       const IF = cF.replace(/FromIndex$/, ""),
-         KF = cF !== IF,
-         sF = VF.includes(IF);
-       if (!(IF in (KF ? IDBIndex : IDBObjectStore).prototype) || !sF && !SF.includes(IF)) return;
-       const AF = async function(FF) {
-         const cF = this.transaction(FF, sF ? "readwrite" : "readonly");
-         let AF = cF.store;
-         for (var uF = arguments.length, iF = new Array(uF > 1 ? uF - 1 : 0), bF = 1; bF < uF; bF++) iF[bF - 1] = arguments[bF];
-         return KF && (AF = AF.index(iF.shift())), (await Promise.all([AF[IF](...iF), sF && cF.done]))[0]
-       };
-       return tF.set(cF, AF), AF
-     }
-     QF = (FF => ({
-       ...FF,
- ... (18 more removed lines; see GitHub link above)
+       if (bb.activeCamera) {
+         const Qb = Lb.MULTIVIEW;
+         Lb.MULTIVIEW = null !== bb.activeCamera.outputRenderTarget && bb.activeCamera.outputRenderTarget.getViewCount() > 1, Lb.MULTIVIEW != Qb && Lb.markAsUnprocessed()
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L615-L620` → after: `L2113-L2116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR2113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L2113-L2116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/330.js#L2113-L2116) · [Before (L615-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/330.js#L615-L620)

```diff
-     function Ic(FF, cF) {
-       try {
-         FF.container.XE(cF)
-       } catch (IF) {
-         eF.debug(`Component ${cF.name} failed to register with FirebaseApp ${FF.name}`, IF)
-       }
+     function cb(bb, Lb, Qb) {
+       const Yb = Lb.ORDER_INDEPENDENT_TRANSPARENCY,
+         Vb = Lb.ORDER_INDEPENDENT_TRANSPARENCY_16BITS;
+       Lb.ORDER_INDEPENDENT_TRANSPARENCY = bb.useOrderIndependentTransparency && Qb, Lb.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !bb.MG().getCaps().textureFloatLinearFiltering, Yb === Lb.ORDER_INDEPENDENT_TRANSPARENCY && Vb === Lb.ORDER_INDEPENDENT_TRANSPARENCY_16BITS || Lb.markAsU … [truncated]
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L623-L624` → after: `L2119-L2180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR2119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L2119-L2180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/330.js#L2119-L2180) · [Before (L623-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/330.js#L623-L624)

```diff
-     function Kc(FF, cF) {
-       FF.container.addOrOverwriteComponent(cF)
+     function yb(bb, Lb, Qb) {
+       const Yb = Lb.PREPASS;
+       if (!Lb._arePrePassDirty) return;
+       const Vb = [{
+         type: 1,
+         define: "PREPASS_POSITION",
+         index: "PREPASS_POSITION_INDEX"
+       }, {
+         type: 9,
+         define: "PREPASS_LOCAL_POSITION",
+         index: "PREPASS_LOCAL_POSITION_INDEX"
+       }, {
+         type: 2,
+         define: "PREPASS_VELOCITY",
+         index: "PREPASS_VELOCITY_INDEX"
+       }, {
+ ... (46 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L627-L632` → after: `L2183-L2190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR2183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L2183-L2190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/330.js#L2183-L2190) · [Before (L627-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/330.js#L627-L632)

```diff
-     function sc(FF) {
-       const cF = FF.name;
-       if (cc.has(cF)) return eF.debug(`There were multiple attempts to register component ${cF}.`), !1;
-       cc.set(cF, FF);
-       for (const IF of Fc.values()) Ic(IF, FF);
-       return !0
+     function Wb(bb, Lb, Qb, Yb) {
+       let Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
+         Hb = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+         Sb = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
+         rb = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
+         fb = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
+         mb = arguments.length > 9 && void 0 !== arguments[9] && arguments[9];
+       Vb && Vb.push("Light" + bb), Hb || (Lb.push("vLightData" + bb, "vLightDiffuse" + bb, "vLightSpecular" + bb, "vLightDirection" + bb, "vLightWidth" + bb, "vLightHeight" + bb, "vLightFalloff" + bb, "vLightGround" + bb, "vSliceData" + bb, "vSliceRanges" + bb, "lightMatrix" + bb … [truncated]
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L635-L639` → after: `L2193-L2196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR2193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L2193-L2196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/330.js#L2193-L2196) · [Before (L635-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/330.js#L635-L639)

```diff
-     function Ac(FF, cF) {
-       const IF = FF.container.getProvider("heartbeat").getImmediate({
-         optional: !0
-       });
-       return IF && IF.triggerHeartbeat(), FF.container.getProvider(cF)
+     function Db(bb, Lb, Qb) {
+       const Yb = ["vReflectionMicrosurfaceInfos", "vReflectionDominantDirection", "reflectionMatrix", "vReflectionInfos", "vReflectionPosition", "vReflectionSize", "vReflectionColor", "vReflectionFilteringInfo"];
+       Qb && Yb.push("vSphericalX", "vSphericalY", "vSphericalZ", "vSphericalXX_ZZ", "vSphericalYY_ZZ", "vSphericalZZ", "vSphericalXY", "vSphericalYZ", "vSphericalZX", "vSphericalL00", "vSphericalL1_1", "vSphericalL10", "vSphericalL11", "vSphericalL2_2", "vSphericalL2_1", "vSpheri … [truncated]
+       Lb.push("reflectionSampler", "reflectionSamplerLow", "reflectionSamplerHigh", "irradianceSampler", "icdfSampler")
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L642-L644` → after: `L2199-L2207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR2199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L2199-L2207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/330.js#L2199-L2207) · [Before (L642-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/330.js#L642-L644)

```diff
-     function uc(FF, cF) {
-       let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : WF;
-       Ac(FF, cF).clearInstance(IF)
+     function Ub(bb, Lb, Qb) {
+       let Yb, Vb, Hb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
+         Sb = null;
+       if (bb.uniformsNames) {
+         const rb = bb;
+         Yb = rb.uniformsNames, Vb = rb.uniformBuffersNames, Lb = rb.samplers, Qb = rb.defines, Hb = rb.maxSimultaneousLights || 0, Sb = rb.shaderLanguage ?? null
+       } else Yb = bb, Lb || (Lb = []);
+       for (let rb = 0; rb < Hb && Qb["LIGHT" + rb]; rb++) Wb(rb, Yb, Lb, Qb["PROJECTEDLIGHTTEXTURE" + rb], Vb, !1, Qb["IESLIGHTTEXTURE" + rb], Qb["CLUSTLIGHT" + rb], Qb["RECTAREALIGHTEMISSIONTEXTURE" + rb], 1 === Sb);
+       Qb.NUM_MORPH_INFLUENCERS && (Yb.push("morphTargetInfluences"), Yb.push("morphTargetCount")), Qb.BAKED_VERTEX_ANIMATION_TEXTURE && (Yb.push("bakedVertexAnimationSettings"), Yb.push("bakedVertexAnimationTextureSizeInverted"), Yb.push("bakedVertexAnimationTime"), Lb.push("bake … [truncated]
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L647-L648` → after: `L2210-L2216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR2210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L2210-L2216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/330.js#L2210-L2216) · [Before (L647-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/330.js#L647-L648)

```diff
-     function ic() {
-       cc.clear()
+     function Zb(bb) {
+       let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+         Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+         Yb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+         Vb = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+         Hb = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+       bb.addUniform("vReflectionInfos", 2), bb.addUniform("reflectionMatrix", 16), Lb && bb.addUniform("vReflectionMicrosurfaceInfos", 3), Qb && (bb.addUniform("vReflectionPosition", 3), bb.addUniform("vReflectionSize", 3)), Yb && (bb.addUniform("vReflectionFilteringInfo", 2), bb … [truncated]
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L650-L666` → after: `L2218-L2228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR2218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L2218-L2228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/330.js#L2218-L2228) · [Before (L650-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/330.js#L650-L666)

```diff
-     const bc = {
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
-       oc = new AF.c("app", "Firebase", bc);
-     class rc {
-       constructor(FF, cF, IF) {
- ... (1 more removed lines; see GitHub link above)
+   },
+   44542: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => Hb
+     });
+     var Yb = Qb(40628),
+       Vb = Qb(44475);
+     class Hb extends Vb.c {
+       constructor(bb, Lb) {
+         let Qb = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+         super(bb, Lb, void 0, arguments.length > 3 && void 0 !== arguments[3] && arguments[3]), this._normalMatrix = new Yb.c, this._storeEffectOnSubMeshes = Qb
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L668-L669` → after: `L2230-L2231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR2230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L2230-L2231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/330.js#L2230-L2231) · [Before (L668-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/330.js#L668-L669)

```diff
-       get automaticDataCollectionEnabled() {
-         return this.checkDestroyed(), this._automaticDataCollectionEnabled
+       getEffect() {
+         return this._storeEffectOnSubMeshes ? this._activeEffect : super.getEffect()
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L671-L672` → after: `L2233-L2234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR2233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L2233-L2234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/330.js#L2233-L2234) · [Before (L671-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/330.js#L671-L672)

```diff
-       set automaticDataCollectionEnabled(FF) {
-         this.checkDestroyed(), this._automaticDataCollectionEnabled = FF
+       isReady(bb, Lb) {
+         return !!bb && (!this._storeEffectOnSubMeshes || (!bb.bC || 0 === bb.bC.length || this.isReadyForSubMesh(bb, bb.bC[0], Lb)))
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L674-L675` → after: `L2236-L2238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR2236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L2236-L2238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/330.js#L2236-L2238) · [Before (L674-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/330.js#L674-L675)

```diff
-       get name() {
-         return this.checkDestroyed(), this._name
+       _isReadyForSubMesh(bb) {
+         const Lb = bb.materialDefines;
+         return !(this.checkReadyOnEveryCall || !bb.effect || !Lb || Lb._renderId !== this.N_().getRenderId())
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L677-L678` → after: `L2240-L2241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR2240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L2240-L2241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/330.js#L2240-L2241) · [Before (L677-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/330.js#L677-L678)

```diff
-       get options() {
-         return this.checkDestroyed(), this._options
+       bindOnlyWorldMatrix(bb) {
+         this._activeEffect.setMatrix("world", bb)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L680-L681` → after: `L2243-L2244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR2243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L2243-L2244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/330.js#L2243-L2244) · [Before (L680-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/330.js#L680-L681)

```diff
-       get config() {
-         return this.checkDestroyed(), this._config
+       bindOnlyNormalMatrix(bb) {
+         this._activeEffect.setMatrix("normalMatrix", bb)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L683-L684` → after: `L2246-L2247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR2246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L2246-L2247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/330.js#L2246-L2247) · [Before (L683-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/330.js#L683-L684)

```diff
-       get container() {
-         return this._container
+       bind(bb, Lb) {
+         Lb && this.bindForSubMesh(bb, Lb, Lb.bC[0])
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L686-L687` → after: `L2249-L2252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR2249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L2249-L2252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/330.js#L2249-L2252) · [Before (L686-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/330.js#L686-L687)

```diff
-       get isDeleted() {
-         return this._isDeleted
+       _afterBind(bb) {
+         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           Qb = arguments.length > 2 ? arguments[2] : void 0;
+         super._afterBind(bb, Lb, Qb), this.N_()._cachedEffect = Lb, Qb ? Qb._drawWrapper._forceRebindOnNextCall = !1 : this._drawWrapper._forceRebindOnNextCall = !1
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L689-L690` → after: `L2254-L2256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR2254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L2254-L2256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/330.js#L2254-L2256) · [Before (L689-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/330.js#L689-L690)

```diff
-       set isDeleted(FF) {
-         this._isDeleted = FF
+       _mustRebind(bb, Lb, Qb) {
+         let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
+         return Qb._drawWrapper._forceRebindOnNextCall || bb.isCachedMaterialInvalid(this, Lb, Yb)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L692-L695` → after: `L2258-L2259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR2258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L2258-L2259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/330.js#L2258-L2259) · [Before (L692-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/330.js#L692-L695)

```diff
-       checkDestroyed() {
-         if (this.isDeleted) throw oc.create("app-deleted", {
-           appName: this._name
-         })
+       dispose(bb, Lb, Qb) {
+         this._activeEffect = void 0, super.dispose(bb, Lb, Qb)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L698` → after: `L2262-L2268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR2262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L2262-L2268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/330.js#L2262-L2268) · [Before (L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/330.js#L698)

```diff
-     const Gc = "9.23.0";
+   },
+   44563: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => Hb,
+       i: () => Vb
+     });
+     const Yb = new WeakMap;
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L701-L717` → after: `L2271-L2273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR2271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L2271-L2273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/330.js#L2271-L2273) · [Before (L701-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/330.js#L701-L717)

```diff
-       let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-         IF = FF;
-       if ("object" !== typeof cF) {
-         cF = {
-           name: cF
-         }
-       }
-       const sF = Object.assign({
-           name: WF,
-           automaticDataCollectionEnabled: !1
-         }, cF),
-         uF = sF.name;
-       if ("string" !== typeof uF || !uF) throw oc.create("bad-app-name", {
-         appName: String(uF)
-       });
-       if (IF || (IF = (0, AF.F)()), !IF) throw oc.create("no-options");
- ... (1 more removed lines; see GitHub link above)
+       const Lb = bb.getVertexBuffers();
+       if (!Lb) return null;
+       let Qb = Yb.get(bb);
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L719-L722` → after: `L2275-L2295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR2275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L2275-L2295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/330.js#L2275-L2295) · [Before (L719-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/330.js#L719-L722)

```diff
-         if ((0, AF.y)(IF, iF.options) && (0, AF.y)(sF, iF.config)) return iF;
-         throw oc.create("duplicate-app", {
-           appName: uF
-         })
+         let bb = !1;
+         for (const Yb in Lb)
+           if (!Qb.has(Yb)) {
+             bb = !0;
+             break
+           } if (!bb) return Qb
+       } else Qb = new Map, Yb.set(bb, Qb);
+       for (const Yb in Lb) {
+         const bb = Lb[Yb];
+         if (bb) {
+           const Lb = bb.byteOffset,
+             Vb = bb.byteStride,
+             Hb = bb.type,
+             Sb = bb.normalized;
+           Qb.set(Yb, {
+             offset: Lb,
+ ... (5 more added lines; see GitHub link above)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L765-L876` → after: `L2301-L2304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR2301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L2301-L2304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/330.js#L2301-L2304) · [Before (L765-L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/330.js#L765-L876)

```diff
-       if (null !== FF && "function" !== typeof FF) throw oc.create("invalid-log-argument");
-       (0, sF.k)(FF, cF)
-     }
- 
-     function Sc(FF) {
-       (0, sF.h)(FF)
-     }
-     const Vc = "firebase-heartbeat-store";
-     let tc = null;
- 
-     function Rc() {
-       return tc || (tc = function(FF, cF) {
-         let {
-           blocked: IF,
-           upgrade: KF,
-           blocking: sF,
- ... (96 more removed lines; see GitHub link above)
+       Lb.forEach(((Lb, Qb) => {
+         const Yb = `vp_${Qb}_info`;
+         bb.setFloat4(Yb, Lb.offset, Lb.stride, Lb.type, Lb.normalized ? 1 : 0)
+       }))
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L878-L901` → after: `L2306-L2325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR2306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L2306-L2325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/330.js#L2306-L2325) · [Before (L878-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/330.js#L878-L901)

```diff
-     class Dc {
-       constructor(FF) {
-         this.app = FF, this._canUseIndexedDBPromise = this.runIndexedDBEnvironmentCheck()
-       }
-       async runIndexedDBEnvironmentCheck() {
-         return !!(0, AF.Z)() && (0, AF.ib)().then((() => !0)).catch((() => !1))
-       }
-       async read() {
-         if (await this._canUseIndexedDBPromise) {
-           return await async function(FF) {
-             try {
-               const cF = await Rc();
-               return await cF.transaction(Vc).objectStore(Vc).get(fc(FF))
-             } catch (cF) {
-               if (cF instanceof AF.f) eF.warn(cF.message);
-               else {
- ... (8 more removed lines; see GitHub link above)
+   },
+   44508: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => rb,
+       g: () => fb
+     });
+     var Yb = Qb(44185),
+       Vb = Qb(40628),
+       Hb = Qb(44189);
+     let Sb = (() => {
+       var bb;
+       let Lb, Qb, Vb = [];
+       return bb = class {
+         static extractMinAndMaxIndexed(bb, Lb, Qb, Yb, Vb, Hb) {
+           for (let Sb = Qb; Sb < Qb + Yb; Sb++) {
+             const Qb = 3 * Lb[Sb],
+ ... (4 more added lines; see GitHub link above)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L904-L925` → after: `L2328-L2334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR2328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L2328-L2334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/330.js#L2328-L2334) · [Before (L904-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/330.js#L904-L925)

```diff
-         return {
-           heartbeats: []
-         }
-       }
-       async overwrite(FF) {
-         var cF;
-         if (await this._canUseIndexedDBPromise) {
-           const IF = await this.read();
-           return pc(this.app, {
-             lastSentHeartbeatDate: null !== (cF = FF.lastSentHeartbeatDate) && void 0 !== cF ? cF : IF.lastSentHeartbeatDate,
-             heartbeats: FF.heartbeats
-           })
-         }
-       }
-       async add(FF) {
-         var cF;
- ... (6 more removed lines; see GitHub link above)
+         static extractMinAndMax(bb, Lb, Qb, Yb, Vb, Hb) {
+           for (let Sb = Lb, rb = Lb * Yb; Sb < Lb + Qb; Sb++, rb += Yb) {
+             const Lb = bb[rb],
+               Qb = bb[rb + 1],
+               Yb = bb[rb + 2];
+             Vb.minimizeInPlaceFromFloats(Lb, Qb, Yb), Hb.maximizeInPlaceFromFloats(Lb, Qb, Yb)
+           }
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L930-L934` → after: `L2381-L2389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR2381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L2381-L2389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/330.js#L2381-L2389) · [Before (L930-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/330.js#L930-L934)

```diff
-     function Lc(FF) {
-       return (0, AF.o)(JSON.stringify({
-         version: 2,
-         heartbeats: FF
-       })).length
+     function fb(bb, Lb, Qb) {
+       let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
+         Hb = arguments.length > 4 ? arguments[4] : void 0;
+       const rb = new Vb.l(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
+         fb = new Vb.l(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
+       return Hb || (Hb = 3), Sb.extractMinAndMax(bb, Lb, Qb, Hb, rb, fb), Yb && (rb.x -= rb.x * Yb.x + Yb.y, rb.y -= rb.y * Yb.x + Yb.y, rb.z -= rb.z * Yb.x + Yb.y, fb.x += fb.x * Yb.x + Yb.y, fb.y += fb.y * Yb.x + Yb.y, fb.z += fb.z * Yb.x + Yb.y), {
+         minimum: rb,
+         maximum: fb
+       }
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L939` → after: `L2392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR2392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L2392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/330.js#L2392) · [Before (L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/330.js#L939)

```diff
-   43971: (FF, cF, IF) => {
+   44484: (bb, Lb, Qb) => {
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L941-L942` → after: `L2394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR2394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L2394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/330.js#L2394) · [Before (L941-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/330.js#L941-L942)

```diff
-       c: () => iF,
-       f: () => sF
+       b: () => Ab
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L944` → after: `L2396-L2401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR2396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L2396-L2401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/330.js#L2396-L2401) · [Before (L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/330.js#L944)

```diff
-     var KF = IF(43977);
+     var Yb, Vb = Qb(44337),
+       Hb = Qb(44487),
+       Sb = Qb(44495),
+       rb = Qb(44508),
+       fb = Qb(44517),
+       mb = Qb(44066);
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L946-L950` → after: `L2403-L2445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR2403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L2403-L2445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/330.js#L2403-L2445) · [Before (L946-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/330.js#L946-L950)

```diff
-       constructor(FF, cF, IF) {
-         this.name = FF, this.instanceFactory = cF, this.type = IF, this.multipleInstances = !1, this.serviceProps = {}, this.instantiationMode = "LAZY", this.onInstanceCreated = null
-       }
-       setInstantiationMode(FF) {
-         return this.instantiationMode = FF, this
+       get materialDefines() {
+         const bb = this._mainDrawWrapperOverride ? this._mainDrawWrapperOverride.defines : this._getDrawWrapper()?.defines;
+         return "string" === typeof bb ? null : bb
+       }
+       set materialDefines(bb) {
+         (this._mainDrawWrapperOverride ?? this._getDrawWrapper(void 0, !0)).defines = bb
+       }
+       _getDrawWrapper(bb) {
+         let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         bb = bb ?? this._engine.currentRenderPassId;
+         let Qb = this._drawWrappers[bb];
+         return !Qb && Lb && (this._drawWrappers[bb] = Qb = new fb.e(this._mesh.N_().MG())), Qb
+       }
+       _removeDrawWrapper(bb) {
+         let Lb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._drawWrappers[bb]?.dispose(Lb), this._drawWrappers[bb] = void 0
+ ... (27 more added lines; see GitHub link above)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L952-L953` → after: `L2447-L2448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR2447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L2447-L2448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/330.js#L2447-L2448) · [Before (L952-L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/330.js#L952-L953)

```diff
-       setMultipleInstances(FF) {
-         return this.multipleInstances = FF, this
+       static AddToMesh(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
+         return new Ab(bb, Lb, Qb, Yb, Vb, Hb, Sb, !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7])
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L955-L956` → after: `L2450-L2453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR2450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L2450-L2453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/330.js#L2450-L2453) · [Before (L955-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/330.js#L955-L956)

```diff
-       setServiceProps(FF) {
-         return this.serviceProps = FF, this
+       constructor(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
+         let rb = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
+           fb = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8];
+         this.materialIndex = bb, this.verticesStart = Lb, this.verticesCount = Qb, this.indexStart = Yb, this.indexCount = Vb, this._mainDrawWrapperOverride = null, this._linesIndexCount = 0, this._linesIndexBuffer = null, this._lastColliderWorldVertices = null, this._lastCollide … [truncated]
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L958-L959` → after: `L2455-L2456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR2455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L2455-L2456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/330.js#L2455-L2456) · [Before (L958-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/330.js#L958-L959)

```diff
-       setInstanceCreatedCallback(FF) {
-         return this.onInstanceCreated = FF, this
+       get IsGlobal() {
+         return 0 === this.verticesStart && this.verticesCount === this._mesh.getTotalVertices() && 0 === this.indexStart && this.indexCount === this._mesh.getTotalIndices()
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L961-L1020` → after: `L2458-L2459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR2458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L2458-L2459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/330.js#L2458-L2459) · [Before (L961-L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/330.js#L961-L1020)

```diff
-     }
-     const AF = "[DEFAULT]";
-     class uF {
-       constructor(FF, cF) {
-         this.name = FF, this.container = cF, this.component = null, this.instances = new Map, this.instancesDeferred = new Map, this.instancesOptions = new Map, this.onInitCallbacks = new Map
-       }
-       get(FF) {
-         const cF = this.normalizeInstanceIdentifier(FF);
-         if (!this.instancesDeferred.has(cF)) {
-           const FF = new KF.b;
-           if (this.instancesDeferred.set(cF, FF), this.isInitialized(cF) || this.shouldAutoInitialize()) try {
-             const IF = this.getOrInitializeService({
-               instanceIdentifier: cF
-             });
-             IF && FF.resolve(IF)
-           } catch (IF) {}
- ... (44 more removed lines; see GitHub link above)
+       W9() {
+         return this.IsGlobal || this._mesh.hasThinInstances ? this._mesh.W9() : this._boundingInfo
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L1022-L1024` → after: `L2461-L2462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR2461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L2461-L2462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/330.js#L2461-L2462) · [Before (L1022-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/330.js#L1022-L1024)

```diff
-       clearInstance() {
-         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : AF;
-         this.instancesDeferred.delete(FF), this.instancesOptions.delete(FF), this.instances.delete(FF)
+       setBoundingInfo(bb) {
+         return this._boundingInfo = bb, this
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L1026-L1028` → after: `L2464-L2465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR2464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L2464-L2465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/330.js#L2464-L2465) · [Before (L1026-L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/330.js#L1026-L1028)

```diff
-       async delete() {
-         const FF = Array.from(this.instances.values());
-         await Promise.all([...FF.filter((FF => "INTERNAL" in FF)).map((FF => FF.INTERNAL.delete())), ...FF.filter((FF => "_delete" in FF)).map((FF => FF._delete()))])
+       getMesh() {
+         return this._mesh
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L1030-L1031` → after: `L2467-L2468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR2467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L2467-L2468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/330.js#L2467-L2468) · [Before (L1030-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/330.js#L1030-L1031)

```diff
-       isComponentSet() {
-         return null != this.component
+       getRenderingMesh() {
+         return this._renderingMesh
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L1033-L1035` → after: `L2470-L2471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR2470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L2470-L2471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/330.js#L2470-L2471) · [Before (L1033-L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/330.js#L1033-L1035)

```diff
-       isInitialized() {
-         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : AF;
-         return this.instances.has(FF)
+       getReplacementMesh() {
+         return this._mesh._internalAbstractMeshDataInfo._actAsRegularMesh ? this._mesh : null
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L1037-L1039` → after: `L2473-L2475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR2473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L2473-L2475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/330.js#L2473-L2475) · [Before (L1037-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/330.js#L1037-L1039)

```diff
-       getOptions() {
-         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : AF;
-         return this.instancesOptions.get(FF) || {}
+       getEffectiveMesh() {
+         const bb = this._mesh._internalAbstractMeshDataInfo._actAsRegularMesh ? this._mesh : null;
+         return bb || this._renderingMesh
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L1041-L1053` → after: `L2477-L2483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR2477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L2477-L2483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/330.js#L2477-L2483) · [Before (L1041-L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/330.js#L1041-L1053)

```diff
-       initialize() {
-         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-         const {
-           options: cF = {}
-         } = FF, IF = this.normalizeInstanceIdentifier(FF.instanceIdentifier);
-         if (this.isInitialized(IF)) throw Error(`${this.name}(${IF}) has already been initialized`);
-         if (!this.isComponentSet()) throw Error(`Component ${this.name} has not been registered yet`);
-         const KF = this.getOrInitializeService({
-           instanceIdentifier: IF,
-           options: cF
-         });
-         for (const [sF, AF] of this.instancesDeferred.entries()) {
-           IF === this.normalizeInstanceIdentifier(sF) && AF.resolve(KF)
+       OG() {
+         let bb = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+         const Lb = this._renderingMesh.getMaterialForRenderPass(this._engine.currentRenderPassId) ?? this._renderingMesh.material;
+         if (!Lb) return bb && this._mesh.N_()._hasDefaultMaterial ? this._mesh.N_().defaultMaterial : null;
+         if (this._isMultiMaterial(Lb)) {
+           const bb = Lb.getSubMaterial(this.materialIndex);
+           return this._currentMaterial !== bb && (this._currentMaterial = bb, this.resetDrawCache()), bb
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L1057-L1169` → after: `L2487-L2488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR2487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L2487-L2488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/330.js#L2487-L2488) · [Before (L1057-L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/330.js#L1057-L1169)

```diff
-       jG(FF, cF) {
-         var IF;
-         const KF = this.normalizeInstanceIdentifier(cF),
-           sF = null !== (IF = this.onInitCallbacks.get(KF)) && void 0 !== IF ? IF : new Set;
-         sF.add(FF), this.onInitCallbacks.set(KF, sF);
-         const AF = this.instances.get(KF);
-         return AF && FF(AF, KF), () => {
-           sF.delete(FF)
-         }
-       }
-       invokeOnInitCallbacks(FF, cF) {
-         const IF = this.onInitCallbacks.get(cF);
-         if (IF)
-           for (const sF of IF) try {
-             sF(FF, cF)
-           } catch (KF) {}
- ... (97 more removed lines; see GitHub link above)
+       _isMultiMaterial(bb) {
+         return void 0 !== bb.getSubMaterial
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L1171-L1176` → after: `L2490-L2554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR2490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L2490-L2554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/330.js#L2490-L2554) · [Before (L1171-L1176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/330.js#L1171-L1176)

```diff
-       set logHandler(FF) {
-         if ("function" !== typeof FF) throw new TypeError("Value assigned to `logHandler` must be a function");
-         this._logHandler = FF
-       }
-       get userLogHandler() {
-         return this._userLogHandler
+       refreshBoundingInfo() {
+         let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+         if (this._lastColliderWorldVertices = null, this.IsGlobal || !this._renderingMesh || !this._renderingMesh.geometry) return this;
+         if (bb || (bb = this._renderingMesh.getVerticesData(Vb.j.PositionKind)), !bb) return this._boundingInfo = this._mesh.W9(), this;
+         const Lb = this._renderingMesh.trb();
+         let Qb;
+         if (0 === this.indexStart && this.indexCount === Lb.length) {
+           const bb = this._renderingMesh.W9();
+           Qb = {
+             minimum: bb.minimum.clone(),
+             maximum: bb.maximum.clone()
+           }
+         } else Qb = (0, rb.c)(bb, Lb, this.indexStart, this.indexCount, this._renderingMesh.geometry.boundingBias);
+         return this._boundingInfo ? this._boundingInfo.reConstruct(Qb.minimum, Qb.maximum) : this._boundingInfo = new Sb.b(Qb.minimum, Qb.maximum), this
+       }
+       _checkCollision(bb) {
+ ... (49 more added lines; see GitHub link above)
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L1178-L1179` → after: `L2556-L2564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR2556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L2556-L2564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/330.js#L2556-L2564) · [Before (L1178-L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/330.js#L1178-L1179)

```diff
-       set userLogHandler(FF) {
-         this._userLogHandler = FF
+       _intersectLines(bb, Lb, Qb, Yb, Vb) {
+         let Sb = null;
+         for (let rb = this.indexStart; rb < this.indexStart + this.indexCount; rb += 2) {
+           const fb = Lb[Qb[rb]],
+             mb = Lb[Qb[rb + 1]],
+             Ab = bb.intersectionSegment(fb, mb, Yb);
+           if (!(Ab < 0) && ((Vb || !Sb || Ab < Sb.distance) && (Sb = new Hb.b(null, null, Ab), Sb.faceId = rb / 2, Vb))) break
+         }
+         return Sb
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L1181-L1183` → after: `L2566-L2574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR2566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L2566-L2574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/330.js#L2566-L2574) · [Before (L1181-L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/330.js#L1181-L1183)

```diff
-       debug() {
-         for (var FF = arguments.length, cF = new Array(FF), IF = 0; IF < FF; IF++) cF[IF] = arguments[IF];
-         this._userLogHandler && this._userLogHandler(this, sF.DEBUG, ...cF), this._logHandler(this, sF.DEBUG, ...cF)
+       _intersectUnIndexedLines(bb, Lb, Qb, Yb, Vb) {
+         let Sb = null;
+         for (let rb = this.verticesStart; rb < this.verticesStart + this.verticesCount; rb += 2) {
+           const Qb = Lb[rb],
+             fb = Lb[rb + 1],
+             mb = bb.intersectionSegment(Qb, fb, Yb);
+           if (!(mb < 0) && ((Vb || !Sb || mb < Sb.distance) && (Sb = new Hb.b(null, null, mb), Sb.faceId = rb / 2, Vb))) break
+         }
+         return Sb
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L1185-L1187` → after: `L2576-L2599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR2576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L2576-L2599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/330.js#L2576-L2599) · [Before (L1185-L1187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/330.js#L1185-L1187)

```diff
-       log() {
-         for (var FF = arguments.length, cF = new Array(FF), IF = 0; IF < FF; IF++) cF[IF] = arguments[IF];
-         this._userLogHandler && this._userLogHandler(this, sF.VERBOSE, ...cF), this._logHandler(this, sF.VERBOSE, ...cF)
+       _intersectTriangles(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
+         let rb = null,
+           fb = -1;
+         for (let mb = this.indexStart; mb < this.indexStart + this.indexCount - (3 - Yb); mb += Yb) {
+           fb++;
+           const Yb = Qb[mb],
+             Ab = Qb[mb + 1],
+             Fb = Qb[mb + 2];
+           if (Vb && 4294967295 === Fb) {
+             mb += 2;
+             continue
+           }
+           const wb = Lb[Yb],
+             Xb = Lb[Ab],
+             Gb = Lb[Fb];
+           if (!wb || !Xb || !Gb) continue;
+ ... (8 more added lines; see GitHub link above)
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L1189-L1191` → after: `L2601-L2614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR2601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L2601-L2614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/330.js#L2601-L2614) · [Before (L1189-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/330.js#L1189-L1191)

```diff
-       info() {
-         for (var FF = arguments.length, cF = new Array(FF), IF = 0; IF < FF; IF++) cF[IF] = arguments[IF];
-         this._userLogHandler && this._userLogHandler(this, sF.INFO, ...cF), this._logHandler(this, sF.INFO, ...cF)
+       _intersectUnIndexedTriangles(bb, Lb, Qb, Yb, Vb) {
+         let Hb = null;
+         for (let Sb = this.verticesStart; Sb < this.verticesStart + this.verticesCount; Sb += 3) {
+           const Qb = Lb[Sb],
+             rb = Lb[Sb + 1],
+             fb = Lb[Sb + 2];
+           if (Vb && !Vb(Qb, rb, fb, bb, -1, -1, -1)) continue;
+           const mb = bb.intersectsTriangle(Qb, rb, fb);
+           if (mb) {
+             if (mb.distance < 0) continue;
+             if ((Yb || !Hb || mb.distance < Hb.distance) && (Hb = mb, Hb.faceId = Sb / 3, Yb)) break
+           }
+         }
+         return Hb
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L1193-L1195` → after: `L2616-L2617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR2616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L2616-L2617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/330.js#L2616-L2617) · [Before (L1193-L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/330.js#L1193-L1195)

```diff
-       warn() {
-         for (var FF = arguments.length, cF = new Array(FF), IF = 0; IF < FF; IF++) cF[IF] = arguments[IF];
-         this._userLogHandler && this._userLogHandler(this, sF.WARN, ...cF), this._logHandler(this, sF.WARN, ...cF)
+       _rebuild() {
+         this._linesIndexBuffer && (this._linesIndexBuffer = null)
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L1197-L1199` → after: `L2619-L2626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR2619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L2619-L2626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/330.js#L2619-L2626) · [Before (L1197-L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/330.js#L1197-L1199)

```diff
-       error() {
-         for (var FF = arguments.length, cF = new Array(FF), IF = 0; IF < FF; IF++) cF[IF] = arguments[IF];
-         this._userLogHandler && this._userLogHandler(this, sF.ERROR, ...cF), this._logHandler(this, sF.ERROR, ...cF)
+       clone(bb, Lb) {
+         const Qb = new Ab(this.materialIndex, this.verticesStart, this.verticesCount, this.indexStart, this.indexCount, bb, Lb, !1);
+         if (!this.IsGlobal) {
+           const bb = this.W9();
+           if (!bb) return Qb;
+           Qb._boundingInfo = new Sb.b(bb.minimum, bb.maximum)
+         }
+         return Qb
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L1201-L1230` → after: `L2628-L2644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR2628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L2628-L2644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/330.js#L2628-L2644) · [Before (L1201-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/330.js#L1201-L1230)

```diff
-     }
- 
-     function rF(FF) {
-       KF.forEach((cF => {
-         cF.setLogLevel(FF)
-       }))
-     }
- 
-     function GF(FF, cF) {
-       for (const IF of KF) {
-         let KF = null;
-         cF && cF.level && (KF = AF[cF.level]), IF.userLogHandler = null === FF ? null : function(cF, IF) {
-           for (var AF = arguments.length, uF = new Array(AF > 2 ? AF - 2 : 0), iF = 2; iF < AF; iF++) uF[iF - 2] = arguments[iF];
-           const bF = uF.map((FF => {
-             if (null == FF) return null;
-             if ("string" === typeof FF) return FF;
- ... (14 more removed lines; see GitHub link above)
+       dispose() {
+         let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         this._linesIndexBuffer && (this._mesh.N_().MG()._releaseBuffer(this._linesIndexBuffer), this._linesIndexBuffer = null);
+         const Lb = this._mesh.bC.indexOf(this);
+         this._mesh.bC.splice(Lb, 1), this.resetDrawCache(void 0, bb)
+       }
+       getClassName() {
+         return "SubMesh"
+       }
+       static CreateFromIndices(bb, Lb, Qb, Yb, Vb) {
+         let Hb = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
+           Sb = Number.MAX_VALUE,
+           rb = -Number.MAX_VALUE;
+         const fb = (Vb || Yb).trb();
+         for (let mb = Lb; mb < Lb + Qb; mb++) {
+           const bb = fb[mb];
+ ... (1 more added lines; see GitHub link above)
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L1233` → after: `L2648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR2648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L2648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/330.js#L2648) · [Before (L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/330.js#L1233)

```diff
-     }
+     }(Yb = Ab.prototype).projectToRef ?? (Yb.projectToRef = (0, mb.e)("SubMesh", "projectToRef"))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/331.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/331.js` (32 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824)

#### 1. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L5-L18` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/331.js#L4-L6) · [Before (L5-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/331.js#L5-L18)

```diff
-   43994: (FF, cF, IF) => {
-     IF.r(cF), IF.d(cF, {
-       getAnalytics: () => jc,
-       getGoogleAnalyticsClientId: () => gc,
-       initializeAnalytics: () => Nc,
-       isSupported: () => wc,
-       logEvent: () => II,
-       setAnalyticsCollectionEnabled: () => FI,
-       setConsent: () => KI,
-       setCurrentScreen: () => Ec,
-       setDefaultEventParameters: () => cI,
-       setUserId: () => Wc,
-       setUserProperties: () => vc,
-       settings: () => nc
+   57216: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => Yb
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L20-L35` → after: `L8-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L8-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/331.js#L8-L26) · [Before (L20-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/331.js#L20-L35)

```diff
-     var KF = IF(43965),
-       sF = IF(43985),
-       AF = IF(43977),
-       uF = IF(43971);
-     let iF, bF;
-     const oF = new WeakMap,
-       rF = new WeakMap,
-       GF = new WeakMap,
-       kF = new WeakMap,
-       QF = new WeakMap;
-     let YF = {
-       get(FF, cF, IF) {
-         if (FF instanceof IDBTransaction) {
-           if ("done" === cF) return rF.get(FF);
-           if ("objectStoreNames" === cF) return FF.objectStoreNames || GF.get(FF);
-           if ("store" === cF) return IF.objectStoreNames[1] ? void 0 : IF.objectStore(IF.objectStoreNames[0])
+     class Yb {}
+     Yb.AUTOSAMPLERSUFFIX = "Sampler", Yb.DISABLEUA = "#define DISABLE_UNIFORMITY_ANALYSIS", Yb.ALPHA_DISABLE = 0, Yb.ALPHA_ADD = 1, Yb.ALPHA_COMBINE = 2, Yb.ALPHA_SUBTRACT = 3, Yb.ALPHA_MULTIPLY = 4, Yb.ALPHA_MAXIMIZED = 5, Yb.ALPHA_ONEONE = 6, Yb.ALPHA_PREMULTIPLIED = 7, Yb.ALPH … [truncated]
+   },
+   57200: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => fb
+     });
+     var Yb = Qb(44185),
+       Vb = Qb(44189),
+       Hb = Qb(40628),
+       Sb = Qb(44450),
+       rb = Qb(44421);
+     let fb = (() => {
+       var bb;
+       let Lb, Qb, fb, mb, Ab = Sb.e,
+         Fb = [];
+ ... (3 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L37-L53` → after: `L28-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L28-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/331.js#L28-L185) · [Before (L37-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/331.js#L37-L53)

```diff
-         return JF(FF[cF])
-       },
-       set: (FF, cF, IF) => (FF[cF] = IF, !0),
-       has: (FF, cF) => FF instanceof IDBTransaction && ("done" === cF || "store" === cF) || cF in FF
-     };
- 
-     function zF(FF) {
-       return FF !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (bF || (bF = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(FF) ? function() {
-         for (var cF = arguments.length, IF = new Array(cF), KF = 0; KF < cF; KF++) IF[KF] = arguments[KF];
-         return FF.apply(SF(this), IF), JF(oF.get(this))
-       } : function() {
-         for (var cF = arguments.length, IF = new Array(cF), KF = 0; KF < cF; KF++) IF[KF] = arguments[KF];
-         return JF(FF.apply(SF(this), IF))
-       } : function(cF) {
-         for (var IF = arguments.length, KF = new Array(IF > 1 ? IF - 1 : 0), sF = 1; sF < IF; sF++) KF[sF - 1] = arguments[sF];
-         const AF = FF.call(SF(this), cF, ...KF);
- ... (1 more removed lines; see GitHub link above)
+         _setPosition(bb) {
+           this._position = bb
+         }
+         get position() {
+           return this._position
+         }
+         set position(bb) {
+           this._setPosition(bb)
+         }
+         _setDirection(bb) {
+           this._direction = bb
+         }
+         get direction() {
+           return this._direction
+         }
+         set direction(bb) {
+ ... (142 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L55-L213` → after: `L187-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L187-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/331.js#L187-L188) · [Before (L55-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/331.js#L55-L213)

```diff
-     }
- 
-     function BF(FF) {
-       return "function" === typeof FF ? zF(FF) : (FF instanceof IDBTransaction && function(FF) {
-         if (rF.has(FF)) return;
-         const cF = new Promise(((cF, IF) => {
-           const KF = () => {
-               FF.removeEventListener("complete", sF), FF.removeEventListener("error", AF), FF.removeEventListener("abort", AF)
-             },
-             sF = () => {
-               cF(), KF()
-             },
-             AF = () => {
-               IF(FF.error || new DOMException("AbortError", "AbortError")), KF()
-             };
-           FF.addEventListener("complete", sF), FF.addEventListener("error", AF), FF.addEventListener("abort", AF)
- ... (143 more removed lines; see GitHub link above)
+       update(bb) {
+         this.updateMipLevel(bb, 0)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L215-L385` → after: `L190-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L190-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/331.js#L190-L191) · [Before (L215-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/331.js#L215-L385)

```diff
-     }
- 
-     function hF(FF) {
-       return `${FF.appName}!${FF.appId}`
-     }
-     const mF = new Map;
- 
-     function nF(FF, cF) {
-       const IF = hF(FF);
-       ZF(IF, cF),
-         function(FF, cF) {
-           const IF = NF();
-           IF && IF.postMessage({
-             key: FF,
-             fid: cF
-           });
- ... (155 more removed lines; see GitHub link above)
+       updateMipLevel(bb, Lb) {
+         this._getEngine().updateRawTexture(this._texture, bb, this._texture.format, this._texture.invertY, null, this._texture.type, this._texture._useSRGBBuffer, Lb), this._waitingForData = !1
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L387-L396` → after: `L193-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L193-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/331.js#L193-L196) · [Before (L387-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/331.js#L387-L396)

```diff
-     }
-     async function Kc(FF) {
-       let cF = await sc(FF.appConfig);
-       for (; 1 === cF.registrationStatus;) await HF(100), cF = await sc(FF.appConfig);
-       if (0 === cF.registrationStatus) {
-         const {
-           installationEntry: cF,
-           registrationPromise: IF
-         } = await Ic(FF);
-         return IF || cF
+       clone() {
+         if (!this._texture) return super.clone();
+         const bb = new Vb(null, this.getSize().width, this.getSize().height, this.format, this.N_(), this._texture.generateMipMaps, this._invertY, this.samplingMode, this._texture.type, this._texture._creationFlags, this._useSRGBBuffer);
+         return bb._texture = this._texture, this._texture.incrementReferences(), bb
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L398-L432` → after: `L198-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L198-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/331.js#L198-L199) · [Before (L398-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/331.js#L398-L432)

```diff
-       return cF
-     }
- 
-     function sc(FF) {
-       return cc(FF, (FF => {
-         if (!FF) throw aF.create("installation-not-found");
-         return Ac(FF)
-       }))
-     }
- 
-     function Ac(FF) {
-       return 1 === (cF = FF).registrationStatus && cF.registrationTime + eF < Date.now() ? {
-         fid: FF.fid,
-         registrationStatus: 0
-       } : FF;
-       var cF
- ... (19 more removed lines; see GitHub link above)
+       isReady() {
+         return super.isReady() && !this._waitingForData
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L434-L447` → after: `L201-L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L201-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/331.js#L201-L202) · [Before (L434-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/331.js#L434-L447)

```diff
-       const iF = {
-           installation: {
-             sdkVersion: DF,
-             appId: IF.appId
-           }
-         },
-         bF = {
-           method: "POST",
-           headers: AF,
-           body: JSON.stringify(iF)
-         },
-         oF = await lF((() => fetch(sF, bF)));
-       if (oF.ok) {
-         return TF(await oF.json())
+       static CreateLuminanceTexture(bb, Lb, Qb, Yb) {
+         return new Vb(bb, Lb, Qb, 1, Yb, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L449-L599` → after: `L204-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L204-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/331.js#L204-L205) · [Before (L449-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/331.js#L449-L599)

```diff
-       throw await dF("Generate Auth Token", oF)
-     }
-     async function ic(FF) {
-       let cF, IF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-       const KF = await cc(FF.appConfig, (KF => {
-         if (!oc(KF)) throw aF.create("not-registered");
-         const sF = KF.authToken;
-         if (!IF && function(FF) {
-             return 2 === FF.requestStatus && ! function(FF) {
-               const cF = Date.now();
-               return cF < FF.creationTime || FF.creationTime + FF.expiresIn < cF + CF
-             }(FF)
-           }(sF)) return KF;
-         if (1 === sF.requestStatus) return cF = async function(FF, cF) {
-           let IF = await bc(FF.appConfig);
-           for (; 1 === IF.authToken.requestStatus;) await HF(100), IF = await bc(FF.appConfig);
- ... (135 more removed lines; see GitHub link above)
+       static CreateLuminanceAlphaTexture(bb, Lb, Qb, Yb) {
+         return new Vb(bb, Lb, Qb, 2, Yb, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L601-L675` → after: `L207-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L207-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/331.js#L207-L208) · [Before (L601-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/331.js#L601-L675)

```diff
-       return FF
-     }
- 
-     function Rc(FF) {
-       return Promise.all(FF.map((FF => FF.catch((FF => FF)))))
-     }
- 
-     function pc(FF, cF) {
-       const IF = function(FF, cF) {
-           let IF;
-           return window.trustedTypes && (IF = window.trustedTypes.createPolicy(FF, cF)), IF
-         }("firebase-js-sdk-policy", {
-           createScriptURL: tc
-         }),
-         KF = document.createElement("script"),
-         sF = `${Bc}?l=${FF}&id=${cF}`;
- ... (59 more removed lines; see GitHub link above)
+       static CreateAlphaTexture(bb, Lb, Qb, Yb) {
+         return new Vb(bb, Lb, Qb, 0, Yb, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L677-L682` → after: `L210-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L210-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/331.js#L210-L211) · [Before (L677-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/331.js#L677-L682)

```diff
-     }
-     const Mc = new class {
-       constructor() {
-         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
-           cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
-         this.throttleMetadata = FF, this.intervalMillis = cF
+       static CreateRGBTexture(bb, Lb, Qb, Yb) {
+         return new Vb(bb, Lb, Qb, 4, Yb, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arg … [truncated]
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L684-L685` → after: `L213-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L213-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/331.js#L213-L214) · [Before (L684-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/331.js#L684-L685)

```diff
-       getThrottleMetadata(FF) {
-         return this.throttleMetadata[FF]
+       static CreateRGBATexture(bb, Lb, Qb, Yb) {
+         return new Vb(bb, Lb, Qb, 5, Yb, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arg … [truncated]
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L687-L688` → after: `L216-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L216-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/331.js#L216-L217) · [Before (L687-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/331.js#L687-L688)

```diff
-       setThrottleMetadata(FF, cF) {
-         this.throttleMetadata[FF] = cF
+       static CreateRGBAStorageTexture(bb, Lb, Qb, Yb) {
+         return new Vb(bb, Lb, Qb, 5, Yb, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arg … [truncated]
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L690-L691` → after: `L219-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L219-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/331.js#L219-L223) · [Before (L690-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/331.js#L690-L691)

```diff
-       deleteThrottleMetadata(FF) {
-         delete this.throttleMetadata[FF]
+       static CreateRTexture(bb, Lb, Qb, Hb) {
+         let Sb = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
+           rb = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+           fb = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : Yb.f.TRILINEAR_SAMPLINGMODE;
+         return new Vb(bb, Lb, Qb, 6, Hb, Sb, rb, fb, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 1)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L693-L715` → after: `L225-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L225-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/331.js#L225-L229) · [Before (L693-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/331.js#L693-L715)

```diff
-     };
- 
-     function ec(FF) {
-       return new Headers({
-         Accept: "application/json",
-         "x-goog-api-key": FF
-       })
-     }
-     async function Dc(FF) {
-       let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Mc,
-         IF = arguments.length > 2 ? arguments[2] : void 0;
-       const {
-         appId: KF,
-         apiKey: sF,
-         measurementId: AF
-       } = FF.options;
- ... (7 more removed lines; see GitHub link above)
+       static CreateRStorageTexture(bb, Lb, Qb, Hb) {
+         let Sb = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
+           rb = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+           fb = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : Yb.f.TRILINEAR_SAMPLINGMODE;
+         return new Vb(bb, Lb, Qb, 6, Hb, Sb, rb, fb, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 1, 1)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L730-L758` → after: `L232-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L232-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/331.js#L232-L261) · [Before (L730-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/331.js#L730-L758)

```diff
-     async function Lc(FF, cF, IF) {
-       let {
-         throttleEndTimeMillis: KF,
-         backoffCount: sF
-       } = cF, uF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Mc;
-       var iF;
-       const {
-         appId: bF,
-         measurementId: oF
-       } = FF;
-       try {
-         await
-         function(FF, cF) {
-           return new Promise(((IF, KF) => {
-             const sF = Math.max(cF - Date.now(), 0),
-               AF = setTimeout(IF, sF);
- ... (13 more removed lines; see GitHub link above)
+   },
+   57256: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => Yb.d
+     });
+     var Yb = Qb(44630);
+     (0, Yb.h)()
+   },
+   57208: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => Yb.d
+     });
+     var Yb = Qb(44655);
+     (0, Yb.e)()
+   },
+   44655: (bb, Lb, Qb) => {
+ ... (14 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L760-L793` → after: `L263-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L263-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/331.js#L263-L280) · [Before (L760-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/331.js#L760-L793)

```diff
-       try {
-         const cF = await async function(FF) {
-           var cF;
-           const {
-             appId: IF,
-             apiKey: KF
-           } = FF, sF = {
-             method: "GET",
-             headers: ec(KF)
-           }, AF = "https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig".replace("{app-id}", IF), uF = await fetch(AF, sF);
-           if (200 !== uF.status && 304 !== uF.status) {
-             let FF = "";
-             try {
-               const IF = await uF.json();
-               (null === (cF = IF.error) || void 0 === cF ? void 0 : cF.message) && (FF = IF.error.message)
-             } catch (iF) {}
- ... (18 more removed lines; see GitHub link above)
+       constructor(bb) {
+         let Lb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
+           Yb = arguments.length > 5 ? arguments[5] : void 0,
+           Vb = arguments.length > 6 ? arguments[6] : void 0,
+           rb = arguments.length > 7 ? arguments[7] : void 0;
+         super(bb, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, Lb, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = Yb, this.useVertexAlpha = Vb, this.color = new  … [truncated]
+         const fb = {
+           attributes: [Sb.j.PositionKind],
+           uniforms: ["world", "viewProjection"],
+           needAlphaBlending: !0,
+           defines: [],
+           useClipPlane: null,
+           shaderLanguage: 0
+         };
+         if (this.useVertexAlpha ? fb.defines.push("#define VERTEXALPHA") : fb.needAlphaBlending = !1, this.useVertexColor ? (fb.defines.push("#define VERTEXCOLOR"), fb.attributes.push(Sb.j.ColorKind)) : (fb.uniforms.push("color"), this._color4 = new Hb.e), rb) this.material = rb;
+         else {
+ ... (2 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L795` → after: `L282-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L282-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/331.js#L282-L283) · [Before (L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/331.js#L795)

```diff
-           throw rF
+           const bb = new Ab.n("colorShader", this.N_(), "color", fb, !1);
+           bb.doNotSerialize = !0, this._ownsMaterial = !0, this._setInternalMaterial(bb)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L804-L807` → after: `L286-L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L286-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/331.js#L286-L287) · [Before (L804-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/331.js#L804-L807)

```diff
-     }
-     class Cc {
-       constructor() {
-         this.listeners = []
+       getClassName() {
+         return "LinesMesh"
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L809-L810` → after: `L289-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L289-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/331.js#L289-L290) · [Before (L809-L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/331.js#L809-L810)

```diff
-       addEventListener(FF) {
-         this.listeners.push(FF)
+       get material() {
+         return this._internalAbstractMeshDataInfo._material
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L812-L813` → after: `L292-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L292-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/331.js#L292-L296) · [Before (L812-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/331.js#L812-L813)

```diff
-       abort() {
-         this.listeners.forEach((FF => FF()))
+       set material(bb) {
+         const Lb = this.material;
+         if (Lb === bb) return;
+         const Qb = Lb && this._ownsMaterial;
+         this._ownsMaterial = !1, this._setInternalMaterial(bb), Qb && Lb?.dispose()
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L815-L855` → after: `L298-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L298-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/331.js#L298-L299) · [Before (L815-L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/331.js#L815-L855)

```diff
-     }
-     let xc, ac;
- 
-     function qc(FF) {
-       ac = FF
-     }
- 
-     function Pc(FF) {
-       xc = FF
-     }
-     async function Tc(FF, cF, IF, KF, sF, uF, iF) {
-       var bF;
-       const oF = Dc(FF);
-       oF.then((cF => {
-         IF[cF.measurementId] = cF.appId, FF.options.measurementId && cF.measurementId !== FF.options.measurementId && Jc.warn(`The measurement ID in the local Firebase config (${FF.options.measurementId}) does not match the measurement ID fetched from the server (${cF.measurement … [truncated]
-       })).catch((FF => Jc.error(FF))), cF.push(oF);
- ... (25 more removed lines; see GitHub link above)
+       _setInternalMaterial(bb) {
+         this._setMaterial(bb), this.material && (this.material.fillMode = mb.c.LineListDrawMode, this.material.disableLighting = !0)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L857-L858` → after: `L301-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L301-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/331.js#L301-L302) · [Before (L857-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/331.js#L857-L858)

```diff
-       _delete() {
-         return delete Xc[this.app.options.appId], Promise.resolve()
+       get checkCollisions() {
+         return !1
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L860-L881` → after: `L304-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L304-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/331.js#L304-L314) · [Before (L860-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/331.js#L860-L881)

```diff
-     }
-     let Xc = {},
-       yc = [];
-     const lc = {};
-     let Hc, Oc, Uc = "dataLayer",
-       hc = "gtag",
-       mc = !1;
- 
-     function nc(FF) {
-       if (mc) throw Vc.create("already-initialized");
-       FF.dataLayerName && (Uc = FF.dataLayerName), FF.gtagName && (hc = FF.gtagName)
-     }
- 
-     function Zc(FF, cF, IF) {
-       ! function() {
-         const FF = [];
- ... (6 more removed lines; see GitHub link above)
+       set checkCollisions(bb) {}
+       _bind(bb, Lb) {
+         if (!this._geometry) return this;
+         const Qb = this.isUnIndexed ? null : this._geometry.getIndexBuffer();
+         if (!this._userInstancedBuffersStorage || this.hasThinInstances ? this._geometry._bind(Lb, Qb) : this._geometry._bind(Lb, Qb, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects), !this.useVertexColor && this._isShaderMate … [truncated]
+           const {
+             r: bb,
+             g: Lb,
+             b: Qb
+           } = this.color;
+           this._color4.set(bb, Lb, Qb, this.alpha), this.material.setColor4("color", this._color4)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L883-L888` → after: `L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/331.js#L316) · [Before (L883-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/331.js#L883-L888)

```diff
-       }();
-       const KF = FF.options.appId;
-       if (!KF) throw Vc.create("no-app-id");
-       if (!FF.options.apiKey) {
-         if (!FF.options.measurementId) throw Vc.create("no-api-key");
-         Jc.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${FF.options.measurementId} provided in the "measurementId" field in the local Firebase config.`)
+         return this
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L890-L911` → after: `L318-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L318-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/331.js#L318-L321) · [Before (L890-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/331.js#L890-L911)

```diff
-       if (null != Xc[KF]) throw Vc.create("already-exists", {
-         id: KF
-       });
-       if (!mc) {
-         ! function(FF) {
-           let cF = [];
-           Array.isArray(window[FF]) ? cF = window[FF] : window[FF] = cF
-         }(Uc);
-         const {
-           wrappedGtag: FF,
-           gtagCore: cF
-         } = function(FF, cF, IF, KF, sF) {
-           let AF = function() {
-             for (var FF = arguments.length, cF = new Array(FF), IF = 0; IF < FF; IF++) cF[IF] = arguments[IF];
-             window[KF].push(arguments)
-           };
- ... (6 more removed lines; see GitHub link above)
+       _draw(bb, Lb, Qb) {
+         if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
+         const Yb = this.N_().MG();
+         return this._unIndexed ? Yb.drawArraysType(mb.c.LineListDrawMode, bb.verticesStart, bb.verticesCount, Qb) : Yb.drawElementsType(mb.c.LineListDrawMode, bb.indexStart, bb.indexCount, Qb), this
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L913-L930` → after: `L323-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L323-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/331.js#L323-L325) · [Before (L913-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/331.js#L913-L930)

```diff
-       Xc[KF] = Tc(FF, yc, lc, cF, Hc, Uc, IF);
-       return new dc(FF)
-     }
- 
-     function jc() {
-       let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, KF.I)();
-       FF = (0, AF.O)(FF);
-       const cF = (0, KF.u)(FF, zc);
-       return cF.isInitialized() ? cF.getImmediate() : Nc(FF)
-     }
- 
-     function Nc(FF) {
-       let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const IF = (0, KF.u)(FF, zc);
-       if (IF.isInitialized()) {
-         const FF = IF.getImmediate();
- ... (2 more removed lines; see GitHub link above)
+       dispose(bb) {
+         let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         (arguments.length > 2 ? arguments[2] : void 0) || (this._ownsMaterial || Lb) && this.material?.dispose(!1, !1, !0), super.dispose(bb)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L932-L943` → after: `L327-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L327-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/331.js#L327-L334) · [Before (L932-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/331.js#L932-L943)

```diff
-       return IF.initialize({
-         options: cF
-       })
-     }
-     async function wc() {
-       if ((0, AF.T)()) return !1;
-       if (!(0, AF.j)()) return !1;
-       if (!(0, AF.Z)()) return !1;
-       try {
-         return await (0, AF.ib)()
-       } catch (FF) {
-         return !1
+       clone(bb) {
+         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           Qb = arguments.length > 2 ? arguments[2] : void 0;
+         if (Lb && void 0 === Lb._addToSceneRootNodes) {
+           const Qb = Lb;
+           return Qb.source = this, new wb(bb, this.N_(), Qb.parent, Qb.source, Qb.doNotCloneChildren)
+         }
+         return new wb(bb, this.N_(), Lb, this, Qb)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L945-L986` → after: `L336-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L336-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/331.js#L336-L340) · [Before (L945-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/331.js#L945-L986)

```diff
-     }
- 
-     function Ec(FF, cF, IF) {
-       FF = (0, AF.O)(FF), async function(FF, cF, IF, KF) {
-         if (KF && KF.global) return FF("set", {
-           screen_name: IF
-         }), Promise.resolve();
-         FF("config", await cF, {
-           update: !0,
-           screen_name: IF
-         })
-       }(Oc, Xc[FF.app.options.appId], cF, IF).catch((FF => Jc.error(FF)))
-     }
-     async function gc(FF) {
-       return FF = (0, AF.O)(FF), async function(FF, cF) {
-         const IF = await cF;
- ... (26 more removed lines; see GitHub link above)
+       createInstance(bb) {
+         const Lb = new Xb(bb, this);
+         if (this.o9) {
+           Lb.o9 = {};
+           for (const bb in this.o9) Lb.o9[bb] = this.o9[bb]
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L988-L1003` → after: `L342-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L342-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/331.js#L342-L350) · [Before (L988-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/331.js#L988-L1003)

```diff
-         FF("config", await cF, {
-           update: !0,
-           user_properties: IF
-         })
-       }(Oc, Xc[FF.app.options.appId], cF, IF).catch((FF => Jc.error(FF)))
-     }
- 
-     function FI(FF, cF) {
-       FF = (0, AF.O)(FF), async function(FF, cF) {
-         const IF = await FF;
-         window[`ga-disable-${IF}`] = !cF
-       }(Xc[FF.app.options.appId], cF).catch((FF => Jc.error(FF)))
-     }
- 
-     function cI(FF) {
-       Oc ? Oc("set", FF) : Pc(FF)
+         return Lb
+       }
+       serialize(bb) {
+         super.serialize(bb), bb.color = this.color.hrb(), bb.alpha = this.alpha
+       }
+       static Parse(bb, Lb) {
+         const Qb = new wb(bb.name, Lb);
+         return Qb.color = Hb.c.FromArray(bb.color), Qb.alpha = bb.alpha, Qb
+       }
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L1005-L1015` → after: `L352-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L352-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/331.js#L352-L359) · [Before (L1005-L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/331.js#L1005-L1015)

```diff
- 
-     function II(FF, cF, IF, KF) {
-       FF = (0, AF.O)(FF), async function(FF, cF, IF, KF, sF) {
-         if (sF && sF.global) FF("event", IF, KF);
-         else {
-           const sF = await cF;
-           FF("event", IF, Object.assign(Object.assign({}, KF), {
-             send_to: sF
-           }))
-         }
-       }(Oc, Xc[FF.app.options.appId], cF, IF, KF).catch((FF => Jc.error(FF)))
+     wb.ForceGLSL = !1;
+     class Xb extends fb.e {
+       constructor(bb, Lb) {
+         super(bb, Lb), this.intersectionThreshold = Lb.intersectionThreshold
+       }
+       getClassName() {
+         return "InstancedLinesMesh"
+       }
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L1018-L1039` → after: `L363-L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L363-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/331.js#L363-L365) · [Before (L1018-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/331.js#L1018-L1039)

```diff
-     function KI(FF) {
-       Oc ? Oc("consent", "update", FF) : qc(FF)
-     }
-     const sI = "@firebase/analytics",
-       AI = "0.10.0";
-     (0, KF.y)(new uF.f(zc, ((FF, cF) => {
-       let {
-         options: IF
-       } = cF;
-       return Zc(FF.getProvider("app").getImmediate(), FF.getProvider("installations-internal").getImmediate(), IF)
-     }), "PUBLIC")), (0, KF.y)(new uF.f("analytics-internal", (function(FF) {
-       try {
-         const cF = FF.getProvider(zc).getImmediate();
-         return {
-           logEvent: (FF, IF, KF) => II(cF, FF, IF, KF)
-         }
- ... (6 more removed lines; see GitHub link above)
+     function Tb() {
+       Gb || (Gb = !0, rb.b._LinesMeshParser = (bb, Lb) => wb.Parse(bb, Lb))
+     }(Yb = wb.prototype).enableEdgesRendering ?? (Yb.enableEdgesRendering = (0, Fb.e)("LinesMesh", "enableEdgesRendering")), (Vb = Xb.prototype).enableEdgesRendering ?? (Vb.enableEdgesRendering = (0, Fb.e)("InstancedLinesMesh", "enableEdgesRendering"))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/332.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/332.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782)

#### 1. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L5-L3926` → after: `L4-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L4-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/332.js#L4-L239) · [Before (L5-L3926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/332.js#L5-L3926)

```diff
-     43997: (FF, cF, IF) => {
-         IF.r(cF), IF.d(cF, {
-           ActionCodeOperation: () => kF,
-           ActionCodeURL: () => gc,
-           AuthCredential: () => lc,
-           AuthErrorCodes: () => JF,
-           EmailAuthCredential: () => Zc,
-           EmailAuthProvider: () => vc,
-           FacebookAuthProvider: () => KI,
-           FactorId: () => bF,
-           GithubAuthProvider: () => AI,
-           GoogleAuthProvider: () => sI,
-           OAuthCredential: () => Nc,
-           OAuthProvider: () => II,
-           OperationType: () => GF,
-           PhoneAuthCredential: () => Ec,
- ... (3906 more removed lines; see GitHub link above)
+   44663: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => zb,
+       f: () => sb,
+       h: () => lb,
+       j: () => Nb,
+       k: () => ab,
+       n: () => ib
+     });
+     var Yb = Qb(44202),
+       Vb = Qb(44283),
+       Hb = Qb(40628),
+       Sb = Qb(44337),
+       rb = Qb(44671),
+       fb = Qb(44547),
+       mb = Qb(44234),
+ ... (220 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L3928-L3952` → after: `L241-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L241-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/332.js#L241-L354) · [Before (L3928-L3952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/332.js#L3928-L3952)

```diff
-           Us = new Map([
-             ["identitytoolkit.googleapis.com", "p"],
-             ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
-             ["test-identitytoolkit.sandbox.googleapis.com", "t"]
-           ]);
- 
-         function hs(FF) {
-           const cF = FF.config;
-           eF(cF.authDomain, FF, "auth-domain-config-required");
-           const IF = cF.emulator ? PF(cF, "emulator/auth/iframe") : `https://${FF.config.authDomain}/__/auth/iframe`,
-             AF = {
-               apiKey: cF.apiKey,
-               appName: FF.name,
-               v: sF.f
-             },
-             uF = Us.get(FF.config.apiHost);
- ... (9 more removed lines; see GitHub link above)
+           shaderLanguage: this._options.shaderLanguage,
+           extraInitializationsAsync: this._options.extraInitializationsAsync
+         }, rb), Yb ? Qb.setEffect(eb, Jb, this._materialContext) : zb && zb.setEffect(eb, Jb), this._onEffectCreatedObservable && (kb.effect = eb, kb.subMesh = Qb ?? bb?.bC[0] ?? null, this._onEffectCreatedObservable.notifyObservers(kb))), zb._wasPreviouslyUsingInstances = !!Lb,  … [truncated]
+       }
+       bindOnlyWorldMatrix(bb, Lb) {
+         const Qb = Lb ?? this.getEffect();
+         if (!Qb) return;
+         const Yb = this._options.uniforms; - 1 !== Yb.indexOf("world") && Qb.setMatrix("world", bb);
+         const Vb = this.N_(); - 1 !== Yb.indexOf("worldView") && (bb.multiplyToRef(Vb.getViewMatrix(), this._cachedWorldViewMatrix), Qb.setMatrix("worldView", this._cachedWorldViewMatrix)), -1 !== Yb.indexOf("worldViewProjection") && (bb.multiplyToRef(Vb.getTransformMatrix(), thi … [truncated]
+       }
+       bindForSubMesh(bb, Lb, Qb) {
+         this.bind(bb, Lb, Qb._drawWrapperOverride?.effect, Qb)
+       }
+       bind(bb, Lb, Qb, Yb) {
+         const Vb = Yb && this._storeEffectOnSubMeshes,
+           Hb = Qb ?? (Vb ? Yb.effect : this.getEffect());
+ ... (98 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L3954-L4026` → after: `L356-L573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L356-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/332.js#L356-L573) · [Before (L3954-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/332.js#L3954-L4026)

```diff
-         class ns {
-           constructor(FF) {
-             this.window = FF, this.associatedEvent = null
-           }
-           close() {
-             if (this.window) try {
-               this.window.close()
-             } catch (FF) {}
-           }
-         }
- 
-         function Zs(FF, cF, IF) {
-           let sF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 500,
-             AF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 600;
-           const uF = Math.max((window.screen.availHeight - AF) / 2, 0).toString(),
-             iF = Math.max((window.screen.availWidth - sF) / 2, 0).toString();
- ... (57 more removed lines; see GitHub link above)
+         const Qb = Object.keys(this._options);
+         for (const Yb of Qb) {
+           const bb = this._options[Yb];
+           Array.isArray(bb) && (this._options[Yb] = bb.slice(0))
+         }
+         this.stencil.copyTo(Lb.stencil);
+         for (const Yb in this._textures) Lb.setTexture(Yb, this._textures[Yb]);
+         for (const Yb in this._internalTextures) Lb.setInternalTexture(Yb, this._internalTextures[Yb]);
+         for (const Yb in this._textureArrays) Lb.setTextureArray(Yb, this._textureArrays[Yb]);
+         for (const Yb in this._externalTextures) Lb.setExternalTexture(Yb, this._externalTextures[Yb]);
+         for (const Yb in this._ints) Lb.setInt(Yb, this._ints[Yb]);
+         for (const Yb in this._uints) Lb.setUInt(Yb, this._uints[Yb]);
+         for (const Yb in this._floats) Lb.setFloat(Yb, this._floats[Yb]);
+         for (const Yb in this._floatsArrays) Lb.setFloats(Yb, this._floatsArrays[Yb]);
+         for (const Yb in this._colors3) Lb.setColor3(Yb, this._colors3[Yb]);
+         for (const Yb in this._colors3Arrays) Lb._colors3Arrays[Yb] = this._colors3Arrays[Yb];
+ ... (202 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/333.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/333.js` (87 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L4-L143` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/333.js#L4-L6) · [Before (L4-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/333.js#L4-L143)

```diff
-   44027: (FF, cF, IF) => {
-     IF.d(cF, {
-       $: () => QF,
-       $b: () => FI,
-       $c: () => eF,
-       $e: () => HI,
-       Ad: () => PF,
-       Ae: () => JI,
-       Af: () => AK,
-       Bc: () => oF,
-       Bd: () => XF,
-       Bf: () => FK,
-       C: () => Uc,
-       Cb: () => HF,
-       Cd: () => dF,
-       Ce: () => RI,
- ... (124 more removed lines; see GitHub link above)
+   44685: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       default: () => BQ
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L145-L800` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/333.js#L8-L12) · [Before (L145-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/333.js#L145-L800)

```diff
-     const KF = -2147483648,
-       sF = 12,
-       AF = 12,
-       uF = 4095,
-       iF = {
-         Lifeform: 1,
-         Throwable: 2,
-         Mesh: 3,
-         Audio: 4,
-         Item: 5
-       },
-       bF = {
-         Alive: 1,
-         Crouching: 2,
-         OnGround: 4,
-         InFluid: 8,
- ... (640 more removed lines; see GitHub link above)
+     var Yb = Qb(73),
+       Vb = Qb(1385),
+       Hb = Qb.n(Vb);
+     const Sb = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
+       rb = 3e3;
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L802-L856` → after: `L14-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L14-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/333.js#L14-L23) · [Before (L802-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/333.js#L802-L856)

```diff
-     function bI(FF, cF, IF, KF, sF) {
-       var AF, uF, iF, bF, oF, rF, GF, kF, QF, YF, zF, BF, JF, SF, VF, tF, RF, pF, fF, MF, eF, DF, LF, CF, xF;
-       switch (FF) {
-         case 32:
-           return 4 === KF && (null === (AF = sF.tickEnd) || void 0 === AF || AF.call(sF, Jc.mG(cF, IF)), !0);
-         case 33:
-           return 12 === KF && (null === (uF = sF.entitySpawned) || void 0 === uF || uF.call(sF, Sc.serverId(cF, IF), Sc.index(cF, IF), Sc.kind(cF, IF)), !0);
-         case 34:
-           return 12 === KF && (null === (iF = sF.entityDespawned) || void 0 === iF || iF.call(sF, Sc.serverId(cF, IF), Sc.index(cF, IF), Sc.kind(cF, IF)), !0);
-         case 39:
-           return !(KF < 20) && (null === (bF = sF.changeBlockFail) || void 0 === bF || bF.call(sF, Vc.pos(cF, IF, 0), Vc.pos(cF, IF, 1), Vc.pos(cF, IF, 2), Vc.actual(cF, IF), Vc.dataLen(cF, IF), IF + 20, KF - 20), !0);
-         case 46:
-           return 0 === KF && (null === (oF = sF.changeBlockFailEnd) || void 0 === oF || oF.call(sF), !0);
-         case 48:
-           return 20 === KF && (null === (rF = sF.inventoryEvent) || void 0 === rF || rF.call(sF, tc.what(cF, IF), tc.value(cF, IF), tc.pos(cF, IF, 0), tc.pos(cF, IF, 1), tc.pos(cF, IF, 2), tc.block(cF, IF)), !0);
-         case 49:
- ... (39 more removed lines; see GitHub link above)
+     function fb(bb) {
+       return bb.down && bb.inPlay && !bb.bound
+     }
+ 
+     function mb(bb, Lb) {
+       let Qb = 0,
+         Yb = bb.length;
+       for (; Qb < Yb;) {
+         const Vb = Qb + Yb >> 1;
+         bb[Vb].atMs <= Lb ? Qb = Vb + 1 : Yb = Vb
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L916` → after: `L29-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L29-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/333.js#L29-L33) · [Before (L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/333.js#L916)

```diff
-       return rI.buffer !== FF.buffer && (rI = new Uint8Array(FF.buffer)), rI
+       let {
+         code: Lb,
+         unbound: Qb
+       } = bb;
+       return `${Lb}:${Qb}`
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L919-L922` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/333.js#L36-L37) · [Before (L919-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/333.js#L919-L922)

```diff
-     function kI(FF, cF, IF) {
-       const KF = FF.TG(66, cF, 4);
-       if (KF < 0) return !1;
-       return FF.view.setUint8(KF + 0, IF), !0
+     function Fb(bb, Lb) {
+       return Lb[1] - bb[1] || (bb[0] < Lb[0] ? -1 : 1)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L925-L928` → after: `L74-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L74-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/333.js#L74-L79) · [Before (L925-L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/333.js#L925-L928)

```diff
-     function QI(FF, cF, IF) {
-       const KF = FF.TG(67, cF, 4);
-       if (KF < 0) return !1;
-       return FF.view.setUint32(KF + 0, IF, !0), !0
+     function Xb(bb) {
+       var Lb;
+       const Qb = wb[bb];
+       if (void 0 !== Qb) return Qb;
+       const Yb = null !== (Lb = /^(?:Key|Digit)(.)$/.exec(bb)) && void 0 !== Lb ? Lb : /^Numpad(.+)$/.exec(bb);
+       return null !== Yb ? bb.startsWith("Numpad") ? `Num ${Yb[1]}` : Yb[1] : bb
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L931-L934` → after: `L86-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L86-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/333.js#L86-L91) · [Before (L931-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/333.js#L931-L934)

```diff
-     function YI(FF, cF, IF) {
-       const KF = FF.TG(68, cF, 4);
-       if (KF < 0) return !1;
-       return FF.view.setUint8(KF + 0, IF), !0
+     function ab(bb) {
+       const Lb = Math.max(0, Math.floor(bb / 1e3)),
+         Qb = Math.floor(Lb / 3600),
+         Yb = Math.floor(Lb % 3600 / 60),
+         Vb = String(Lb % 60).padStart(2, "0");
+       return Qb > 0 ? `${Qb}:${String(Yb).padStart(2,"0")}:${Vb}` : `${Yb}:${Vb}`
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L937-L941` → after: `L94-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/333.js#L94-L95) · [Before (L937-L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/333.js#L937-L941)

```diff
-     function zI(FF, cF, IF, KF) {
-       const sF = FF.TG(69, cF, 4 + KF.length);
-       if (sF < 0) return !1;
-       const AF = FF.view;
-       return AF.setUint8(sF + 0, IF), GI(AF).set(KF, AF.byteOffset + sF + 4), !0
+     function lb(bb, Lb) {
+       return getComputedStyle(bb).getPropertyValue(Lb).trim()
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L944-L948` → after: `L98-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L98-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/333.js#L98-L106) · [Before (L944-L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/333.js#L944-L948)

```diff
-     function BI(FF, cF, IF, KF, sF) {
-       const AF = FF.TG(128, cF, 4 + sF.length);
-       if (AF < 0) return !1;
-       const uF = FF.view;
-       return uF.setUint8(AF + 0, IF), uF.setUint16(AF + 2, KF, !0), GI(uF).set(sF, uF.byteOffset + AF + 4), !0
+     function Nb(bb, Lb) {
+       switch (bb.kind) {
+         case "note":
+           return bb.label;
+         case "hidden":
+           return Lb.tabHidden;
+         default:
+           return Lb[bb.kind]
+       }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L951-L954` → after: `L109-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L109-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/333.js#L109-L127) · [Before (L951-L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/333.js#L951-L954)

```diff
-     function JI(FF, cF, IF) {
-       const KF = FF.TG(131, cF, 4);
-       if (KF < 0) return !1;
-       return FF.view.setInt32(KF + 0, IF, !0), !0
+     function sb(bb) {
+       let {
+         draw: Lb,
+         className: Qb
+       } = bb;
+       const Vb = (0, Yb.useRef)(null);
+       return (0, Yb.useEffect)((() => {
+         const bb = Vb.current,
+           Qb = bb.getContext("2d");
+         if (null === Lb || null === Qb) return;
+         const {
+           clientWidth: Yb,
+           clientHeight: Hb
+         } = bb, Sb = window.devicePixelRatio;
+         bb.width = Math.round(Yb * Sb), bb.height = Math.round(Hb * Sb), Qb.setTransform(Sb, 0, 0, Sb, 0, 0), Lb(Qb, Yb, Hb, bb)
+       }), [Lb]), (0, kb.jsx)("canvas", {
+ ... (3 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L957-L960` → after: `L130-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L130-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/333.js#L130-L350) · [Before (L957-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/333.js#L957-L960)

```diff
-     function SI(FF, cF, IF) {
-       const KF = FF.TG(132, cF, 4);
-       if (KF < 0) return !1;
-       return FF.view.setUint32(KF + 0, IF, !0), !0
+     function xb(bb) {
+       let {
+         controller: Lb,
+         frames: Qb,
+         input: Vb,
+         markers: Hb,
+         inactiveRanges: Sb,
+         videoGaps: mb,
+         labels: Ab
+       } = bb;
+       const {
+         timeline: wb
+       } = Lb, xb = (0, Yb.useRef)(null), [zb, Pb] = (0, Yb.useState)(0), [gb, Jb] = (0, Yb.useState)(null), eb = (0, Yb.useRef)(null), Kb = Math.max(1, wb.durationMs);
+       ! function(bb, Lb, Qb) {
+         (0, Yb.useEffect)((() => {
+           let Yb = 0,
+ ... (205 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L963-L966` → after: `L364-L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L364-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/333.js#L364-L373) · [Before (L963-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/333.js#L963-L966)

```diff
-     function VI(FF, cF, IF) {
-       const KF = FF.TG(133, cF, 4);
-       if (KF < 0) return !1;
-       return FF.view.setUint32(KF + 0, IF, !0), !0
+     function Eb(bb) {
+       const Lb = bb.filter((bb => bb.endMs > bb.startMs)).sort(((bb, Lb) => bb.startMs - Lb.startMs)),
+         Qb = [];
+       for (const Yb of Lb) {
+         const bb = Qb.at(-1);
+         void 0 !== bb && Yb.startMs <= bb.endMs ? bb.endMs = Math.max(bb.endMs, Yb.endMs) : Qb.push({
+           ...Yb
+         })
+       }
+       return Qb
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L968-L972` → after: `L375-L412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L375-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/333.js#L375-L412) · [Before (L968-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/333.js#L968-L972)

```diff
- 
-     function tI(FF, cF, IF) {
-       const KF = FF.TG(144, cF, 4);
-       if (KF < 0) return !1;
-       return FF.view.setUint8(KF + 0, IF), !0
+     class Ob {
+       constructor(bb) {
+         this.mk = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.mk = Eb(bb), this.positionStarts = [];
+         let Lb = 0;
+         for (const Qb of this.mk) this.positionStarts.push(Lb), Lb += Qb.endMs - Qb.startMs;
+         this.durationMs = Lb
+       }
+       get startMs() {
+         var bb, Lb;
+         return null !== (bb = null === (Lb = this.mk[0]) || void 0 === Lb ? void 0 : Lb.startMs) && void 0 !== bb ? bb : 0
+       }
+       get endMs() {
+         var bb, Lb;
+         return null !== (bb = null === (Lb = this.mk.at(-1)) || void 0 === Lb ? void 0 : Lb.endMs) && void 0 !== bb ? bb : 0
+       }
+       toPosition(bb) {
+ ... (22 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L975-L979` → after: `L415-L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L415-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/333.js#L415-L416) · [Before (L975-L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/333.js#L975-L979)

```diff
-     function RI(FF, cF, IF, KF, sF) {
-       const AF = FF.TG(145, cF, 12);
-       if (AF < 0) return !1;
-       const uF = FF.view;
-       return uF.setInt32(AF + 0, IF, !0), uF.setInt32(AF + 4, KF, !0), uF.setInt32(AF + 8, sF, !0), !0
+     function Bb(bb) {
+       return [...bb].sort(((bb, Lb) => bb.startMs - Lb.startMs))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L982-L986` → after: `L419-L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L419-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/333.js#L419-L497) · [Before (L982-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/333.js#L982-L986)

```diff
-     function pI(FF, cF, IF, KF) {
-       const sF = FF.TG(256, cF, 4 + KF.length);
-       if (sF < 0) return !1;
-       const AF = FF.view;
-       return AF.setUint16(sF + 0, IF, !0), GI(AF).set(KF, AF.byteOffset + sF + 4), !0
+     function hb(bb, Lb) {
+       let Qb = 1 / 0,
+         Yb = -1 / 0;
+       const Vb = bb => {
+         Qb = Math.min(Qb, bb), Yb = Math.max(Yb, bb)
+       };
+       for (const Hb of [...bb.videoSegments, ...bb.telemetryChunks]) Vb(Hb.startMs), Vb(Hb.endMs);
+       for (const Hb of bb.domEvents) Vb(Lb.toEpoch(Hb.timestamp));
+       return Qb < Yb ? {
+         startMs: Qb,
+         endMs: Yb
+       } : {
+         startMs: 0,
+         endMs: 0
+       }
+     }
+ ... (63 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L990-L992` → after: `L511-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L511-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/333.js#L511-L535) · [Before (L990-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/333.js#L990-L992)

```diff
-       const KF = FF.TG(258, cF, 4);
-       if (KF < 0) return !1;
-       return FF.view.setUint8(KF + 0, IF), !0
+       return function(bb, Lb) {
+         const Qb = [];
+         for (const Yb of bb) {
+           let bb = Yb.startMs;
+           for (const Vb of Lb) Vb.endMs <= bb || Vb.startMs >= Yb.endMs || (Vb.startMs > bb && Qb.push({
+             startMs: bb,
+             endMs: Vb.startMs
+           }), bb = Math.max(bb, Vb.endMs));
+           bb < Yb.endMs && Qb.push({
+             startMs: bb,
+             endMs: Yb.endMs
+           })
+         }
+         return Qb
+       }(function(bb) {
+         const Lb = [];
+ ... (9 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L995-L1002` → after: `L538-L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L538-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/333.js#L538-L540) · [Before (L995-L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/333.js#L995-L1002)

```diff
-     function MI(FF, cF, IF, KF, sF, AF, uF, iF, bF) {
-       const oF = FF.TG(320, cF, 48 + bF.length);
-       if (oF < 0) return !1;
-       const rF = FF.view;
-       rF.setUint32(oF + 0, IF, !0), rF.setUint16(oF + 4, KF, !0), rF.setUint16(oF + 6, sF, !0), rF.setUint32(oF + 8, AF, !0);
-       for (let GF = 0; GF < 3; GF++) rF.setFloat64(oF + 12 + 8 * GF, uF[GF], !0);
-       for (let GF = 0; GF < 3; GF++) rF.setFloat32(oF + 36 + 4 * GF, iF[GF], !0);
-       return GI(rF).set(bF, rF.byteOffset + oF + 48), !0
+     function Zb(bb) {
+       var Lb, Qb, Yb;
+       return bb.type === Ib.c.IncrementalSnapshot ? ub.has(null !== (Qb = null === (Yb = bb.data) || void 0 === Yb ? void 0 : Yb.source) && void 0 !== Qb ? Qb : -1) : bb.type === Ib.c.Custom && (null === (Lb = bb.data) || void 0 === Lb ? void 0 : Lb.tag) === cb
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1005-L1012` → after: `L552-L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L552-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/333.js#L552-L561) · [Before (L1005-L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/333.js#L1005-L1012)

```diff
-     function eI(FF, cF, IF, KF, sF, AF, uF, iF, bF) {
-       const oF = FF.TG(321, cF, 48 + bF.length);
-       if (oF < 0) return !1;
-       const rF = FF.view;
-       rF.setUint32(oF + 0, IF, !0), rF.setInt32(oF + 4, KF, !0), rF.setUint16(oF + 8, sF, !0), rF.setUint16(oF + 10, AF, !0);
-       for (let GF = 0; GF < 3; GF++) rF.setFloat64(oF + 12 + 8 * GF, uF[GF], !0);
-       for (let GF = 0; GF < 3; GF++) rF.setFloat32(oF + 36 + 4 * GF, iF[GF], !0);
-       return GI(rF).set(bF, rF.byteOffset + oF + 48), !0
+     function Rb(bb) {
+       var Lb, Qb;
+       const Yb = bb.data;
+       if (bb.type !== Ib.c.IncrementalSnapshot || (null === Yb || void 0 === Yb ? void 0 : Yb.source) !== Ib.f.MouseInteraction) return null;
+       const Vb = nb[null !== (Lb = Yb.type) && void 0 !== Lb ? Lb : -1],
+         Hb = null !== Vb && void 0 !== Vb ? Vb : vb[null !== (Qb = Yb.type) && void 0 !== Qb ? Qb : -1];
+       return void 0 === Hb ? null : {
+         kind: 1 === Yb.pointerType ? "touch" : Hb,
+         change: void 0 === Vb ? -1 : 1
+       }
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1015-L1022` → after: `L564-L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L564-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/333.js#L564-L566) · [Before (L1015-L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/333.js#L1015-L1022)

```diff
-     function DI(FF, cF, IF, KF, sF, AF, uF) {
-       const iF = FF.TG(322, cF, 44 + uF.length);
-       if (iF < 0) return !1;
-       const bF = FF.view;
-       bF.setUint32(iF + 0, IF, !0), bF.setUint32(iF + 4, KF, !0);
-       for (let oF = 0; oF < 3; oF++) bF.setFloat64(iF + 8 + 8 * oF, sF[oF], !0);
-       for (let oF = 0; oF < 3; oF++) bF.setFloat32(iF + 32 + 4 * oF, AF[oF], !0);
-       return GI(bF).set(uF, bF.byteOffset + iF + 44), !0
+     function db(bb) {
+       var Lb;
+       return bb.type === Ib.c.IncrementalSnapshot && (null === (Lb = bb.data) || void 0 === Lb ? void 0 : Lb.source) === Ib.f.Scroll
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1026-L1037` → after: `L570-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L570-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/333.js#L570-L601) · [Before (L1026-L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/333.js#L1026-L1037)

```diff
-       const KF = FF.TG(323, cF, 4);
-       if (KF < 0) return !1;
-       return FF.view.setUint32(KF + 0, IF, !0), !0
-     }
- 
-     function CI(FF, cF, IF, KF, sF, AF) {
-       const uF = FF.TG(324, cF, 32 + AF.length);
-       if (uF < 0) return !1;
-       const iF = FF.view;
-       iF.setUint32(uF + 0, IF, !0), iF.setUint32(uF + 4, KF, !0);
-       for (let bF = 0; bF < 3; bF++) iF.setFloat64(uF + 8 + 8 * bF, sF[bF], !0);
-       return GI(iF).set(AF, iF.byteOffset + uF + 32), !0
+       const Yb = [],
+         Vb = {},
+         Hb = (bb, Lb) => {
+           const Qb = Vb[bb];
+           void 0 !== Qb && (Yb.push({
+             startMs: Qb.sinceMs,
+             endMs: Math.min(Lb, Qb.sinceMs + 6e4)
+           }), delete Vb[bb])
+         };
+       let Sb = 0;
+       const rb = bb => {
+         for (; Sb < Qb.length && Qb[Sb].startMs <= bb; Sb++) Hb("mouse", Qb[Sb].startMs), Hb("touch", Qb[Sb].startMs)
+       };
+       for (const fb of bb) {
+         const bb = Lb.toEpoch(fb.timestamp);
+         rb(bb);
+ ... (16 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1041` → after: `L605-L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L605-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/333.js#L605-L623) · [Before (L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/333.js#L1041)

```diff
-       return !(FF.TG(325, cF, 0) < 0)
+       const Qb = [];
+       for (const Sb of bb)
+         if (Sb.type === Ib.c.Custom) {
+           var Yb;
+           const bb = null === (Yb = Sb.data) || void 0 === Yb ? void 0 : Yb.tag,
+             Vb = void 0 === bb ? void 0 : Db[bb];
+           void 0 !== Vb && Qb.push({
+             kind: Vb,
+             atMs: Lb.toEpoch(Sb.timestamp)
+           })
+         } else if (Sb.type === Ib.c.Plugin) {
+         var Vb, Hb;
+         const bb = Sb.data;
+         "rrweb/console@1" !== (null === bb || void 0 === bb ? void 0 : bb.plugin) || "error" !== (null === (Vb = bb.payload) || void 0 === Vb ? void 0 : Vb.level) && "assert" !== (null === (Hb = bb.payload) || void 0 === Hb ? void 0 : Hb.level) || Qb.push({
+           kind: "error",
+           atMs: Lb.toEpoch(Sb.timestamp)
+ ... (3 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1043-L1048` → after: `L625-L815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L625-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/333.js#L625-L815) · [Before (L1043-L1048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/333.js#L1043-L1048)

```diff
- 
-     function aI(FF, cF, IF, KF, sF, AF) {
-       const uF = FF.TG(384, cF, 16);
-       if (uF < 0) return !1;
-       const iF = FF.view;
-       return iF.setUint32(uF + 0, IF, !0), iF.setUint32(uF + 4, KF, !0), iF.setFloat32(uF + 8, sF, !0), iF.setFloat32(uF + 12, AF, !0), !0
+     const QL = 3e6;
+     class YL {
+       constructor(bb, Lb) {
+         let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
+           Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : QL;
+         this.fetchUrls = bb, this.onUrls = Lb, this.wallNowMs = Qb, this.refreshableAfterMs = Yb, this.lastRefreshWallMs = -1 / 0, this.urlsFetchedAtWallMs = void 0, this.inFlight = !1, this.timer = null, this.destroyed = !1, this.urlsFetchedAtWallMs = Qb()
+       }
+       get refreshing() {
+         return this.inFlight
+       }
+       request() {
+         if (null === this.fetchUrls || this.destroyed || null !== this.timer || this.inFlight) return;
+         if (this.wallNowMs() - this.urlsFetchedAtWallMs < this.refreshableAfterMs) return;
+         const bb = this.lastRefreshWallMs + 6e4 - this.wallNowMs();
+         bb > 0 ? this.timer = setTimeout((() => {
+           this.timer = null, this.request()
+ ... (175 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1051-L1057` → after: `L818-L826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L818-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/333.js#L818-L826) · [Before (L1051-L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/333.js#L1051-L1057)

```diff
-     function qI(FF, cF, IF, KF, sF, AF, uF) {
-       const iF = FF.TG(385, cF, 36 + uF.length);
-       if (iF < 0) return !1;
-       const bF = FF.view;
-       bF.setUint32(iF + 0, IF, !0), bF.setUint32(iF + 4, KF, !0);
-       for (let oF = 0; oF < 3; oF++) bF.setFloat64(iF + 8 + 8 * oF, sF[oF], !0);
-       return bF.setUint32(iF + 32, AF, !0), GI(bF).set(uF, bF.byteOffset + iF + 36), !0
+     function SL(bb) {
+       return {
+         inputRecorded: bb.some((bb => bb.keys.length > 0)),
+         frames: bb.flatMap((bb => bb.frames)),
+         states: bb.flatMap((bb => bb.states)),
+         events: bb.flatMap((bb => bb.events)),
+         actions: bb.flatMap((bb => bb.actions)),
+         keys: bb.flatMap((bb => bb.keys))
+       }
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1060-L1067` → after: `L829-L839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L829-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/333.js#L829-L839) · [Before (L1060-L1067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/333.js#L1060-L1067)

```diff
-     function PI(FF, cF, IF, KF, sF, AF, uF, iF, bF) {
-       const oF = FF.TG(386, cF, 56 + bF.length);
-       if (oF < 0) return !1;
-       const rF = FF.view;
-       rF.setUint32(oF + 0, IF, !0), rF.setUint8(oF + 4, KF);
-       for (let GF = 0; GF < 4; GF++) rF.setFloat32(oF + 8 + 4 * GF, sF[GF], !0);
-       for (let GF = 0; GF < 3; GF++) rF.setFloat64(oF + 24 + 8 * GF, AF[GF], !0);
-       return rF.setUint32(oF + 48, uF, !0), rF.setUint32(oF + 52, iF, !0), GI(rF).set(bF, rF.byteOffset + oF + 56), !0
+     function rL(bb, Lb) {
+       const {
+         actions: Qb
+       } = bb;
+       return !bb.inputRecorded || Qb.length > 0 && Qb[0].atMs <= Lb.startMs + 1 ? bb : {
+         ...bb,
+         actions: [{
+           atMs: Lb.startMs,
+           bits: 0
+         }, ...Qb]
+       }
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1070-L1079` → after: `L842-L850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L842-L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/333.js#L842-L850) · [Before (L1070-L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/333.js#L1070-L1079)

```diff
-     function TI(FF, cF, IF, KF, sF, AF, uF, iF, bF) {
-       const oF = FF.TG(387, cF, 56);
-       if (oF < 0) return !1;
-       const rF = FF.view;
-       rF.setUint32(oF + 0, IF, !0), rF.setUint16(oF + 4, KF, !0), rF.setUint8(oF + 6, sF);
-       for (let GF = 0; GF < 3; GF++) rF.setFloat64(oF + 8 + 8 * GF, AF[GF], !0);
-       for (let GF = 0; GF < 2; GF++) rF.setFloat32(oF + 32 + 4 * GF, uF[GF], !0);
-       rF.setFloat32(oF + 40, iF, !0);
-       for (let GF = 0; GF < 3; GF++) rF.setFloat32(oF + 44 + 4 * GF, bF[GF], !0);
-       return !0
+     function fL(bb, Lb) {
+       const Qb = bb.actions.at(-1);
+       return void 0 === Qb || 0 === Qb.bits ? bb : {
+         ...bb,
+         actions: [...bb.actions, {
+           atMs: Lb,
+           bits: 0
+         }]
+       }
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1082-L1085` → after: `L853-L863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L853-L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/333.js#L853-L863) · [Before (L1082-L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/333.js#L1082-L1085)

```diff
-     function dI(FF, cF, IF) {
-       const KF = FF.TG(388, cF, 4);
-       if (KF < 0) return !1;
-       return FF.view.setUint32(KF + 0, IF, !0), !0
+     function mL(bb) {
+       return bb.flatMap((bb => {
+         let {
+           sequence: Lb,
+           url: Qb
+         } = bb;
+         return void 0 === Lb || void 0 === Qb ? [] : [{
+           sequence: Lb,
+           url: Qb
+         }]
+       }))
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1088-L1092` → after: `L866-L961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L866-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/333.js#L866-L961) · [Before (L1088-L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/333.js#L1088-L1092)

```diff
-     function XI(FF, cF, IF, KF) {
-       const sF = FF.TG(389, cF, 8);
-       if (sF < 0) return !1;
-       const AF = FF.view;
-       return AF.setInt32(sF + 0, IF, !0), AF.setFloat32(sF + 4, KF, !0), !0
+     function AL(bb, Lb) {
+       return bb < Lb.startMs ? Lb.startMs - bb : bb > Lb.endMs ? 2 * (bb - Lb.endMs) : 0
+     }
+     class FL {
+       constructor(bb, Lb, Qb, Yb) {
+         this.data = bb, this.domClock = Lb, this.timeline = Qb, this.options = Yb, this.telemetry = void 0, this.activity = null, this.markerList = [], this.inactiveRangeList = [], this.videoGapRanges = [], this.telemetry = new HL(bb.telemetryChunks, Yb.loadTelemetryChunk, (() => … [truncated]
+           this.rebuild()
+         }), Yb.onTelemetryFailed, Yb.telemetryUrls), this.rebuild()
+       }
+       get markers() {
+         return this.markerList
+       }
+       get inactiveRanges() {
+         return this.inactiveRangeList
+       }
+       get videoGaps() {
+ ... (80 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1095-L1099` → after: `L964-L1006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L964-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/333.js#L964-L1006) · [Before (L1095-L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/333.js#L1095-L1099)

```diff
-     function yI(FF, cF, IF, KF) {
-       const sF = FF.TG(390, cF, 8);
-       if (sF < 0) return !1;
-       const AF = FF.view;
-       return AF.setInt32(sF + 0, IF, !0), AF.setFloat32(sF + 4, KF, !0), !0
+     function wL(bb) {
+       return Lb => bb >= Lb.startMs && bb < Lb.endMs
+     }
+     class XL {
+       constructor() {
+         this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
+           handler: (bb, Lb, Qb) => {
+             let {
+               replayer: Yb
+             } = Qb;
+             this.record(bb), Lb && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
+               this.settleQueued = !1, this.settle(Yb)
+             })))
+           }
+         }
+       }
+ ... (27 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1102-L1106` → after: `L1020-L1033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1020-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/333.js#L1020-L1033) · [Before (L1102-L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/333.js#L1102-L1106)

```diff
-     function lI(FF, cF, IF, KF, sF, AF) {
-       const uF = FF.TG(391, cF, 12);
-       if (uF < 0) return !1;
-       const iF = FF.view;
-       return iF.setFloat32(uF + 0, IF, !0), iF.setFloat32(uF + 4, KF, !0), iF.setUint8(uF + 8, sF), iF.setUint8(uF + 9, AF), !0
+     function gL(bb, Lb) {
+       let {
+         hosts: Qb
+       } = Lb, Yb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+       const Vb = bb.trim();
+       if (/[\\\u0000-\u001f]/.test(Vb)) return !1;
+       if (!xL.test(Vb)) return !0;
+       let Hb;
+       try {
+         Hb = new URL(Vb.startsWith("//") ? `https:${Vb}` : Vb)
+       } catch {
+         return !1
+       }
+       return "data:" === Hb.protocol ? Yb ? "text/css" !== Vb.slice(5).split(/[,;]/)[0].trim().toLowerCase() : zL.test(Vb) : "blob:" === Hb.protocol || ("http:" === Hb.protocol || "https:" === Hb.protocol) && Qb.some((bb => Hb.hostname === bb || Hb.hostname.endsWith(`.${bb}`)))
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1109-L1112` → after: `L1036-L1042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1036-L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/333.js#L1036-L1042) · [Before (L1109-L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/333.js#L1109-L1112)

```diff
-     function HI(FF, cF, IF) {
-       const KF = FF.TG(392, cF, 4);
-       if (KF < 0) return !1;
-       return FF.view.setUint32(KF + 0, IF, !0), !0
+     function JL(bb, Lb) {
+       return bb.replace(aL, (function(bb) {
+         for (var Qb = arguments.length, Yb = new Array(Qb > 1 ? Qb - 1 : 0), Vb = 1; Vb < Qb; Vb++) Yb[Vb - 1] = arguments[Vb];
+         if (gL(Yb.slice(0, 7).find((bb => "string" === typeof bb)), Lb, !0)) return bb;
+         const Hb = bb.slice(0, 4).toLowerCase();
+         return "url(" === Hb ? `url("${PL}")` : "@imp" === Hb ? `@import "${PL}"` : `"${PL}"`
+       }))
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1115-L1119` → after: `L1045-L1046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1045-L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/333.js#L1045-L1046) · [Before (L1115-L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/333.js#L1115-L1119)

```diff
-     function OI(FF, cF, IF, KF, sF) {
-       const AF = FF.TG(393, cF, 12);
-       if (AF < 0) return !1;
-       const uF = FF.view;
-       return uF.setUint32(AF + 0, IF, !0), uF.setUint16(AF + 4, KF, !0), uF.setFloat32(AF + 8, sF, !0), !0
+     function eL(bb) {
+       return sL.test(bb.replace(aL, '""'))
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1122-L1130` → after: `L1049-L1062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1049-L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/333.js#L1049-L1062) · [Before (L1122-L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/333.js#L1122-L1130)

```diff
-     function UI(FF, cF, IF, KF, sF, AF, uF, iF, bF, oF, rF, GF) {
-       const kF = FF.TG(394, cF, 56 + GF.length);
-       if (kF < 0) return !1;
-       const QF = FF.view;
-       QF.setUint32(kF + 0, IF, !0), QF.setUint16(kF + 4, KF, !0), QF.setUint8(kF + 6, sF), QF.setUint8(kF + 7, AF);
-       for (let YF = 0; YF < 3; YF++) QF.setFloat64(kF + 8 + 8 * YF, uF[YF], !0);
-       QF.setFloat32(kF + 32, iF, !0), QF.setInt32(kF + 36, bF, !0);
-       for (let YF = 0; YF < 3; YF++) QF.setFloat32(kF + 40 + 4 * YF, oF[YF], !0);
-       return QF.setFloat32(kF + 52, rF, !0), GI(QF).set(GF, QF.byteOffset + kF + 56), !0
+     function KL(bb) {
+       let Lb = "between";
+       for (let Qb = 0; Qb < bb.length; Qb++) {
+         const Yb = bb[Qb];
+         if ("/" === Yb && "*" === bb[Qb + 1]) {
+           if (Qb = bb.indexOf("*/", Qb + 2), -1 === Qb) return "open";
+           Qb++, Lb = "between"
+         } else if ('"' === Yb || "'" === Yb) {
+           for (Qb++; Qb < bb.length && bb[Qb] !== Yb && !/[\n\r\f]/.test(bb[Qb]); Qb++) "\\" === bb[Qb] && Qb++;
+           if (Qb >= bb.length) return "open";
+           Lb = "token"
+         } else "\\" === Yb ? (Qb++, Lb = "token") : ";" === Yb || "{" === Yb || "}" === Yb ? Lb = "between" : /\s/.test(Yb) || (Lb = "token")
+       }
+       return Lb
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1133-L1136` → after: `L1065-L1072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1065-L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/333.js#L1065-L1072) · [Before (L1133-L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/333.js#L1133-L1136)

```diff
-     function hI(FF, cF, IF) {
-       const KF = FF.TG(398, cF, 4);
-       if (KF < 0) return !1;
-       return FF.view.setUint32(KF + 0, IF, !0), !0
+     function pL(bb, Lb) {
+       const Qb = JL(bb, Lb);
+       if (eL(Qb) || "open" === KL(Qb)) return "";
+       if (!Qb.includes("\\")) return Qb;
+       const Yb = function(bb) {
+         return bb.replace(NL, ((bb, Lb, Qb) => void 0 !== Lb ? String.fromCodePoint(Math.min(parseInt(Lb, 16), 1114111)) : null !== Qb && void 0 !== Qb ? Qb : ""))
+       }(Qb);
+       return JL(Yb, Lb) !== Yb || eL(Yb) ? "" : Qb
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1139-L1143` → after: `L1075-L1077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1075-L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/333.js#L1075-L1077) · [Before (L1139-L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/333.js#L1139-L1143)

```diff
-     function mI(FF, cF, IF, KF, sF) {
-       const AF = FF.TG(399, cF, 12);
-       if (AF < 0) return !1;
-       const uF = FF.view;
-       return uF.setUint32(AF + 0, IF, !0), uF.setUint32(AF + 4, KF, !0), uF.setFloat32(AF + 8, sF, !0), !0
+     function ML(bb, Lb) {
+       const Qb = lL.test(bb) ? pL(bb, Lb) : bb;
+       return Qb.split("/* rr_split */").every((bb => "between" === KL(bb))) ? Qb : ""
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1147-L1149` → after: `L1081-L1110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1081-L1110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/333.js#L1081-L1110) · [Before (L1147-L1149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/333.js#L1147-L1149)

```diff
-       const KF = FF.TG(448, cF, 4);
-       if (KF < 0) return !1;
-       return FF.view.setFloat32(KF + 0, IF, !0), !0
+       if ("string" === typeof Lb) {
+         const Yb = bb.toLowerCase();
+         if (iL.has(Yb)) return null;
+         if (TL.has(Yb)) return function(bb, Lb) {
+           return bb.split(",").every((bb => {
+             const Qb = bb.trim().split(/\s+/)[0];
+             return void 0 === Qb || "" === Qb || gL(Qb, Lb)
+           }))
+         }(Lb, Qb) ? Lb : null;
+         if (kL.has(Yb)) {
+           return Lb.split(";").every((bb => gL(bb, Qb))) ? oL("", Lb, Qb) : null
+         }
+         return GL.has(Yb) ? gL(Lb, Qb) ? Lb : null : "_csstext" === Yb ? ML(Lb, Qb) : lL.test(Lb) ? pL(Lb, Qb) : Lb
+       }
+       if (Array.isArray(Lb)) return Lb.map((bb => oL("", bb, Qb)));
+       if (null !== Lb && "object" === typeof Lb) {
+ ... (14 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1152-L1157` → after: `L1113-L1125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1113-L1125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/333.js#L1113-L1125) · [Before (L1152-L1157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/333.js#L1152-L1157)

```diff
-     function ZI(FF, cF, IF, KF) {
-       const sF = FF.TG(450, cF, 12);
-       if (sF < 0) return !1;
-       const AF = FF.view;
-       for (let uF = 0; uF < 2; uF++) AF.setFloat32(sF + 0 + 4 * uF, IF[uF], !0);
-       return AF.setUint8(sF + 8, KF), !0
+     function jL(bb, Lb) {
+       const Qb = (bb, Yb) => {
+         if (null === bb || "object" !== typeof bb) return;
+         const Vb = bb;
+         if (Lb(Vb, Yb), Array.isArray(Vb.childNodes))
+           for (const Lb of Vb.childNodes) Qb(Lb, Vb.id)
+       };
+       for (const Yb of bb) {
+         const bb = Yb.data;
+         if (Yb.type === Ib.c.FullSnapshot) Qb(null === bb || void 0 === bb ? void 0 : bb.node, null);
+         else if (Yb.type === Ib.c.IncrementalSnapshot && Array.isArray(null === bb || void 0 === bb ? void 0 : bb.adds))
+           for (const Lb of bb.adds) Qb(null === Lb || void 0 === Lb ? void 0 : Lb.node, null === Lb || void 0 === Lb ? void 0 : Lb.parentId)
+       }
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1160-L1164` → after: `L1128-L1147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1128-L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/333.js#L1128-L1147) · [Before (L1160-L1164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/333.js#L1160-L1164)

```diff
-     function jI(FF, cF, IF, KF) {
-       const sF = FF.TG(452, cF, 8);
-       if (sF < 0) return !1;
-       const AF = FF.view;
-       return AF.setFloat32(sF + 0, IF, !0), AF.setUint8(sF + 4, KF), !0
+     function IL(bb) {
+       const Lb = new Set,
+         Qb = [];
+       jL(bb, ((bb, Yb) => {
+         let {
+           id: Vb,
+           tagName: Hb
+         } = bb;
+         "number" === typeof Vb && ("string" === typeof Hb && "style" === Hb.toLowerCase() && Lb.add(Vb), Qb.push({
+           id: Vb,
+           parentId: Yb
+         }))
+       }));
+       const Yb = new Set;
+       for (const {
+           id: Vb,
+ ... (4 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1167-L1171` → after: `L1176-L1180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1176-L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/333.js#L1176-L1180) · [Before (L1167-L1171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/333.js#L1167-L1171)

```diff
-     function NI(FF, cF, IF, KF, sF) {
-       const AF = FF.TG(454, cF, 4);
-       if (AF < 0) return !1;
-       const uF = FF.view;
-       return uF.setUint8(AF + 0, IF), uF.setUint8(AF + 1, KF), uF.setUint8(AF + 2, sF), !0
+     function cL(bb) {
+       const Lb = bb.attributes,
+         Qb = null === Lb || void 0 === Lb ? void 0 : Lb.rel,
+         Yb = null === Lb || void 0 === Lb ? void 0 : Lb.href;
+       return "link" === bb.tagName && "string" === typeof Qb && Qb.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof Yb ? Yb : null
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1174-L1179` → after: `L1183-L1200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1183-L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/333.js#L1183-L1200) · [Before (L1174-L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/333.js#L1174-L1179)

```diff
-     function wI(FF, cF, IF, KF) {
-       const sF = FF.TG(455, cF, 40);
-       if (sF < 0) return !1;
-       const AF = FF.view;
-       for (let uF = 0; uF < 9; uF++) AF.setInt32(sF + 0 + 4 * uF, IF[uF], !0);
-       return AF.setUint32(sF + 36, KF, !0), !0
+     function yL(bb) {
+       const Lb = new Map;
+       jL(bb, (bb => {
+         const Qb = cL(bb);
+         null !== Qb && Lb.set(bb.id, Qb)
+       }));
+       const Qb = new Map;
+       for (const Vb of bb) {
+         const bb = Vb.data;
+         if (Vb.type === Ib.c.IncrementalSnapshot && (null === bb || void 0 === bb ? void 0 : bb.source) === Ib.f.Mutation)
+           for (const Vb of null !== (Yb = bb.attributes) && void 0 !== Yb ? Yb : []) {
+             var Yb;
+             const bb = Vb.attributes._cssText,
+               Hb = Lb.get(Vb.id);
+             "string" !== typeof bb || void 0 === Hb || Qb.has(Hb) || Qb.set(Hb, bb)
+           }
+ ... (2 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1182-L1186` → after: `L1203-L1252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1203-L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/333.js#L1203-L1252) · [Before (L1182-L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/333.js#L1182-L1186)

```diff
-     function EI(FF, cF, IF, KF) {
-       const sF = FF.TG(456, cF, 8);
-       if (sF < 0) return !1;
-       const AF = FF.view;
-       return AF.setFloat32(sF + 0, IF, !0), AF.setUint8(sF + 4, KF), !0
+     function WL(bb, Lb, Qb) {
+       var Yb;
+       if ("string" === typeof bb) {
+         if (!Lb) return bb;
+         const Yb = function(bb) {
+           return bb.replace(qL, "$1-webkit-mask-clip: $3; $2")
+         }(bb);
+         return null === Qb.pointer ? Yb : function(bb, Lb) {
+           return bb.replace(tL, (bb => bb.replace(CL, ((bb, Qb, Yb) => {
+             const Vb = Qb.toLowerCase(),
+               Hb = EL[Lb][Vb];
+             if (void 0 === Yb) return "none" === Hb ? hL : BL;
+             const Sb = Yb.toLowerCase();
+             return OL[Vb].includes(Sb) ? Sb === Hb ? BL : hL : bb
+           }))))
+         }(Yb, Qb.pointer)
+ ... (34 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1188-L1195` → after: `L1254-L1347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1254-L1347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/333.js#L1254-L1347) · [Before (L1188-L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/333.js#L1188-L1195)

```diff
- 
-     function gI(FF, cF, IF, KF, sF) {
-       const AF = FF.TG(457, cF, 16);
-       if (AF < 0) return !1;
-       const uF = FF.view;
-       for (let iF = 0; iF < 3; iF++) uF.setInt32(AF + 0 + 4 * iF, IF[iF], !0);
-       for (let iF = 0; iF < 3; iF++) uF.setInt8(AF + 12 + 1 * iF, KF[iF]);
-       return uF.setUint8(AF + 15, sF), !0
+     const DL = "brv-styles",
+       UL = [".brv-video-layer { position: absolute !important; margin: 0 !important; padding: 0 !important; border: 0 !important; }", ".brv-video-layer { overflow: hidden !important; pointer-events: none !important; background: none !important; transform: none !important; }", ".b … [truncated]
+       ZL = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv- … [truncated]
+     class nL {
+       static create(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb) {
+         if (!Lb.some((bb => bb.type === Ib.c.FullSnapshot))) return null;
+         const fb = function(bb, Lb) {
+           const Qb = {
+             sheets: yL(bb),
+             styleTextIds: IL(bb),
+             pointer: Lb
+           };
+           return bb.map((bb => {
+             if (bb.type !== Ib.c.FullSnapshot && bb.type !== Ib.c.IncrementalSnapshot) return bb;
+             const Lb = WL(bb.data, !1, Qb);
+             return Lb === bb.data ? bb : {
+ ... (78 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1197-L1203` → after: `L1349-L1374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1349-L1374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/333.js#L1349-L1374) · [Before (L1197-L1203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/333.js#L1197-L1203)

```diff
- 
-     function WI(FF, cF, IF, KF) {
-       const sF = FF.TG(458, cF, 16);
-       if (sF < 0) return !1;
-       const AF = FF.view;
-       for (let uF = 0; uF < 3; uF++) AF.setFloat32(sF + 0 + 4 * uF, IF[uF], !0);
-       return AF.setFloat32(sF + 12, KF, !0), !0
+     const vL = {
+       width: 1280,
+       height: 720
+     };
+     class RL {
+       constructor(bb, Lb) {
+         this.root = bb, this.onViewportChanged = Lb, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", bb.appendChild(this.element), this.resizeObserver = new ResizeObserv … [truncated]
+           this.fit()
+         })), this.resizeObserver.observe(bb)
+       }
+       setViewport(bb) {
+         var Lb;
+         null === bb || bb.width <= 0 || bb.height <= 0 || bb.width === (null === (Lb = this.viewport) || void 0 === Lb ? void 0 : Lb.width) && bb.height === this.viewport.height || (this.viewport = bb, this.element.style.width = `${bb.width}px`, this.element.style.height = `${bb. … [truncated]
+       }
+       destroy() {
+         this.resizeObserver.disconnect(), this.element.remove()
+ ... (10 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1205-L1210` → after: `L1376-L1424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1376-L1424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/333.js#L1376-L1424) · [Before (L1205-L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/333.js#L1205-L1210)

```diff
- 
-     function vI(FF, cF, IF, KF) {
-       const sF = FF.TG(530, cF, 4 + KF.length);
-       if (sF < 0) return !1;
-       const AF = FF.view;
-       return AF.setUint8(sF + 0, IF), GI(AF).set(KF, AF.byteOffset + sF + 4), !0
+     class dL {
+       constructor(bb) {
+         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
+           Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : QL;
+         this.urls = void 0, this.urls = new VL(bb, "video URLs", Lb, Qb)
+       }
+       reset(bb) {
+         this.urls.reset(bb.flatMap((bb => {
+           var Lb;
+           return null !== (Lb = function(bb) {
+             return "url" in bb ? null === bb.url ? null : {
+               sequence: bb.sequence,
+               url: bb.url
+             } : void 0 === bb.partUrls ? null : {
+               sequence: bb.sequence,
+               partUrls: bb.partUrls
+ ... (33 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1213-L1217` → after: `L1427-L1493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1427-L1493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/333.js#L1427-L1493) · [Before (L1213-L1217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/333.js#L1213-L1217)

```diff
-     function FK(FF, cF, IF, KF, sF, AF) {
-       const uF = FF.TG(531, cF, 12 + AF.length);
-       if (uF < 0) return !1;
-       const iF = FF.view;
-       return iF.setFloat32(uF + 0, IF, !0), iF.setFloat32(uF + 4, KF, !0), iF.setUint32(uF + 8, sF, !0), GI(iF).set(AF, iF.byteOffset + uF + 12), !0
+     function LQ(bb) {
+       const Lb = [];
+       let Qb = 0;
+       for (const Ab of bb) Lb.push(Qb), Qb += Ab.byteLength;
+       let Yb = 0;
+       const Vb = Qb => {
+           for (; Lb[Yb] > Qb;) Yb--;
+           for (; Yb + 1 < Lb.length && Lb[Yb + 1] <= Qb;) Yb++;
+           return bb[Yb][Qb - Lb[Yb]]
+         },
+         Hb = bb => Vb(bb) * 2 ** 24 + 65536 * Vb(bb + 1) + 256 * Vb(bb + 2) + Vb(bb + 3);
+       let Sb = 0,
+         rb = !1,
+         fb = !1,
+         mb = 0;
+       for (; Sb + 8 <= Qb;) {
+ ... (51 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1220-L1224` → after: `L1496-L1497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1496-L1497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/333.js#L1496-L1497) · [Before (L1220-L1224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/333.js#L1220-L1224)

```diff
-     function cK(FF, cF, IF, KF, sF, AF) {
-       const uF = FF.TG(532, cF, 12 + AF.length);
-       if (uF < 0) return !1;
-       const iF = FF.view;
-       return iF.setInt32(uF + 0, IF, !0), iF.setInt32(uF + 4, KF, !0), iF.setUint32(uF + 8, sF, !0), GI(iF).set(AF, iF.byteOffset + uF + 12), !0
+     function VQ(bb, Lb) {
+       return `${bb}/${Lb}`
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1227-L1231` → after: `L1500-L1510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1500-L1510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/333.js#L1500-L1510) · [Before (L1227-L1231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/333.js#L1227-L1231)

```diff
-     function IK(FF, cF, IF, KF, sF) {
-       const AF = FF.TG(533, cF, 8 + sF.length);
-       if (AF < 0) return !1;
-       const uF = FF.view;
-       return uF.setInt32(AF + 0, IF, !0), uF.setInt32(AF + 4, KF, !0), GI(uF).set(sF, uF.byteOffset + AF + 8), !0
+     function HQ(bb) {
+       const Lb = function(bb) {
+         return bb.map(((Lb, Qb) => {
+           const Yb = bb[Qb + 1];
+           return void 0 === Yb ? Lb.endMs : Math.min(Lb.endMs, Yb.startMs)
+         }))
+       }(bb);
+       return bb.map(((bb, Qb) => ({
+         ...bb,
+         endMs: Lb[Qb]
+       }))).filter((bb => bb.endMs > bb.startMs))
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1235` → after: `L1514-L1525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1514-L1525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/333.js#L1514-L1525) · [Before (L1235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/333.js#L1235)

```diff
-       return !(FF.TG(576, cF, 0) < 0)
+       let Qb = 0,
+         Yb = bb.length - 1;
+       for (; Qb <= Yb;) {
+         const Vb = Qb + Yb >> 1,
+           Hb = bb[Vb];
+         if (Lb < Hb.startMs) Yb = Vb - 1;
+         else {
+           if (!(Lb >= Hb.endMs)) return Hb;
+           Qb = Vb + 1
+         }
+       }
+       return null
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1238-L1245` → after: `L1528-L1529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1528-L1529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/333.js#L1528-L1529) · [Before (L1238-L1245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/333.js#L1238-L1245)

```diff
-     function sK(FF, cF, IF, KF, sF, AF) {
-       const uF = FF.TG(577, cF, 36 + AF.length);
-       if (uF < 0) return !1;
-       const iF = FF.view;
-       iF.setUint8(uF + 0, IF);
-       for (let bF = 0; bF < 16; bF++) iF.setUint8(uF + 4 + 1 * bF, KF[bF]);
-       for (let bF = 0; bF < 16; bF++) iF.setUint8(uF + 20 + 1 * bF, sF[bF]);
-       return GI(iF).set(AF, iF.byteOffset + uF + 36), !0
+     function rQ(bb, Lb) {
+       return (Lb - bb.startMs) / 1e3
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1248-L1252` → after: `L1532-L1533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1532-L1533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/333.js#L1532-L1533) · [Before (L1248-L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/333.js#L1248-L1252)

```diff
-     function AK(FF, cF, IF, KF) {
-       const sF = FF.TG(578, cF, 4 + KF.length);
-       if (sF < 0) return !1;
-       const AF = FF.view;
-       return AF.setUint8(sF + 0, IF), GI(AF).set(KF, AF.byteOffset + sF + 4), !0
+     function fQ(bb) {
+       return Math.max(.4, .1 * bb)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1255-L1259` → after: `L1536-L1537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1536-L1537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/333.js#L1536-L1537) · [Before (L1255-L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/333.js#L1255-L1259)

```diff
-     function uK(FF, cF, IF, KF, sF, AF, uF, iF) {
-       const bF = FF.TG(579, cF, 36);
-       if (bF < 0) return !1;
-       const oF = FF.view;
-       return oF.setFloat64(bF + 0, IF, !0), oF.setFloat64(bF + 8, KF, !0), oF.setFloat64(bF + 16, sF, !0), oF.setFloat64(bF + 24, AF, !0), oF.setUint16(bF + 32, uF, !0), oF.setUint8(bF + 34, iF), !0
+     function mQ(bb) {
+       return Math.max(.0625, Math.min(16, bb))
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1262-L1263` → after: `L1540-L1560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1540-L1560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/333.js#L1540-L1560) · [Before (L1262-L1263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/333.js#L1262-L1263)

```diff
-       constructor(FF, cF) {
-         this.core = FF, this.afterCall = cF
+       constructor(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
+         this.still = Lb, this.clock = Qb, this.frameDurationS = Yb, this.wallNowMs = Vb, this.onLoadFailed = Sb, this.element = void 0, this.slots = new Map, this.shown = null, this.seekLatencyS = .15, this.lastSeekWallMs = -1 / 0, this.lastPresented = null, this.stats = {
+           frames: 0,
+           sumAbsDriftMs: 0,
+           maxAbsDriftMs: 0,
+           withinOneFrame: 0,
+           seeks: 0
+         }, this.failed = new Set, this.segments = void 0, this.segmentUrls = void 0, this.blobs = new YQ, this.stillImage = void 0, this.stillShown = !1, this.failedStillUrl = null, this.segments = HQ(bb), this.segmentUrls = new dL(Hb), this.segmentUrls.reset(this.segments), this … [truncated]
+           console.warn("Replay still failed to load."), this.failedStillUrl = this.stillImage.getAttribute("src"), this.stillImage.removeAttribute("src"), this.onLoadFailed()
+         })), this.element.appendChild(this.stillImage)
+       }
+       get visible() {
+         return null !== this.shown || this.stillShown
+       }
+       getVideoSizeAt(bb) {
+         var Lb, Qb;
+ ... (5 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1265-L1267` → after: `L1562-L1564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1562-L1564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/333.js#L1562-L1564) · [Before (L1265-L1267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/333.js#L1265-L1267)

```diff
-       canModify(FF, cF, IF) {
-         const KF = this.core.UuF(FF, cF, IF);
-         return this.afterCall(), KF
+       failedAt(bb) {
+         const Lb = SQ(this.segments, bb);
+         return null !== Lb && this.failed.has(Lb.sequence)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1269-L1271` → after: `L1566-L1568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1566-L1568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/333.js#L1566-L1568) · [Before (L1269-L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/333.js#L1269-L1271)

```diff
-       terrainBlocked(FF, cF, IF, KF, sF) {
-         const AF = this.core.ubF(FF, cF, IF, KF, sF);
-         return this.afterCall(), AF
+       replaceSegments(bb, Lb) {
+         for (const Qb of this.slots.values()) this.release(Qb);
+         this.slots.clear(), this.failed.clear(), this.segments = HQ(bb), this.segmentUrls.reset(this.segments), this.still = Lb
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1273-L1275` → after: `L1570-L1590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1570-L1590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/333.js#L1570-L1590) · [Before (L1273-L1275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/333.js#L1273-L1275)

```diff
-       IJ(FF, cF, IF, KF) {
-         const sF = this.core.yQ(FF, cF, IF, KF);
-         return this.afterCall(), sF
+       update(bb) {
+         var Lb, Qb;
+         this.segmentUrls.update(this.segments, bb, this.clock.speed);
+         const Yb = SQ(this.segments, bb),
+           Vb = function(bb, Lb) {
+             const Qb = bb.find((bb => bb.startMs > Lb));
+             return void 0 === Qb ? null : Qb.startMs - Lb <= ("parts" in Qb ? 15e3 : 8e3) ? Qb : null
+           }(this.segments, bb);
+         this.evictExcept([Yb, Vb, null !== (Lb = null === (Qb = this.shown) || void 0 === Qb ? void 0 : Qb.segment) && void 0 !== Lb ? Lb : null]), null !== Vb && this.getSlot(Vb), this.showStill(null === Yb ? function(bb, Lb, Qb) {
+           if (null === Lb) return null;
+           const Yb = bb.at(-1);
+           return void 0 === Yb ? Qb >= Lb.atMs - 1e4 ? Lb : null : Qb >= Yb.endMs && Math.abs(Lb.atMs - Yb.endMs) <= 1e4 ? Lb : null
+         }(this.segments, this.still, bb) : null);
+         const Hb = null === Yb ? null : this.getSlot(Yb);
+         if (null !== Hb) {
+           this.sync(Hb, rQ(Hb.segment, bb)), Hb.video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA && !Hb.video.seeking && this.show(Hb);
+ ... (5 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1277-L1279` → after: `L1592-L1606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1592-L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/333.js#L1592-L1606) · [Before (L1277-L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/333.js#L1277-L1279)

```diff
-       blockData(FF, cF, IF) {
-         const KF = this.core.luF(FF, cF, IF);
-         return this.afterCall(), KF
+       getSyncStats() {
+         const {
+           frames: bb,
+           sumAbsDriftMs: Lb,
+           maxAbsDriftMs: Qb,
+           withinOneFrame: Yb,
+           seeks: Vb
+         } = this.stats;
+         return {
+           frames: bb,
+           meanAbsDriftMs: 0 === bb ? 0 : Lb / bb,
+           maxAbsDriftMs: Qb,
+           withinOneFrame: 0 === bb ? 1 : Yb / bb,
+           seeks: Vb
+         }
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1281-L1283` → after: `L1608-L1615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1608-L1615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/333.js#L1608-L1615) · [Before (L1281-L1283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/333.js#L1281-L1283)

```diff
-       cameraSweep(FF, cF, IF, KF, sF, AF, uF) {
-         const iF = this.core.OuF(FF, cF, IF, KF, sF, AF, uF);
-         return this.afterCall(), iF
+       resetSyncStats() {
+         this.stats = {
+           frames: 0,
+           sumAbsDriftMs: 0,
+           maxAbsDriftMs: 0,
+           withinOneFrame: 0,
+           seeks: 0
+         }
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1285-L1287` → after: `L1617-L1618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1617-L1618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/333.js#L1617-L1618) · [Before (L1285-L1287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/333.js#L1285-L1287)

```diff
-       hasServerTarget(FF) {
-         const cF = this.core.oiF(FF);
-         return this.afterCall(), cF
+       noteClockJump() {
+         this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1289-L1291` → after: `L1620-L1622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1620-L1622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/333.js#L1620-L1622) · [Before (L1289-L1291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/333.js#L1289-L1291)

```diff
-       entityInteractable(FF) {
-         const cF = this.core.IiF(FF);
-         return this.afterCall(), cF
+       destroy() {
+         for (const bb of this.slots.values()) this.release(bb);
+         this.slots.clear(), this.segmentUrls.destroy(), this.element.remove()
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1293-L1295` → after: `L1624-L1674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1624-L1674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/333.js#L1624-L1674) · [Before (L1293-L1295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/333.js#L1293-L1295)

```diff
-       entityCrouching(FF) {
-         const cF = this.core.vuF(FF);
-         return this.afterCall(), cF
+       sync(bb, Lb) {
+         const {
+           video: Qb
+         } = bb;
+         if (Qb.seeking) return;
+         const {
+           playing: Yb,
+           speed: Vb
+         } = this.clock, Hb = Yb && Vb < 16, Sb = function(bb) {
+           let {
+             targetS: Lb,
+             currentS: Qb,
+             playing: Yb,
+             speed: Vb,
+             frameDurationS: Hb
+           } = bb;
+ ... (35 more added lines; see GitHub link above)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1297-L1299` → after: `L1676-L1701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1676-L1701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/333.js#L1676-L1701) · [Before (L1297-L1299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/333.js#L1297-L1299)

```diff
-       entityDrawn(FF) {
-         const cF = this.core.FiF(FF);
-         return this.afterCall(), cF
+       getSlot(bb) {
+         const Lb = this.slots.get(bb.sequence);
+         if (void 0 !== Lb) return Lb;
+         const Qb = "parts" in bb ? this.blobs.get(bb.sequence, bb.parts) : null,
+           Yb = null === Qb ? this.segmentUrls.get(bb.sequence) : null;
+         if ("pending" === Yb) return null;
+         if ("failed" === Yb) return this.failed.has(bb.sequence) || (console.error(`Replay video segment ${bb.sequence} has no URLs to load.`), this.markFailed(bb)), null;
+         const Vb = document.createElement("video");
+         Vb.className = "brv-video", Vb.muted = !0, Vb.playsInline = !0, Vb.preload = "auto", Vb.disablePictureInPicture = !0;
+         const Hb = {
+           segment: bb,
+           video: Vb,
+           seekStartedWallMs: null,
+           objectUrl: null,
+           abort: new AbortController
+         };
+ ... (10 more added lines; see GitHub link above)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1301-L1303` → after: `L1703-L1708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1703-L1708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/333.js#L1703-L1708) · [Before (L1301-L1303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/333.js#L1301-L1303)

```diff
-       predictServerPosition(FF, cF, IF, KF) {
-         const sF = this.core.eiF(FF, cF, IF, KF);
-         return this.afterCall(), sF
+       loadParts(bb, Lb) {
+         this.blobs.load(bb.segment.sequence, Lb, bb.abort.signal).then((Lb => {
+           if (this.slots.get(bb.segment.sequence) === bb) return null === Lb ? (console.error(`Replay video segment ${bb.segment.sequence} has no playable parts.`), void this.markFailed(bb.segment)) : void this.playBlob(bb, Lb)
+         }), (Lb => {
+           this.slots.get(bb.segment.sequence) === bb && (console.error(`Replay video segment ${bb.segment.sequence} failed to load.`, Lb), this.markFailed(bb.segment))
+         }))
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1305-L1307` → after: `L1710-L1711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1710-L1711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/333.js#L1710-L1711) · [Before (L1305-L1307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/333.js#L1305-L1307)

```diff
-       setOtherEntitySetting(FF, cF, IF) {
-         const KF = this.core.NiF(FF, cF, IF);
-         return this.afterCall(), KF
+       playBlob(bb, Lb) {
+         bb.objectUrl = URL.createObjectURL(Lb), bb.video.src = bb.objectUrl
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1309-L1311` → after: `L1713-L1714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1713-L1714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/333.js#L1713-L1714) · [Before (L1309-L1311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/333.js#L1309-L1311)

```diff
-       entityInfoBatch(FF) {
-         const cF = this.core.ciF(FF);
-         return this.afterCall(), cF
+       markFailed(bb) {
+         this.failed.add(bb.sequence), this.onLoadFailed()
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1313-L1315` → after: `L1716-L1720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1716-L1720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/333.js#L1716-L1720) · [Before (L1313-L1315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/333.js#L1313-L1315)

```diff
-       entityName(FF) {
-         const cF = this.core.KiF(FF);
-         return this.afterCall(), cF
+       showStill(bb) {
+         const Lb = null !== bb && bb.url !== this.failedStillUrl ? bb : null;
+         null !== Lb && this.stillImage.getAttribute("src") !== Lb.url && (this.stillImage.src = Lb.url);
+         const Qb = null !== Lb && this.stillImage.complete && this.stillImage.naturalWidth > 0;
+         Qb !== this.stillShown && (this.stillImage.classList.toggle("brv-still-shown", Qb), this.stillShown = Qb)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1317-L1319` → after: `L1722-L1724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1722-L1724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/333.js#L1722-L1724) · [Before (L1317-L1319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/333.js#L1317-L1319)

```diff
-       hasEffect(FF, cF) {
-         const IF = this.core.biF(FF, cF);
-         return this.afterCall(), IF
+       show(bb) {
+         var Lb;
+         this.shown !== bb && (null === (Lb = this.shown) || void 0 === Lb || Lb.video.classList.remove("brv-video-shown"), null === bb || void 0 === bb || bb.video.classList.add("brv-video-shown"), this.shown = bb)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1321-L1323` → after: `L1726-L1795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1726-L1795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/333.js#L1726-L1795) · [Before (L1321-L1323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/333.js#L1321-L1323)

```diff
-       scratchPtr() {
-         const FF = this.core.HiF();
-         return this.afterCall(), FF
+       evictExcept(bb) {
+         for (const [Lb, Qb] of this.slots) bb.includes(Qb.segment) || (this.release(Qb), this.slots.delete(Lb))
+       }
+       release(bb) {
+         this.shown === bb && (this.shown = null), bb.abort.abort(), bb.video.pause(), bb.video.removeAttribute("src"), bb.video.load(), bb.video.remove(), null !== bb.objectUrl && URL.revokeObjectURL(bb.objectUrl)
+       }
+       watchFrames(bb) {
+         const {
+           video: Lb
+         } = bb;
+         if ("function" !== typeof Lb.requestVideoFrameCallback) return;
+         const Qb = (Yb, Vb) => {
+           if (!this.slots.has(bb.segment.sequence)) return;
+           const Hb = Lb.ownerDocument.defaultView,
+             Sb = null === Hb ? 0 : Hb.performance.timeOrigin - performance.timeOrigin,
+             rb = rQ(bb.segment, this.clock.timeAtWall(Vb.expectedDisplayTime + Sb)),
+ ... (54 more added lines; see GitHub link above)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1325-L1327` → after: `L1797-L1798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1797-L1798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/333.js#L1797-L1798) · [Before (L1325-L1327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/333.js#L1325-L1327)

```diff
-       invSwap(FF, cF) {
-         const IF = this.core.ziF(FF, cF);
-         return this.afterCall(), IF
+       get markers() {
+         return this.annotations.markers
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1329-L1331` → after: `L1800-L1801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1800-L1801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/333.js#L1800-L1801) · [Before (L1329-L1331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/333.js#L1329-L1331)

```diff
-       invMove(FF, cF, IF) {
-         const KF = this.core.kiF(FF, cF, IF);
-         return this.afterCall(), KF
+       get inactiveRanges() {
+         return this.annotations.inactiveRanges
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1333-L1335` → after: `L1803-L1804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1803-L1804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/333.js#L1803-L1804) · [Before (L1333-L1335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/333.js#L1333-L1335)

```diff
-       invQuickMove(FF, cF, IF, KF) {
-         const sF = this.core.QiF(FF, cF, IF, KF);
-         return this.afterCall(), sF
+       get videoGaps() {
+         return this.annotations.videoGaps
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1337-L1339` → after: `L1806-L1807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1806-L1807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/333.js#L1806-L1807) · [Before (L1337-L1339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/333.js#L1337-L1339)

```diff
-       invRemove(FF, cF, IF) {
-         const KF = this.core.YiF(FF, cF, IF);
-         return this.afterCall(), KF
+       get frames() {
+         return this.annotations.frames
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1341-L1343` → after: `L1809-L1810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1809-L1810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/333.js#L1809-L1810) · [Before (L1341-L1343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/333.js#L1341-L1343)

```diff
-       invEnchant(FF, cF, IF, KF, sF) {
-         const AF = this.core.GiF(FF, cF, IF, KF, sF);
-         return this.afterCall(), AF
+       get input() {
+         return this.annotations.input
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1345-L1347` → after: `L1812-L1815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1812-L1815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/333.js#L1812-L1815) · [Before (L1345-L1347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/333.js#L1345-L1347)

```diff
-       craft(FF, cF, IF) {
-         const KF = this.core.craft(FF, cF, IF);
-         return this.afterCall(), KF
+       subscribe(bb) {
+         return this.listeners.add(bb), bb(this.getState()), () => {
+           this.listeners.delete(bb)
+         }
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1349-L1351` → after: `L1817-L1828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1817-L1828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/333.js#L1817-L1828) · [Before (L1349-L1351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/333.js#L1349-L1351)

```diff
-       salvage(FF, cF, IF) {
-         const KF = this.core.salvage(FF, cF, IF);
-         return this.afterCall(), KF
+       getState() {
+         const bb = this.clock.timeMs();
+         return {
+           positionMs: this.timeline.toPosition(bb),
+           durationMs: this.timeline.durationMs,
+           playing: this.clock.playing,
+           speed: this.clock.speed,
+           skipInactive: this.skipInactive,
+           ended: this.ended,
+           notice: this.getNotice(bb),
+           telemetryChunksLoaded: this.annotations.telemetryChunksLoaded
+         }
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1353-L1355` → after: `L1830-L1831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1830-L1831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/333.js#L1830-L1831) · [Before (L1353-L1355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/333.js#L1353-L1355)

```diff
-       selectSlot(FF) {
-         const cF = this.core.OiF(FF);
-         return this.afterCall(), cF
+       getPositionMs() {
+         return this.timeline.toPosition(this.clock.timeMs())
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1357-L1359` → after: `L1833-L1834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1833-L1834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/333.js#L1833-L1834) · [Before (L1357-L1359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/333.js#L1357-L1359)

```diff
-       closeChest() {
-         const FF = this.core.huF();
-         return this.afterCall(), FF
+       getSyncStats() {
+         return this.videoLayer.getSyncStats()
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1361-L1363` → after: `L1836-L1837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1836-L1837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/333.js#L1836-L1837) · [Before (L1361-L1363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/333.js#L1361-L1363)

```diff
-       itemAttributesBatch(FF) {
-         const cF = this.core.BiF(FF);
-         return this.afterCall(), cF
+       resetSyncStats() {
+         this.videoLayer.resetSyncStats()
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1365-L1367` → after: `L1839-L1840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1839-L1840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/333.js#L1839-L1840) · [Before (L1365-L1367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/333.js#L1365-L1367)

```diff
-       itemNames() {
-         const FF = this.core.iH();
-         return this.afterCall(), FF
+       play() {
+         this.ended && this.seekToTime(this.timeline.startMs), this.clock.play(), this.syncDom(), this.emit()
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1369-L1371` → after: `L1842-L1843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1842-L1843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/333.js#L1842-L1843) · [Before (L1369-L1371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/333.js#L1369-L1371)

```diff
-       blockProps() {
-         const FF = this.core.HuF();
-         return this.afterCall(), FF
+       pause() {
+         this.clock.pause(), this.syncDom(), this.emit()
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1373-L1375` → after: `L1845-L1846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1845-L1846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/333.js#L1845-L1846) · [Before (L1373-L1375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/333.js#L1373-L1375)

```diff
-       itemProps() {
-         const FF = this.core.JiF();
-         return this.afterCall(), FF
+       togglePlay() {
+         this.clock.playing ? this.pause() : this.play()
```
