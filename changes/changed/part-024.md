# Changed — Bundle Modifications Report (Part 024 / 099)

- **Updated at**: `2026-12-24T01:04 JST`
- **Part**: `24 / 99` (**301** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 023](part-023.md) · [Part 025 →](part-025.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/172.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/172.js` (37 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049)

#### 7. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L183-L190` → after: `L35-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L35-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/172.js#L35-L36) · [Before (L183-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/172.js#L183-L190)

```diff
-     function Wk(kk, mk, Gk) {
-       const Qk = JSON.stringify(mk),
-         {
-           promptMethod: hk,
-           callback: ck,
-           idParam: xk
-         } = Nk[kk];
-       return [`// ${Gk.prompt}`, `// ${hk}(playerId, ${Qk})`, "", ck, `\tif (${xk} === ${Qk}) {`, `\t\t// ${Gk.grant}`, "\t}", "}"].join("\n")
+     function dV() {
+       for (const VV of IV) VV()
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L194-L219` → after: `L40-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L40-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/172.js#L40-L42) · [Before (L194-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/172.js#L194-L219)

```diff
-       let {
-         kind: mk,
-         sku: Gk
-       } = kk;
-       const {
-         t: Qk
-       } = (0, ck.F)();
-       return (0, vk.jsxs)(vk.Fragment, {
-         children: [(0, vk.jsx)(tk, {
-           code: Wk(mk, Gk, {
-             prompt: Qk(`creatorMonetise:codePrompt_${mk}`),
-             grant: Qk(`creatorMonetise:codeGrant_${mk}`)
-           })
-         }), (0, vk.jsxs)("a", {
-           className: "StudioMonetiseLink StudioMonetiseArrowLink",
-           href: Bk.h,
- ... (10 more removed lines; see GitHub link above)
+       return IV.add(VV), () => {
+         IV.delete(VV)
+       }
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L221-L222` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/172.js#L44) · [Before (L221-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/172.js#L221-L222)

```diff
-     var zk = Gk(9957),
-       Ak = Gk(9954);
+     let MV = null;
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L225-L357` → after: `L47-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L47-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/172.js#L47-L86) · [Before (L225-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/172.js#L225-L357)

```diff
-       let {
-         kind: mk,
-         product: Gk,
-         statusAction: hk,
-         form: xk,
-         assets: Jk,
-         skuFollowsName: dk,
-         iconFollowsName: jk,
-         showCode: Mk,
-         problemOf: nk,
-         update: ek,
-         showProblem: Uk,
-         onSkuTyped: gk,
-         onPickIcon: lk
-       } = kk;
-       const {
- ... (117 more removed lines; see GitHub link above)
+       MV = VV
+     }
+ 
+     function jV() {
+       null !== MV ? MV() : console.warn("Chat button tapped with no chat box mounted")
+     }
+ 
+     function RV() {
+       let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
+       return iV || (0, kV.isTextEntry)(VV)
+     }
+   },
+   12846: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => fV,
+       f: () => lV
+ ... (24 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L361-L391` → after: `L90-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L90-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/172.js#L90-L128) · [Before (L361-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/172.js#L361-L391)

```diff
-       let {
-         kind: mk,
-         price: Gk,
-         locked: Qk,
-         problem: hk,
-         onChange: xk,
-         onBlur: Hk
-       } = kk;
-       const {
-         t: Jk
-       } = (0, ck.F)();
-       return (0, vk.jsx)(Ek.f, {
-         label: Jk(`creatorMonetise:priceLabel_${mk}`),
-         caption: Jk(Qk ? "creatorMonetise:membershipPriceLocked" : `creatorMonetise:priceHint_${mk}`, wk.g),
-         problem: hk,
-         children: (0, vk.jsxs)("div", {
- ... (15 more removed lines; see GitHub link above)
+       iV.push(VV)
+     }
+   },
+   42831: (VV, GV, FV) => {
+     FV.d(GV, {
+       e: () => kV
+     });
+     class kV {
+       constructor(VV) {
+         this.events = VV, this.recent = [], this.episode = null, this.sampleSum = 0, this.sampleCount = 0, this.minWindowAvg = null
+       }
+       addSample(VV, GV) {
+         if (null === VV) return this.recent.length = 0, void this.endEpisode(GV);
+         if (this.sampleSum += VV, this.sampleCount++, this.recent.push(VV), this.recent.length > 5 && this.recent.shift(), null !== this.episode && (this.episode.minFps = Math.min(this.episode.minFps, VV), this.episode.sum += VV, this.episode.count++), this.recent.length < 5) ret … [truncated]
+         const FV = function(VV) {
+           let GV = 0;
+ ... (23 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L393` → after: `L130-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L130-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/172.js#L130-L136) · [Before (L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/172.js#L393)

```diff
-       })
+       }
+       getTags() {
+         return null === this.minWindowAvg ? null : {
+           fps_min_bucket: iV(this.minWindowAvg),
+           fps_avg_bucket: iV(this.sampleSum / this.sampleCount)
+         }
+       }
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L400-L415` → after: `L140-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L140-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/172.js#L140-L216) · [Before (L400-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/172.js#L400-L415)

```diff
-       let {
-         kind: mk,
-         game: Gk,
-         product: hk,
-         assets: xk,
-         onSaved: Hk,
-         close: Jk
-       } = kk;
-       const {
-         t: dk
-       } = (0, ck.F)(), {
-         userContext: jk
-       } = (0, lk.b)(), Mk = null === hk, [nk, ek] = (0, Qk.useState)((() => null === hk ? (0, wk.x)(mk) : (0, wk.d)(hk))), [Xk, Uk] = (0, Qk.useState)(new Set), [qk, Ck] = (0, Qk.useState)(!1), [Rk, Pk] = (0, Qk.useState)(!1), [Lk, ik] = (0, Qk.useState)(!1), [Ik, Sk] = (0, Qk.us … [truncated]
-       (0, Qk.useEffect)((() => {
-         if (Mk) return (0, pk.h)((() => {
-           (0, Tk.g)()
+       return VV < 15 ? "<15" : VV < 30 ? "15-30" : VV < 50 ? "30-50" : "50+"
+     }
+ 
+     function lV(VV) {
+       return Math.round(10 * VV) / 10
+     }
+   },
+   42793: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => iV
+     });
+     var kV = FV(1742);
+ 
+     function iV(VV) {
+       if ("error" === VV.type) {
+         const {
+ ... (61 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L417-L500` → after: `L218-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L218-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/172.js#L218-L244) · [Before (L417-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/172.js#L417-L500)

```diff
-       }), [Mk]);
-       const Ok = (0, wk.i)(mk, nk, Mk ? Gk.products : null),
-         Kk = Object.keys(Ok).length > 0,
-         bk = (0, wk.v)(hk, nk),
-         tk = kk => {
-           Yk(null), ek((mk => ({
-             ...mk,
-             ...kk
-           })))
-         },
-         Bk = kk => {
-           Hk(kk), Jk()
-         },
-         Nk = kk => {
-           Dk(!0), Yk(null), (0, sk.l)(jk, {
-             schematicId: Gk.schematicId,
- ... (68 more removed lines; see GitHub link above)
+       }
+       onKey(VV) {
+         return TV(this.keyListeners, VV)
+       }
+       onUnboundKey(VV) {
+         return this.onKey(((GV, FV, kV, iV, lV, fV) => {
+           FV && iV && !kV && VV(GV, fV)
+         }))
+       }
+       onActions(VV) {
+         return TV(this.actionsListeners, VV)
+       }
+       onPointerLock(VV) {
+         return TV(this.pointerLockListeners, VV)
+       }
+       getActionBits() {
+ ... (11 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L502-L512` → after: `L246-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L246-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/172.js#L246-L262) · [Before (L502-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/172.js#L502-L512)

```diff
-       }) : (0, vk.jsxs)(gk.i, {
-         close: Jk,
-         className: "CreatorProductEditor",
-         title: Rk ? "creatorMonetise:iconTitle" : km,
-         padStartsOn: "content",
-         confirm: Rk ? void 0 : {
-           text: "creatorMonetise:sendForReview",
-           disabled: bk || uk,
-           loading: uk,
-           onClick: () => {
-             Kk ? Uk(new Set(Object.keys(Ok))) : Nk((0, wk.l)(nk))
+         return !1
+       }
+       listen(VV, GV) {
+         this.doc = GV, this.typingTarget = GV.activeElement, this.typing = this.source.isTyping(GV.activeElement), this.pointerLocked = null !== GV.pointerLockElement;
+         const FV = {
+           capture: !0,
+           passive: !0
+         };
+         VV.addEventListener("keydown", (VV => {
+           this.updateTyping(AV(VV)), VV.isComposing || this.typing || this.keyDown(VV.code, VV.altKey || VV.ctrlKey || VV.metaKey)
+         }), FV), VV.addEventListener("keyup", (VV => {
+           this.typing || ("MetaLeft" === VV.code || "MetaRight" === VV.code ? this.releaseAll() : this.keyUp((0, gV.d)(VV.code)))
+         }), FV);
+         const kV = VV => {
+           if ("pointerdown" === VV.type ? this.pointersDown.set(VV.pointerId, this.source.now()) : "pointerup" === VV.type && this.pointersDown.delete(VV.pointerId), "mouse" === VV.pointerType && VV.isTrusted) {
+             const GV = ("pointerdown" === VV.type || 0 !== this.gameButtons) && this.source.isOnGame(AV(VV));
+ ... (1 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L514-L518` → after: `L264-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L264-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/172.js#L264-L280) · [Before (L514-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/172.js#L514-L518)

```diff
-         },
-         cancel: Rk ? {
-           text: "general:back",
-           onClick: () => {
-             Pk(!1)
+         };
+         VV.addEventListener("pointerdown", kV, FV), VV.addEventListener("pointermove", kV, FV), VV.addEventListener("pointerup", kV, FV), VV.addEventListener("pointercancel", (VV => {
+           this.pointersDown.delete(VV.pointerId)
+         }), FV), VV.addEventListener("focusin", (VV => {
+           this.updateTyping(AV(VV))
+         }), FV), VV.addEventListener("focusout", (VV => {
+           this.updateTyping(VV.relatedTarget)
+         }), FV), VV.addEventListener("blur", (GV => {
+           GV.target === VV && this.releaseAll()
+         }), FV), GV.addEventListener("visibilitychange", (() => {
+           GV.hidden && this.releaseAll()
+         })), GV.addEventListener("pointerlockchange", (() => {
+           const VV = null !== GV.pointerLockElement;
+           if (VV !== this.pointerLocked) {
+             this.pointerLocked = VV;
+             const GV = this.source.now();
+ ... (1 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L520-L531` → after: `L282-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L282-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/172.js#L282-L348) · [Before (L520-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/172.js#L520-L531)

```diff
-         } : {
-           text: "general:cancel",
-           onClick: Jk
-         },
-         footer: Ak,
-         children: [Rk && (0, vk.jsx)(ak, {
-           picked: nk.icon,
-           assets: xk,
-           onPick: kk => {
-             tk({
-               icon: kk
-             }), ik(!0), Pk(!1)
+         }))
+       }
+       keyDown(VV, GV) {
+         const FV = (0, gV.d)(VV);
+         if (0 === this.held[FV]) {
+           const VV = this.source.now();
+           this.press(FV, GV, VV) && this.updateActionBits(VV)
+         }
+       }
+       keyUp(VV) {
+         const GV = this.source.now();
+         this.release(VV, GV) && this.updateActionBits(GV)
+       }
+       setMouseButtons(VV, GV, FV) {
+         const kV = VV ^ this.mouseButtons;
+         if (0 === kV) return;
+ ... (51 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L533-L555` → after: `L350-L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L350-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/172.js#L350-L373) · [Before (L533-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/172.js#L533-L555)

```diff
-         }), !Rk && (0, vk.jsx)(yk, {
-           kind: mk,
-           product: hk,
-           statusAction: Fk,
-           form: nk,
-           assets: xk,
-           skuFollowsName: Mk && !qk,
-           iconFollowsName: Mk && !Lk,
-           showCode: void 0 === Ok.sku,
-           problemOf: kk => {
-             if ((null === Ek || void 0 === Ek ? void 0 : Ek.field) === kk) return dk(Ek.key, wk.g);
-             const mk = Xk.has(kk) ? Ok[kk] : void 0;
-             return void 0 === mk ? null : dk(mk, wk.g)
-           },
-           update: tk,
-           showProblem: kk => {
- ... (7 more removed lines; see GitHub link above)
+         }
+         if (GV !== this.actionBits) {
+           this.actionBits = GV, this.lastRecordMs = Math.max(this.lastRecordMs, VV);
+           for (const FV of this.actionsListeners) FV(GV, VV)
+         }
+       }
+       getKeyTable() {
+         return this.keyTable ??= function(VV, GV) {
+           const FV = new Uint8Array(gV.b.length),
+             kV = new Uint16Array(gV.b.length);
+           FV[0] = 1;
+           for (const iV of oV) FV[(0, gV.d)(iV)] = 1;
+           for (const [iV, lV] of Object.entries(VV)) {
+             if (GV.has(iV)) continue;
+             const VV = OV[iV],
+               fV = void 0 === VV ? 0 : (0, gV.k)(VV);
+ ... (8 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L557-L558` → after: `L375-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L375-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/172.js#L375-L387) · [Before (L557-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/172.js#L557-L558)

```diff
-         })]
-       })
+         }(this.source.getBindings(), this.source.ignoredActions), this.keyTable
+       }
+       updateTyping(VV) {
+         this.typingTarget = VV, this.setTyping(this.source.isTyping(VV))
+       }
+       setTyping(VV) {
+         VV && !this.typing ? (this.typing = !0, this.releaseAll()) : !VV && this.typing && this.playStateChanged(), this.typing = VV
+       }
+       emit(VV, GV, FV, kV, iV, lV) {
+         const fV = gV.b[VV];
+         this.lastRecordMs = Math.max(this.lastRecordMs, lV);
+         for (const KV of this.keyListeners) KV(fV, GV, FV, kV, iV, lV)
+       }
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L564-L589` → after: `L391-L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L391-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/172.js#L391-L392) · [Before (L564-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/172.js#L564-L589)

```diff
-       let {
-         rD: mk
-       } = kk;
-       const {
-         t: Gk
-       } = (0, ck.F)();
-       return (0, vk.jsxs)(Uk.c, {
-         level: 2,
-         surface: "card",
-         className: "CreatorProductEmpty",
-         children: [(0, vk.jsx)("ol", {
-           className: "CreatorProductEmptySteps",
-           children: Gm.map(((kk, mk) => (0, vk.jsxs)("li", {
-             children: [(0, vk.jsx)("span", {
-               className: "CreatorProductEmptyStepNumber",
-               children: mk + 1
- ... (10 more removed lines; see GitHub link above)
+       var GV;
+       return null !== (GV = VV.composedPath()[0]) && void 0 !== GV ? GV : VV.target
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L592` → after: `L395-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L395-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/172.js#L395-L404) · [Before (L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/172.js#L592)

```diff
-     function hm(kk) {
+     function TV(VV, GV) {
+       return VV.push(GV), () => {
+         const FV = VV.indexOf(GV); - 1 !== FV && VV.splice(FV, 1)
+       }
+     }
+     const cV = "replayInput",
+       pV = new Set([...jV.F, ...jV.k].filter((VV => "replayViewerOpen" !== VV && "toggleFreeCam" !== VV)));
+     let aV = null;
+ 
+     function BV() {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L594-L671` → after: `L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/172.js#L406) · [Before (L594-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/172.js#L594-L671)

```diff
-       let {
-         kind: Gk,
-         game: hk,
-         countBySku: xk,
-         assets: Jk,
-         canEdit: dk,
-         isDeveloper: jk,
-         onProduct: Mk,
-         onDeleted: nk
-       } = kk;
-       const {
-         t: ek
-       } = (0, ck.F)(), [Uk, gk] = (0, Qk.useState)(void 0), lk = (0, Qk.useMemo)((() => (0, rk.D)(hk.products.filter((kk => kk.kind === Gk)))), [hk.products, Gk]), pk = lk.filter((kk => "approved" === kk.status || "pendingReview" === kk.status)).length >= Xk.h[Gk], qk = dk && "pr … [truncated]
-         gk(kk)
-       }), []), Rk = (0, Qk.useCallback)((() => {
-         gk(null)
- ... (62 more removed lines; see GitHub link above)
+       return (null !== (VV = iV.b.get("customButtons")) && void 0 !== VV ? VV : []).filter(dV.f).map((VV => VV.keycode))
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L673-L692` → after: `L408-L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L408-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/172.js#L408-L416) · [Before (L673-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/172.js#L673-L692)

```diff
-     var cm = Gk(439),
-       xm = Gk(4204),
-       Hm = Gk(9672);
-     const Jm = [{
-         id: "superGems",
-         icon: (0, vk.jsx)(xm.g, {}),
-         lead: !0
-       }, {
-         id: "members",
-         icon: (0, vk.jsx)(Hk.c, {
-           name: "user-group"
-         })
-       }, {
-         id: "coresDelegated",
-         icon: (0, vk.jsx)(xm.e, {})
-       }],
- ... (4 more removed lines; see GitHub link above)
+ 
+     function mV() {
+       return null === aV && "0" !== String(RV.j.getItem(cV)) && (aV = new qV({
+         isInPlay: () => "inGame" === kV.e.get("gameState") && !(0, KV.n)() && !(0, lV.e)() && !(0, LV.d)(),
+         isTyping: IV.h,
+         getBindings: () => ({
+           ...jV.y,
+           customButtons: BV(),
+           pageKeys: (0, yV.g)()
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L694-L695` → after: `L418-L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L418-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/172.js#L418-L442) · [Before (L694-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/172.js#L694-L695)

```diff
-         lead: !0
-       }, ...Hm.f];
+         ignoredActions: pV,
+         onBindingsChanged: VV => {
+           fV.i.subscribe("customBindingsChanged", VV), iV.b.subscribe("customButtons", VV), iV.b.subscribeReset(VV), (0, yV.i)(VV)
+         },
+         onPlayStateChanged: VV => {
+           (0, IV.m)(VV), (0, lV.i)(VV), (0, KV.B)(VV), fV.i.subscribe("appManagerUpdated|gameState", VV)
+         },
+         isOnGame: VV => VV instanceof Element && (0, XV.p)(VV) && !(0, MV.j)(VV),
+         now: eV.e
+       }), aV.listen(window, document)), aV
+     }
+   },
+   42226: (VV, GV, FV) => {
+     FV.d(GV, {
+       e: () => fV,
+       g: () => RV,
+ ... (9 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L698-L718` → after: `L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/172.js#L445) · [Before (L698-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/172.js#L698-L718)

```diff
-       let {
-         label: mk,
-         icon: Gk,
-         value: Qk,
-         lead: hk
-       } = kk;
-       return (0, vk.jsxs)(Uk.c, {
-         level: 2,
-         surface: "card",
-         as: "li",
-         className: Ck()("StudioMonetiseSalesStat", {
-           StudioMonetiseSalesStatLead: hk
-         }),
-         children: [(0, vk.jsxs)("span", {
-           className: "StudioMonetiseSalesStatLabel",
-           children: [Gk, mk]
- ... (5 more removed lines; see GitHub link above)
+       return VV instanceof Element && VV.hasAttribute(lV)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L722-L783` → after: `L450-L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L450-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/172.js#L450-L458) · [Before (L722-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/172.js#L722-L783)

```diff
-       let {
-         state: mk,
-         hasApproved: Gk,
-         earnings: Qk
-       } = kk;
-       const {
-         t: hk
-       } = (0, ck.F)(), xk = "loaded" === mk.status && (mk.data.superGems > 0 || mk.data.bySku.length > 0);
-       return Gk || xk || "error" === mk.status ? (0, vk.jsxs)("section", {
-         className: "StudioMonetiseSection StudioMonetiseSales",
-         children: [(0, vk.jsxs)("h2", {
-           className: "StudioMonetiseSectionTitle",
-           children: [(0, vk.jsx)(Hk.c, {
-             name: "coins"
-           }), hk("creatorMonetise:salesTitle")]
-         }), (0, vk.jsx)("ul", {
- ... (46 more removed lines; see GitHub link above)
+       yV = VV
+     }
+ 
+     function dV() {
+       const VV = document.createElement("div"),
+         {
+           style: GV
+         } = VV;
+       return GV.position = "absolute", GV.left = "0", GV.right = "0", GV.pointerEvents = "none", VV
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L788-L818` → after: `L462-L463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L462-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/172.js#L462-L463) · [Before (L788-L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/172.js#L788-L818)

```diff
-       let {
-         status: mk
-       } = kk;
-       const {
-         t: Gk
-       } = (0, ck.F)(), [xk, Jk] = (0, Qk.useState)(!1), dk = (0, ek.o)(mk, !0).canAccept && hk.e, nk = (0, vk.jsxs)(vk.Fragment, {
-         children: [(0, vk.jsx)(Hk.c, {
-           name: ek.n.icon
-         }), Gk(ek.n.labelKey)]
-       });
-       return (0, vk.jsxs)("div", {
-         className: "StudioGameMonetiseEnable",
-         children: [(0, vk.jsx)("p", {
-           children: Gk(null !== mk.agreement ? "creatorMonetise:reacceptLine" : ek.n.lineKey)
-         }), dk && (0, vk.jsx)(Zk.k, {
-           onClick: () => {
- ... (15 more removed lines; see GitHub link above)
+       const GV = dV();
+       return GV.style[VV] = "0", GV.style.height = 100 * kV.b + "%", GV.style.background = "#000000", GV.style.pointerEvents = "auto", MV(GV), GV
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L822-L892` → after: `L467-L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L467-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/172.js#L467-L565) · [Before (L822-L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/172.js#L822-L892)

```diff
-       let {
-         schematicId: mk,
-         gameName: Gk,
-         published: hk,
-         earnings: dk,
-         isOwner: Zk,
-         isDeveloper: jk
-       } = kk;
-       const {
-         t: Mk
-       } = (0, ck.F)(), {
-         state: nk,
-         onProduct: ek,
-         onDeleted: Xk
-       } = (0, sk.m)(mk), Uk = (0, sk.s)(mk), gk = (0, Qk.useMemo)((() => "loaded" === Uk.status ? new Map(Uk.data.bySku.map((kk => {
-         let {
- ... (55 more removed lines; see GitHub link above)
+       VV.setAttribute(lV, "");
+       const GV = ["touchstart", "touchmove", "touchend", "touchcancel"];
+       VV.addEventListener("mousedown", jV), VV.addEventListener("contextmenu", LV);
+       for (const FV of GV) VV.addEventListener(FV, LV);
+       return () => {
+         VV.removeAttribute(lV), VV.removeEventListener("mousedown", jV), VV.removeEventListener("contextmenu", LV);
+         for (const FV of GV) VV.removeEventListener(FV, LV)
+       }
+     }
+ 
+     function LV(VV) {
+       VV.preventDefault(), VV.stopPropagation()
+     }
+ 
+     function jV(VV) {
+       LV(VV);
+ ... (83 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L896-L908` → after: `L569-L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L569-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/172.js#L569-L645) · [Before (L896-L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/172.js#L896-L908)

```diff
-       let {
-         ownerDbId: mk
-       } = kk;
-       const {
-         t: Gk
-       } = (0, ck.F)();
-       return (0, vk.jsxs)(dk.LinkPreserveSearch, {
-         className: "StudioMonetiseLink StudioMonetiseArrowLink",
-         to: (0, Bk.c)(mk),
-         children: [Gk("creatorMonetise:creatorDashboard"), (0, vk.jsx)(Hk.c, {
-           name: "arrow-right"
-         })]
-       })
+       var GV;
+       return kV.set(VV, (null !== (GV = kV.get(VV)) && void 0 !== GV ? GV : 0) + 1), lV(), () => {
+         const GV = kV.get(VV) - 1;
+         0 === GV ? kV.delete(VV) : kV.set(VV, GV), lV()
+       }
+     }
+ 
+     function KV() {
+       return [...kV.keys()]
+     }
+ 
+     function yV(VV) {
+       iV.push(VV)
+     }
+   },
+   42815: (VV, GV, FV) => {
+ ... (61 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L912-L945` → after: `L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/172.js#L658) · [Before (L912-L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/172.js#L912-L945)

```diff
-       let {
-         isDeveloper: mk,
-         ...Gk
-       } = kk;
-       const {
-         t: Qk
-       } = (0, ck.F)(), hk = (0, ek.r)(void 0, {
-         refresh: !0
-       });
-       if ("loading" === hk.kind) return (0, vk.jsx)("div", {
-         className: "StudioPageLoader",
-         children: (0, vk.jsx)(Jk.b, {})
-       });
-       if ("error" === hk.kind) return (0, vk.jsx)("div", {
-         className: "StudioPageMessage",
-         children: Qk("creatorMonetise:failedToLoad")
- ... (18 more removed lines; see GitHub link above)
+       return (VV / iV).toFixed(1)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L949-L964` → after: `L676-L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L676-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/172.js#L676-L680) · [Before (L949-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/172.js#L949-L964)

```diff
-       let {
-         isOwner: mk,
-         isDeveloper: Gk,
-         ...Qk
-       } = kk;
-       return (0, vk.jsxs)("div", {
-         className: "StudioMonetise StudioGameMonetise",
-         children: [mk && (0, vk.jsx)(Um, {
-           ...Qk,
-           isDeveloper: Gk
-         }), !mk && (0, vk.jsx)(em, {
-           ...Qk,
-           isOwner: !1,
-           isDeveloper: Gk
-         })]
-       })
+       return void 0 === VV ? -1 : iV.indexOf(VV)
+     }
+ 
+     function yV(VV, GV) {
+       return KV(GV) > KV(VV) ? GV : VV
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L967` → after: `L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/172.js#L683) · [Before (L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/172.js#L967)

```diff
-   9672: (kk, mk, Gk) => {
+   9696: (VV, GV, FV) => {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L970-L971` → after: `L687-L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L687-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/172.js#L687-L688) · [Before (L970-L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/172.js#L970-L971)

```diff
-       f: () => Zk,
-       g: () => dk
+       h: () => KV,
+       k: () => IV
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L973-L978` → after: `L690-L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L690-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/172.js#L690-L703) · [Before (L973-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/172.js#L973-L978)

```diff
-     var Qk = Gk(9661),
-       hk = Gk(434),
-       ck = Gk(1424),
-       xk = Gk(4204),
-       Hk = Gk(1770),
-       Jk = Gk(1322);
+     const kV = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((VV => `Key${VV}`)), ...Array.from({
+         length: 10
+       }, ((VV, GV) => `Digit${GV}`)), ...Array.from({
+         length: 12
+       }, ((VV, GV) => `F${GV+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown … [truncated]
+         length: 10
+       }, ((VV, GV) => `Numpad${GV}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
+       iV = new Map(kV.map(((VV, GV) => [VV, GV])));
+ 
+     function lV(VV) {
+       var GV;
+       return null !== (GV = iV.get(VV)) && void 0 !== GV ? GV : 0
+     }
+     const fV = new Set(["Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal"]);
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L981-L985` → after: `L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/172.js#L706) · [Before (L981-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/172.js#L981-L985)

```diff
-       const mk = (0, Qk.b)(kk);
-       return 0 === mk ? (0, hk.x)(Math.round(kk)) : kk.toLocaleString(void 0, {
-         minimumFractionDigits: mk,
-         maximumFractionDigits: mk
-       })
+       return /^Key[A-Z]$/.test(VV) ? "letter" : /^(Digit|Numpad)\d$/.test(VV) ? "digit" : fV.has(VV) ? "symbol" : null
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L987-L993` → after: `L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/172.js#L708) · [Before (L987-L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/172.js#L987-L993)

```diff
-     const Zk = [{
-       id: "superGems",
-       icon: (0, Jk.jsx)(xk.g, {})
-     }, {
-       id: "memberCores",
-       icon: (0, Jk.jsx)(xk.e, {})
-     }];
+     const yV = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"];
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L996-L1030` → after: `L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/172.js#L711) · [Before (L996-L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/172.js#L996-L1030)

```diff
-       let {
-         earnings: mk
-       } = kk;
-       const {
-         t: Gk
-       } = (0, ck.F)();
-       return null === mk ? (0, Jk.jsx)("td", {
-         children: "-"
-       }) : (0, Jk.jsxs)("td", {
-         className: "StudioLeaderboardEarnings",
-         children: [(0, Jk.jsx)("div", {
-           className: "StudioLeaderboardEarningsTotal",
-           children: dk(mk.total)
-         }), (0, Jk.jsx)("div", {
-           className: "StudioLeaderboardEarningsParts",
-           children: Zk.map((kk => {
- ... (19 more removed lines; see GitHub link above)
+       return 1 << yV.indexOf(VV)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/173.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/173.js` (57 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/173.js#L4)

```diff
-   54944: (kk, mk, Gk) => {
+   43857: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/173.js#L6)

```diff
-       onCreatorPurchaseGameMessage: () => Vm
+       default: () => eG
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L8-L20` → after: `L8-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L8-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L8-L26) · [Before (L8-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/173.js#L8-L20)

```diff
-     var Qk = Gk(2579),
-       hk = Gk(42122),
-       ck = Gk(1757),
-       xk = Gk(1935),
-       Hk = Gk(4915),
-       Jk = Gk(3231),
-       dk = Gk(5684);
-     Gk(4692);
-     var Zk = Gk(1424),
-       jk = Gk(4650),
-       Mk = Gk(4204),
-       nk = Gk(68),
-       ek = Gk(1291),
+     FV(7981), FV(9736), FV(9699);
+     var kV = FV(76),
+       iV = FV(7972),
+       lV = FV(1565),
+       fV = FV(7890),
+       KV = FV(1897),
+       yV = FV(1988),
+       IV = FV(2043),
+       dV = FV(1979),
+       XV = FV(2069),
+       MV = FV(9727),
+       LV = FV(9733),
+       jV = FV(7969),
+       RV = FV(9755),
+       eV = FV(1649),
+       gV = FV(1870),
+ ... (3 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L22-L57` → after: `L28-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L28-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L28-L53) · [Before (L22-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/173.js#L22-L57)

```diff
-       Uk = Gk(1913);
-     class gk {
-       constructor(kk, mk) {
-         this.delayMs = kk, this.now = mk, this.readyAt = null, this.pressStartedAt = null
-       }
-       open() {
-         this.readyAt = this.now() + this.delayMs
-       }
-       isReady() {
-         return null !== this.readyAt && this.now() >= this.readyAt
-       }
-       pressStarted() {
-         this.pressStartedAt = this.now()
-       }
-       takeClick() {
-         const kk = this.pressStartedAt;
- ... (20 more removed lines; see GitHub link above)
+       tV = FV(9775),
+       qV = FV(5086),
+       AV = FV(2351),
+       TV = FV(7231),
+       cV = FV(10010),
+       pV = FV(9767),
+       aV = FV(1444);
+     const BV = 40,
+       mV = (0, kV.memo)((function(VV) {
+         let {
+           name: GV,
+           assets: FV,
+           picked: kV,
+           onPick: iV
+         } = VV;
+         const lV = (0, tV.m)(GV) ? (0, pV.i)(GV) : GV;
+ ... (10 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L59-L66` → after: `L55-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L55-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L55-L60) · [Before (L59-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/173.js#L59-L66)

```diff
-           onKeyDownCapture: mk => {
-             if ("Enter" === mk.key || " " === mk.key) return mk.repeat || !kk.isReady() ? (mk.preventDefault(), void mk.stopPropagation()) : void kk.pressStarted()
-           }
-         }
-       }
-     }
-     var pk = Gk(1322);
-     const qk = 3e3;
+           children: (0, aV.jsx)(cV.c, {
+             name: GV,
+             assets: FV
+           })
+         })
+       }));
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L70-L74` → after: `L64-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L64-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L64-L67) · [Before (L70-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/173.js#L70-L74)

```diff
-         disabled: mk = !1,
-         loading: Gk = !1,
-         onBuy: Qk,
-         analyticsClick: hk,
-         children: ck
+         names: GV,
+         assets: FV,
+         picked: kV,
+         onPick: iV
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L76-L98` → after: `L69-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L69-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L69-L77) · [Before (L76-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/173.js#L76-L98)

```diff
-       const [Hk] = (0, nk.useState)((() => new gk(qk, (() => performance.now())))), {
-         ready: Jk,
-         wrapperProps: dk
-       } = lk(Hk);
-       return (0, pk.jsxs)("div", {
-         className: Xk()("CreatorPurchaseBuy", {
-           CreatorPurchaseBuyFilling: !Jk
-         }),
-         ...dk,
-         children: [(0, pk.jsx)(Uk.k, {
-           disabled: mk,
-           loading: Gk,
-           padDefaultFocus: !0,
-           onClick: () => {
-             Hk.takeClick() && null === document.pointerLockElement && (hk && (0, xk.reportAnalyticsClick)(hk), Qk())
-           },
- ... (7 more removed lines; see GitHub link above)
+       const lV = (0, TV.b)();
+       return (0, aV.jsx)("div", {
+         className: "CreatorProductIconGrid",
+         children: (lV ? GV : GV.slice(0, BV)).map((VV => (0, aV.jsx)(mV, {
+           name: VV,
+           assets: FV,
+           picked: VV === kV,
+           onPick: iV
+         }, VV)))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L114-L115` → after: `L83-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L83-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L83-L85) · [Before (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/173.js#L114-L115)

```diff
-         title: mk,
-         aside: Gk
+         picked: GV,
+         assets: FV,
+         onPick: iV
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L117-L122` → after: `L87-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L87-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L87-L128) · [Before (L117-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/173.js#L117-L122)

```diff
-       return (0, pk.jsxs)(vk.d, {
-         className: "CreatorPurchaseHeader",
-         children: [(0, pk.jsx)("span", {
-           className: "CreatorPurchaseTitle",
-           children: mk
-         }), Gk]
+       const {
+         t: fV
+       } = (0, lV.D)(), [KV, yV] = (0, kV.useState)((() => (0, tV.m)(GV) ? "symbols" : "items")), [IV, dV] = (0, kV.useState)(""), XV = (0, pV.k)(IV), MV = "" !== XV, {
+         shown: LV,
+         total: jV
+       } = (0, kV.useMemo)((() => (0, pV.d)(KV, XV)), [KV, XV]), RV = (0, kV.useMemo)((() => [{
+         value: "items",
+         label: fV("creatorMonetise:iconKind_items")
+       }, {
+         value: "symbols",
+         label: fV("creatorMonetise:iconKind_symbols")
+       }]), [fV]);
+       return (0, aV.jsxs)("div", {
+         className: "CreatorProductIconPicker",
+         children: [(0, aV.jsx)(AV.c, {
+           className: "CreatorProductIconSearch",
+ ... (26 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L128` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L140) · [Before (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/173.js#L128)

```diff
-         kind: mk
+         code: GV
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L132` → after: `L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L144) · [Before (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/173.js#L132)

```diff
-       } = (0, Zk.F)();
+       } = (0, lV.D)(), [iV, fV] = (0, ZV.j)(), yV = (0, kV.useRef)(null), IV = FV(iV ? "general:copied" : "general:copy");
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L134-L138` → after: `L146-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L146-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L146-L165) · [Before (L134-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/173.js#L134-L138)

```diff
-         className: "CreatorPurchaseTestNotice",
-         children: [(0, pk.jsx)("div", {
-           children: Gk("creatorPurchase:testFree")
-         }), "membership" === mk && (0, pk.jsx)("div", {
-           children: Gk("creatorPurchase:testMembershipEnds")
+         className: "CodeSnippet",
+         children: [(0, aV.jsx)("pre", {
+           ref: yV,
+           className: "CodeSnippetText",
+           children: GV
+         }), (0, aV.jsx)("button", {
+           type: "button",
+           className: OV()("CodeSnippetCopy", {
+             CodeSnippetCopied: iV
+           }),
+           title: IV,
+           "aria-label": IV,
+           onClick: () => {
+             (0, rV.f)(GV).then(fV, (VV => {
+               console.error("Failed to copy a code snippet", VV), document.getSelection().selectAllChildren(yV.current)
+             }))
+ ... (4 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L145-L146` → after: `L195-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L195-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L195-L196) · [Before (L145-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/173.js#L145-L146)

```diff
-         icon: mk,
-         className: Gk
+         kind: GV,
+         sku: FV
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L148-L154` → after: `L198-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L198-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L198-L217) · [Before (L148-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/173.js#L148-L154)

```diff
-       return (0, pk.jsxs)("div", {
-         className: Gk,
-         children: [(0, Tk.j)(mk) && (0, pk.jsx)(Sk.c, {
-           name: mk
-         }), !(0, Tk.j)(mk) && (0, pk.jsx)(uk.b, {
-           itemName: mk,
-           amount: 0
+       const {
+         t: kV
+       } = (0, lV.D)();
+       return (0, aV.jsxs)(aV.Fragment, {
+         children: [(0, aV.jsx)(WV, {
+           code: PV(GV, FV, {
+             prompt: kV(`creatorMonetise:codePrompt_${GV}`),
+             grant: kV(`creatorMonetise:codeGrant_${GV}`)
+           })
+         }), (0, aV.jsxs)("a", {
+           className: "StudioMonetiseLink StudioMonetiseArrowLink",
+           href: vV.f,
+           target: "_blank",
+           rel: "noopener noreferrer",
+           onClick: VV => {
+             (0, uV.g)(VV, `${EV.c}${vV.f}`)
+ ... (4 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L161-L162` → after: `L226-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L226-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L226-L238) · [Before (L161-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/173.js#L161-L162)

```diff
-         prompt: mk,
-         price: Gk
+         kind: GV,
+         product: FV,
+         statusAction: iV,
+         form: fV,
+         assets: yV,
+         skuFollowsName: IV,
+         iconFollowsName: XV,
+         showCode: MV,
+         problemOf: LV,
+         update: jV,
+         showProblem: eV,
+         onSkuTyped: gV,
+         onPickIcon: YV
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L165-L170` → after: `L244-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L244-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L244-L247) · [Before (L165-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/173.js#L165-L170)

```diff
-         className: Xk()("PremiumCurrencyPurchaseCard", {
-           CreatorPurchaseCardPriced: Boolean(Gk)
-         }),
-         children: [(0, pk.jsx)(Ek, {
-           icon: mk.icon,
-           className: "PremiumCurrencyPurchaseIcon CreatorPurchaseIcon"
+         className: "CreatorProductEditorForm",
+         children: [null !== FV && (0, aV.jsx)(nV.h, {
+           product: FV,
+           action: iV
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L172-L177` → after: `L249-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L249-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L249-L348) · [Before (L172-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/173.js#L172-L177)

```diff
-           className: "PremiumCurrencyPurchaseCardText",
-           children: [(0, pk.jsx)("b", {
-             children: mk.name
-           }), "" !== mk.description && (0, pk.jsx)("span", {
-             className: "CreatorPurchaseDescription",
-             children: mk.description
+           className: "CreatorProductEditorTop",
+           "data-pad-initial-area": !0,
+           children: [(0, aV.jsxs)(dV.W, {
+             className: "CreatorProductEditorIcon",
+             ariaLabel: wV("creatorMonetise:iconChange"),
+             onClick: YV,
+             children: [(0, aV.jsx)(cV.c, {
+               name: fV.icon,
+               assets: yV
+             }), (0, aV.jsx)("span", {
+               className: "CreatorProductEditorIconLabel",
+               children: (0, aV.jsx)(KV.e, {
+                 name: "pen"
+               })
+             })]
+           }), (0, aV.jsx)(JV.c, {
+ ... (84 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L179` → after: `L350-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L350-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L350-L356) · [Before (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/173.js#L179)

```diff
-         }), Gk]
+         }), MV && (0, aV.jsx)(JV.c, {
+           label: wV("creatorMonetise:codeLabel"),
+           children: (0, aV.jsx)(HV, {
+             kind: GV,
+             sku: fV.sku
+           })
+         })]
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L185-L186` → after: `L362-L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L362-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L362-L367) · [Before (L185-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/173.js#L185-L186)

```diff
-         hint: mk,
-         label: Gk
+         kind: GV,
+         price: FV,
+         locked: kV,
+         problem: iV,
+         onChange: fV,
+         onBlur: KV
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L188-L196` → after: `L369-L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L369-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L369-L392) · [Before (L188-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/173.js#L188-L196)

```diff
-       return (0, pk.jsxs)(pk.Fragment, {
-         children: [(0, pk.jsx)("div", {
-           className: "CreatorPurchaseHint",
-           children: mk
-         }), (0, pk.jsx)(Uk.k, {
-           loading: !0,
-           className: "CreatorPurchaseWait",
-           children: Gk
-         })]
+       const {
+         t: yV
+       } = (0, lV.D)();
+       return (0, aV.jsx)(JV.c, {
+         label: yV(`creatorMonetise:priceLabel_${GV}`),
+         caption: yV(kV ? "creatorMonetise:membershipPriceLocked" : `creatorMonetise:priceHint_${GV}`, UV.g),
+         problem: iV,
+         children: (0, aV.jsxs)("div", {
+           className: "CreatorProductEditorPrice",
+           children: [(0, aV.jsx)(xV.e, {
+             kind: GV
+           }), kV && (0, aV.jsx)("div", {
+             className: "CreatorProductEditorPriceLocked",
+             children: FV
+           }), !kV && (0, aV.jsx)(AV.c, {
+             className: "CreatorProductEditorInput",
+ ... (8 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L202-L203` → after: `L401-L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L401-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L401-L406) · [Before (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/173.js#L202-L203)

```diff
-         messageKey: mk,
-         onRetry: Gk
+         kind: GV,
+         game: FV,
+         product: iV,
+         assets: fV,
+         onSaved: KV,
+         close: yV
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L205-L218` → after: `L408-L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L408-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L408-L557) · [Before (L205-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/173.js#L205-L218)

```diff
-       return (0, pk.jsx)(ik.f, {
-         messageKey: mk,
-         retry: Gk,
-         unwrapped: !0,
-         noticeClassName: "CreatorPurchaseNotice",
-         buttonClassName: "CreatorPurchaseRetry",
-         padDefaultFocus: !0
-       })
-     }
- 
-     function bk() {
-       return (0, pk.jsx)("div", {
-         className: "CreatorPurchaseBundlesLoading",
-         children: (0, pk.jsx)(Dk.b, {})
+       const {
+         t: IV
+       } = (0, lV.D)(), {
+         userContext: XV
+       } = (0, YV.e)(), MV = null === iV, [LV, jV] = (0, kV.useState)((() => null === iV ? (0, UV.G)(GV) : (0, UV.e)(iV))), [RV, eV] = (0, kV.useState)(new Set), [oV, OV] = (0, kV.useState)(!1), [tV, qV] = (0, kV.useState)(!1), [AV, TV] = (0, kV.useState)(!1), [cV, BV] = (0, kV.us … [truncated]
+       (0, kV.useEffect)((() => {
+         if (MV) return (0, wV.d)((() => {
+           (0, pV.f)()
+         }))
+       }), [MV]);
+       const uV = (0, UV.k)(GV, LV, MV ? FV.products : null),
+         rV = Object.keys(uV).length > 0,
+         ZV = (0, UV.D)(iV, LV),
+         WV = VV => {
+           EV(null), jV((GV => ({
+             ...GV,
+ ... (134 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L224-L228` → after: `L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L565) · [Before (L224-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/173.js#L224-L228)

```diff
-         ending: {
-           messageKey: mk,
-           tone: Gk
-         },
-         item: Qk
+         JC: GV
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L232-L239` → after: `L569-L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L569-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L569-L588) · [Before (L232-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/173.js#L232-L239)

```diff
-       } = (0, Zk.F)();
-       return (0, pk.jsx)("div", {
-         className: Xk()("CreatorPurchaseNotice", {
-           CreatorPurchaseFailed: "failed" === Gk
-         }),
-         children: hk(mk, {
-           item: Qk
-         })
+       } = (0, lV.D)();
+       return (0, aV.jsxs)(eV.e, {
+         level: 2,
+         surface: "card",
+         className: "CreatorProductEmpty",
+         children: [(0, aV.jsx)("ol", {
+           className: "CreatorProductEmptySteps",
+           children: GG.map(((VV, GV) => (0, aV.jsxs)("li", {
+             children: [(0, aV.jsx)("span", {
+               className: "CreatorProductEmptyStepNumber",
+               children: GV + 1
+             }), FV(`creatorMonetise:${VV}`)]
+           }, VV)))
+         }), (0, aV.jsxs)(dV.h, {
+           className: "CreatorProductEmptyAdd",
+           onClick: GV,
+ ... (4 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L246-L250` → after: `L595-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L595-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L595-L602) · [Before (L246-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/173.js#L246-L250)

```diff
-         shortBy: Gk,
-         source: Qk,
-         onPaid: hk,
-         onLogIn: ck,
-         onOpenStore: xk
+         kind: FV,
+         game: iV,
+         countBySku: fV,
+         assets: yV,
+         canEdit: IV,
+         isDeveloper: XV,
+         onProduct: MV,
+         onDeleted: LV
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L254-L282` → after: `L606-L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L606-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L606-L647) · [Before (L254-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/173.js#L254-L282)

```diff
-       } = (0, Zk.F)(), {
-         bundles: Jk,
-         loadFailed: dk,
-         retry: jk,
-         purchaseUnderWay: ek,
-         notice: Uk,
-         buyBundle: gk
-       } = (0, Rk.e)(ck), [lk, qk] = (0, nk.useState)(null), Tk = (0, pk.jsx)("div", {
-         className: "CreatorPurchaseShort SmallTextBold",
-         children: Hk("creatorPurchase:shortBy", {
-           amount: Gk.toLocaleString()
-         })
-       });
-       if (dk) return (0, pk.jsxs)(pk.Fragment, {
-         children: [Tk, (0, pk.jsx)(Kk, {
-           messageKey: "homePage:premiumCurrencyBundlesUnavailable",
- ... (13 more removed lines; see GitHub link above)
+       } = (0, lV.D)(), [eV, gV] = (0, kV.useState)(void 0), YV = (0, kV.useMemo)((() => (0, bV.A)(iV.products.filter((VV => VV.kind === FV)))), [iV.products, FV]), wV = YV.filter((VV => "approved" === VV.status || "pendingReview" === VV.status)).length >= RV.l[FV], oV = IV && "pr … [truncated]
+         gV(VV)
+       }), []), tV = (0, kV.useCallback)((() => {
+         gV(null)
+       }), []), qV = (0, kV.useCallback)((() => {
+         gV(void 0)
+       }), []), AV = void 0 === eV || null === eV ? null : null !== (GV = YV.find((VV => VV.sku === eV))) && void 0 !== GV ? GV : null;
+       return (0, aV.jsxs)("section", {
+         className: "StudioMonetiseSection",
+         children: [(0, aV.jsxs)("div", {
+           className: "CreatorProductListHead",
+           children: [(0, aV.jsxs)("div", {
+             className: "CreatorProductListTitle",
+             children: [(0, aV.jsxs)("h2", {
+               className: "StudioMonetiseSectionTitle",
+               children: [(0, aV.jsx)(xV.e, {
+ ... (26 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L284-L307` → after: `L649-L657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L649-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L649-L657) · [Before (L284-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/173.js#L284-L307)

```diff
-             const mk = kk === uk;
-             return (0, pk.jsxs)("button", {
-               type: "button",
-               className: Xk()("CreatorPurchaseBundle", {
-                 Selected: mk
-               }),
-               "aria-pressed": mk,
-               disabled: ek,
-               onClick: () => {
-                 qk(kk.sku)
-               },
-               children: [(0, pk.jsxs)("span", {
-                 className: "CreatorPurchaseBundleGems",
-                 children: [(0, pk.jsx)(Mk.f, {
-                   amount: kk.amount,
-                   className: "CreatorPurchaseBundleAmount"
- ... (8 more removed lines; see GitHub link above)
+             var GV;
+             return (0, aV.jsx)(VG.e, {
+               product: VV,
+               count: null === fV ? null : null !== (GV = fV.get(VV.sku)) && void 0 !== GV ? GV : 0,
+               assets: yV,
+               isDeveloper: XV,
+               onEdit: IV ? OV : void 0,
+               onProduct: MV,
+               onDeleted: LV
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L310-L334` → after: `L660-L666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L660-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L660-L666) · [Before (L310-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/173.js#L310-L334)

```diff
-         }), Sk && Dk > 0 && (0, pk.jsx)("div", {
-           className: "CreatorPurchaseHint",
-           children: Hk("creatorPurchase:leftOver", {
-             amount: Dk.toLocaleString()
-           })
-         }), !Sk && (0, pk.jsx)(Ik.b, {
-           className: "CreatorPurchaseMoreGems",
-           onClick: xk,
-           children: Hk("creatorPurchase:getMoreGems")
-         }), (0, pk.jsx)(ik.c, {
-           notice: Uk,
-           className: "CreatorPurchaseNotice"
-         }), (0, pk.jsx)(Ck, {
-           loading: ek,
-           analyticsClick: {
-             id: "creator_purchase.bundle_suggestion",
- ... (9 more removed lines; see GitHub link above)
+         }), void 0 !== eV && (null === eV || null !== AV) && (0, aV.jsx)(QV, {
+           kind: FV,
+           game: iV,
+           product: AV,
+           assets: yV,
+           onSaved: MV,
+           close: qV
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L338-L339` → after: `L670-L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L670-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L670-L692) · [Before (L338-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/173.js#L338-L339)

```diff
-     var Nk = Gk(2983),
-       Wk = Gk(39232);
+     var iG = FV(481),
+       lG = FV(4260),
+       fG = FV(9716);
+     const KG = [{
+         id: "superGems",
+         icon: (0, aV.jsx)(lG.l, {}),
+         lead: !0
+       }, {
+         id: "members",
+         icon: (0, aV.jsx)(KV.e, {
+           name: "user-group"
+         })
+       }, {
+         id: "coresDelegated",
+         icon: (0, aV.jsx)(lG.i, {})
+       }],
+ ... (7 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L343-L351` → after: `L696-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L696-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L696-L699) · [Before (L343-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/173.js#L343-L351)

```diff
-         prompt: mk,
-         buy: Gk,
-         store: Qk,
-         data: hk,
-         spendable: ck,
-         shortOutcome: xk,
-         endings: Hk,
-         gaveUp: Jk,
-         onShort: dk
+         label: GV,
+         icon: FV,
+         value: kV,
+         lead: iV
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L353-L355` → after: `L701-L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L701-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L701-L706) · [Before (L353-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/173.js#L353-L355)

```diff
-       const Zk = (0, Nk.b)(),
-         [jk, Mk] = (0, nk.useState)({
-           kind: "choose"
+       return (0, aV.jsxs)(eV.e, {
+         level: 2,
+         surface: "card",
+         as: "li",
+         className: OV()("StudioMonetiseSalesStat", {
+           StudioMonetiseSalesStatLead: iV
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L357-L440` → after: `L708-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L708-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L708-L715) · [Before (L357-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/173.js#L357-L440)

```diff
-         ek = (0, nk.useCallback)((() => {
-           (async () => {
-             let kk;
-             Mk({
-               kind: "buying"
-             });
-             try {
-               kk = await Gk(mk.price)
-             } catch (hk) {
-               console.error("Creator purchase: sending failed", mk.sku, hk), kk = "failed"
-             }
-             if ("purchased" !== kk) {
-               if (Zk.current) kk === xk ? (await dk(), Zk.current && Mk({
-                 kind: "choose"
-               })) : Mk({
-                 kind: "ended",
- ... (68 more removed lines; see GitHub link above)
+         children: [(0, aV.jsxs)("span", {
+           className: "StudioMonetiseSalesStatLabel",
+           children: [FV, GV]
+         }), (0, aV.jsx)("span", {
+           className: "StudioMonetiseSalesStatValue",
+           children: kV
+         })]
+       })
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L446-L449` → after: `L720-L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L720-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L720-L722) · [Before (L446-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/173.js#L446-L449)

```diff
-         prompt: Qk,
-         buy: hk,
-         onLogIn: ck,
-         onOpenStore: xk
+         state: GV,
+         hasApproved: FV,
+         earnings: kV
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L453-L480` → after: `L726-L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L726-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L726-L771) · [Before (L453-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/173.js#L453-L480)

```diff
-       } = (0, Zk.F)(), Jk = (0, jk.usePremiumCurrencyWalletState)(), dk = null !== (mk = null === (Gk = Jk.data) || void 0 === Gk ? void 0 : Gk.balance) && void 0 !== mk ? mk : null, nk = zk(jk.premiumCurrencyWalletStore, {
-         skip: Qk.isTest
-       }), {
-         step: ek,
-         purchase: Xk,
-         onPaid: Uk
-       } = Vk({
-         prompt: Qk,
-         buy: hk,
-         store: jk.premiumCurrencyWalletStore,
-         data: Jk.data,
-         spendable: kk => kk.balance,
-         shortOutcome: "notEnough",
-         endings: Ak,
-         gaveUp: yk,
-         onShort: Fk
- ... (12 more removed lines; see GitHub link above)
+       } = (0, lV.D)(), fV = "loaded" === GV.status && (GV.data.superGems > 0 || GV.data.bySku.length > 0);
+       return FV || fV || "error" === GV.status ? (0, aV.jsxs)("section", {
+         className: "StudioMonetiseSection StudioMonetiseSales",
+         children: [(0, aV.jsxs)("h2", {
+           className: "StudioMonetiseSectionTitle",
+           children: [(0, aV.jsx)(KV.e, {
+             name: "coins"
+           }), iV("creatorMonetise:salesTitle")]
+         }), (0, aV.jsx)("ul", {
+           className: "StudioMonetiseSalesStats",
+           children: KG.map((VV => {
+             let {
+               id: FV,
+               icon: kV,
+               lead: lV
+             } = VV;
+ ... (30 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L527-L528` → after: `L780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L780) · [Before (L527-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/173.js#L527-L528)

```diff
-       });
-       var ik
+       }) : null
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L530-L547` → after: `L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L782) · [Before (L530-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/173.js#L530-L547)

```diff
-     var rk = Gk(2702),
-       sk = Gk(10009),
-       km = Gk(4658),
-       mm = Gk(5748),
-       Gm = Gk(10051),
-       Qm = Gk(2711),
-       hm = Gk(2672),
-       cm = Gk(3184),
-       xm = Gk(10072),
-       Hm = Gk(450),
-       Jm = Gk(5104),
-       dm = Gk(5136),
-       Zm = Gk(10014),
-       jm = Gk(10021),
-       Mm = Gk(10023),
-       nm = Gk(4156),
- ... (2 more removed lines; see GitHub link above)
+     const XG = [];
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L551-L559` → after: `L786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L786) · [Before (L551-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/173.js#L551-L559)

```diff
-         item: mk,
-         coresNeeded: Gk,
-         sku: Qk,
-         upgrading: hk,
-         heldPlan: ck,
-         noPlan: xk,
-         tooFewSold: Hk,
-         onPaid: Jk,
-         onLogIn: dk
+         status: GV
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L563-L577` → after: `L790-L793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L790-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L790-L793) · [Before (L563-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/173.js#L563-L577)

```diff
-       } = (0, Zk.F)(), {
-         plans: Mk,
-         loadFailed: nk,
-         retry: ek,
-         purchaseUnderWay: Xk,
-         subscribeHeld: Uk,
-         notice: gk,
-         subscribePlan: lk,
-         changePlan: qk
-       } = (0, jm.d)(dk, {
-         inPopup: !0
-       }), Rk = (0, Mm.e)(Zm.o, null !== ck), Pk = null !== Rk.subscription && Rk.subscription.info.currentPeriodEnd <= Date.now();
-       if (nk) return (0, pk.jsx)(Kk, {
-         messageKey: "memberCores:plansLoadFailed",
-         onRetry: ek
+       } = (0, lV.D)(), [fV, yV] = (0, kV.useState)(!1), IV = (0, jV.r)(GV, !0).canAccept && iV.e, LV = (0, aV.jsxs)(aV.Fragment, {
+         children: [(0, aV.jsx)(KV.e, {
+           name: jV.o.icon
+         }), FV(jV.o.labelKey)]
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L579-L607` → after: `L795-L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L795-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L795-L801) · [Before (L579-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/173.js#L579-L607)

```diff
-       if (null === Mk || Rk.loading) return (0, pk.jsx)(bk, {});
-       if (null !== ck && Pk) return ck;
-       const Lk = null === hk ? (0, Zm.s)(Mk, Gk) : (0, Zm.s)((0, Zm.g)(Mk, hk.from.levels), hk.cores);
-       if (null === Lk) return 0 === Mk.length ? xk : Hk;
-       const Ik = (0, Jm.h)(jk, Lk.pkg, "long"),
-         Tk = 1 === Gk;
-       let vk = "creatorPurchase:planNeedsBigger";
-       return null !== hk ? vk = Tk ? "creatorPurchase:planUpgrade_one" : "creatorPurchase:planUpgrade_other" : Lk.cores === Gk && (vk = Tk ? "creatorPurchase:planNeeds_one" : "creatorPurchase:planNeeds_other"), (0, pk.jsxs)(pk.Fragment, {
-         children: [(0, pk.jsx)("div", {
-           className: "CreatorPurchaseHint",
-           children: jk(vk, {
-             item: mk,
-             count: Gk,
-             cores: Lk.cores,
-             price: Ik,
-             lock: (0, Hm.Y)(rk.e)
- ... (13 more removed lines; see GitHub link above)
+       return (0, aV.jsxs)("div", {
+         className: "StudioGameMonetiseEnable",
+         children: [(0, aV.jsx)("p", {
+           children: FV(null !== GV.agreement ? "creatorMonetise:reacceptLine" : jV.o.lineKey)
+         }), IV && (0, aV.jsx)(dV.h, {
+           onClick: () => {
+             yV(!0)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L609-L616` → after: `L803-L809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L803-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L803-L809) · [Before (L609-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/173.js#L609-L616)

```diff
-           onBuy: () => {
-             !async function() {
-               const kk = function(kk) {
-                   return `creatorMembership:${kk}`
-                 }(Qk),
-                 mk = await (null === hk ? lk(Lk, kk) : qk(hk.from, Lk, kk));
-               "completed" === (null === mk || void 0 === mk ? void 0 : mk.kind) && Jk()
-             }()
+           children: LV
+         }), !IV && (0, aV.jsx)(dV.h, {
+           to: XV.u.monetise,
+           children: LV
+         }), fV && (0, aV.jsx)(MV.b, {
+           close: () => {
+             yV(!1)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L618-L620` → after: `L811-L813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L811-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L811-L813) · [Before (L618-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/173.js#L618-L620)

```diff
-           children: jk(null === hk ? "creatorPurchase:subscribe" : "creatorPurchase:upgrade")
-         }), (0, Xm.d)() && (0, pk.jsx)(Xm.b, {
-           pkg: Lk.pkg
+           mode: {
+             kind: "accept"
+           }
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L628-L631` → after: `L820-L825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L820-L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L820-L825) · [Before (L628-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/173.js#L628-L631)

```diff
-         cores: Qk,
-         appStorePlanChange: hk,
-         tooFewSold: ck,
-         ...xk
+         schematicId: GV,
+         gameName: FV,
+         published: iV,
+         earnings: IV,
+         isOwner: dV,
+         isDeveloper: XV
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L633-L639` → after: `L827-L847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L827-L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L827-L847) · [Before (L633-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/173.js#L633-L639)

```diff
-       const Hk = (0, Mm.e)(Zm.o, !0),
-         Jk = (0, jm.h)(Hk),
-         dk = null !== (mk = null === (Gk = Hk.subscription) || void 0 === Gk ? void 0 : Gk.storePage) && void 0 !== mk ? mk : null;
-       if (Hk.loading) return (0, pk.jsx)(bk, {});
-       if (Hk.loadFailed && !Hk.loaded) return (0, pk.jsx)(Kk, {
-         messageKey: "creatorPurchase:planLoadFailed",
-         onRetry: Hk.reload
+       const {
+         t: MV
+       } = (0, lV.D)(), {
+         state: LV,
+         onProduct: jV,
+         onDeleted: RV
+       } = (0, hV.A)(GV), eV = (0, hV.L)(GV), gV = (0, kV.useMemo)((() => "loaded" === eV.status ? new Map(eV.data.bySku.map((VV => {
+         let {
+           sku: GV,
+           count: FV
+         } = VV;
+         return [GV, FV]
+       }))) : null), [eV]), YV = (0, fV.c)(), wV = "loaded" === LV.status ? LV.data.products : XG, oV = (0, kV.useMemo)((() => ({
+         schematicId: GV,
+         name: FV,
+         published: iV,
+ ... (5 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L641-L657` → after: `L849-L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L849-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L849-L888) · [Before (L641-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/173.js#L641-L657)

```diff
-       if (null === Jk) {
-         const kk = hk && (0, Xm.d)() && "appStore" === (null === dk || void 0 === dk ? void 0 : dk.store) ? dk.url : null;
-         return null === kk ? xk.noPlan : (0, pk.jsx)(lm, {
-           url: kk,
-           cores: Qk,
-           sku: xk.sku,
-           tooFewSold: ck
-         })
-       }
-       return (0, pk.jsx)(Um, {
-         ...xk,
-         upgrading: {
-           from: Jk,
-           cores: Qk
-         },
-         heldPlan: null,
- ... (1 more removed lines; see GitHub link above)
+       if ("error" === LV.status) return (0, aV.jsx)("div", {
+         className: "StudioPageMessage",
+         children: MV("creatorMonetise:productsFailed")
+       });
+       const OV = wV.some((VV => "approved" === VV.status)),
+         tV = XV && !dV && wV.some((VV => (0, bV.p)(VV)));
+       return (0, aV.jsxs)(aV.Fragment, {
+         children: [tV && (0, aV.jsx)("div", {
+           className: "StudioMonetiseDevNote SmallTextLight",
+           children: MV("creatorMonetise:devOnly")
+         }), OV && !iV && (0, aV.jsxs)("div", {
+           className: "StudioMonetiseNotice",
+           children: [(0, aV.jsx)(KV.e, {
+             name: "lock"
+           }), MV("creatorMonetise:gameUnpublished")]
+         }), (0, aV.jsx)(dG, {
+ ... (24 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L663-L666` → after: `L894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L894) · [Before (L663-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/173.js#L663-L666)

```diff
-         url: mk,
-         cores: Gk,
-         sku: Qk,
-         tooFewSold: hk
+         ownerDbId: GV
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L670-L691` → after: `L898-L904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L898-L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L898-L904) · [Before (L670-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/173.js#L670-L691)

```diff
-       } = (0, Zk.F)(), {
-         plans: xk,
-         loadFailed: Jk,
-         retry: dk
-       } = (0, jm.d)(Hk.d, {
-         inPopup: !0
-       });
-       return Jk ? (0, pk.jsx)(Kk, {
-         messageKey: "memberCores:plansLoadFailed",
-         onRetry: dk
-       }) : null === xk ? (0, pk.jsx)(bk, {}) : null === (0, Zm.s)(xk, Gk) ? hk : (0, pk.jsx)(Uk.ab, {
-         className: "CreatorPurchaseMemberCores",
-         analyticsClick: {
-           id: "creator_purchase.store_plan_page",
-           value: Qk
-         },
- ... (6 more removed lines; see GitHub link above)
+       } = (0, lV.D)();
+       return (0, aV.jsxs)(IV.LinkPreserveSearch, {
+         className: "StudioMonetiseLink StudioMonetiseArrowLink",
+         to: (0, vV.c)(GV),
+         children: [FV("creatorMonetise:creatorDashboard"), (0, aV.jsx)(KV.e, {
+           name: "arrow-right"
+         })]
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L716-L740` → after: `L910-L911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L910-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L910-L911) · [Before (L716-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/173.js#L716-L740)

```diff
-         shortfall: mk,
-         plural: Gk
-       } = kk;
-       const {
-         t: Qk,
-         selectedLanguage: hk
-       } = (0, Zk.F)(), ck = qm.freeFrom[Gk];
-       return (0, pk.jsx)("div", {
-         className: "CreatorPurchaseHint",
-         children: Qk(ck, {
-           memberships: (0, xm.b)(hk.code, ck, mk.toEnd),
-           date: (0, Gm.c)(hk.code, ck, mk.until)
-         })
-       })
-     }
- 
- ... (9 more removed lines; see GitHub link above)
+         isDeveloper: GV,
+         ...FV
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L744-L774` → after: `L915-L924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L915-L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L915-L924) · [Before (L744-L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/173.js#L744-L774)

```diff
-       } = (0, Zk.F)(), dk = (0, hm.useMemberCorePlansSold)(), jk = 1 === mk.shortBy ? "one" : "other", Mk = qm["ownTooFew" === mk.kind ? "more" : "free"][jk], nk = (0, pk.jsx)("div", {
-         className: "CreatorPurchaseShort SmallTextBold",
-         children: Jk(Mk, {
-           count: mk.shortBy
-         })
-       }), ek = (0, pk.jsx)("div", {
-         className: "CreatorPurchaseHint",
-         children: Jk("creatorPurchase:coresNotSoldHere")
-       }), Xk = dk && (0, pm.g)(mk), gk = kk => (0, pk.jsx)("div", {
-         className: "CreatorPurchaseHint",
-         children: Jk("creatorPurchase:noPlanGivesCores", {
-           cores: String(kk)
-         })
-       }), lk = (0, pk.jsx)("div", {
-         className: "CreatorPurchaseHint",
-         children: Jk("creatorPurchase:coresRanOutHint")
- ... (15 more removed lines; see GitHub link above)
+       } = (0, lV.D)(), iV = (0, jV.v)(void 0, {
+         refresh: !0
+       });
+       if ("loading" === iV.kind) return (0, aV.jsx)("div", {
+         className: "StudioPageLoader",
+         children: (0, aV.jsx)(yV.c, {})
+       });
+       if ("error" === iV.kind) return (0, aV.jsx)("div", {
+         className: "StudioPageMessage",
+         children: kV("creatorMonetise:failedToLoad")
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L905-L991` → after: `L927-L940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L927-L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L927-L940) · [Before (L905-L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/173.js#L905-L991)

```diff
-         t: xk
-       } = (0, Zk.F)(), Hk = (0, km.h)(sk.d, !1), {
-         reading: Jk,
-         read: dk
-       } = zk(sk.d, {
-         skip: Gk.isTest,
-         watch: im
-       }), jk = (0, nk.useCallback)((() => {
-         dk()
-       }), [dk]), {
-         step: ek,
-         purchase: Xk,
-         onPaid: Uk
-       } = Vk({
-         prompt: Gk,
-         buy: Qk,
- ... (71 more removed lines; see GitHub link above)
+         tab: fV
+       } = iV.status;
+       return (0, aV.jsxs)(aV.Fragment, {
+         children: ["monetiseManage" === fV && (0, aV.jsx)(LG, {
+           ...FV,
+           isOwner: !0,
+           isDeveloper: GV
+         }), "monetiseRevoked" === fV && (0, aV.jsx)(LV.c, {
+           status: iV.status
+         }), "monetiseOnboarding" === fV && (0, aV.jsx)(MG, {
+           status: iV.status
+         }), null === fV && (0, aV.jsx)("div", {
+           className: "StudioPageMessage",
+           children: kV("creatorMonetise:notOpenYet")
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L1112-L1114` → after: `L947-L949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L947-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L947-L949) · [Before (L1112-L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/173.js#L1112-L1114)

```diff
-         prompt: mk,
-         gate: Gk,
-         close: Qk
+         isOwner: GV,
+         isDeveloper: FV,
+         ...kV
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L1122-L1185` → after: `L952-L959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L952-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L952-L959) · [Before (L1122-L1185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/173.js#L1122-L1185)

```diff
-         className: "CreatorPurchaseSuccess",
-         style: {
-           "--okDelay": `${Dm}ms`
-         },
-         children: [(0, pk.jsx)(ak, {
-           title: hk("creatorPurchase:got", {
-             item: mk.name
-           }),
-           aside: mk.isTest && (0, pk.jsx)("span", {
-             className: "CreatorPurchaseTestBadge",
-             children: hk("creatorPurchase:testBadge")
-           })
-         }), (0, pk.jsxs)("div", {
-           className: "CreatorPurchaseSuccessBody",
-           children: [(0, pk.jsxs)("div", {
-             className: "CreatorPurchaseSuccessStage",
- ... (48 more removed lines; see GitHub link above)
+         className: "StudioMonetise StudioGameMonetise",
+         children: [GV && (0, aV.jsx)(RG, {
+           ...kV,
+           isDeveloper: FV
+         }), !GV && (0, aV.jsx)(LG, {
+           ...kV,
+           isOwner: !1,
+           isDeveloper: FV
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L1369-L1518` → after: `L964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L964) · [Before (L1369-L1518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/173.js#L1369-L1518)

```diff
-   10041: (kk, mk, Gk) => {
-     function Qk(kk, mk) {
-       return kk.active.reduce(((kk, mk) => kk + mk.cores), mk)
-     }
- 
-     function hk(kk, mk, Gk) {
-       const hk = mk - kk.freeCores;
-       if (hk <= 0) return null;
-       const ck = Qk(kk, mk);
-       if (kk.ownedCores < mk) return {
-         shortBy: hk,
-         kind: "ownTooFew",
-         owned: kk.ownedCores,
-         delegated: ck - mk,
-         upgradeTo: ck
-       };
- ... (134 more removed lines; see GitHub link above)
+   9716: (VV, GV, FV) => {
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L1524-L1647` → after: `L970-L975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L970-L975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L970-L975) · [Before (L1524-L1647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/173.js#L1524-L1647)

```diff
-     var Qk = Gk(68),
-       hk = Gk(4658),
-       ck = Gk(1958),
-       xk = Gk(2122),
-       Hk = Gk(1355),
-       Jk = Gk(1362);
-     class dk extends hk.b {
-       constructor() {
-         super("MemberCore delegations", ((kk, mk) => ck.b.makeSocialApiRequest("/social/membercores/mine", kk, {}, {
-           retries: mk ? 0 : 1,
-           minTimeout: 3e3
-         })))
-       }
-       refetchWhileShown() {
-         return this.watchAccount(), this.refreshOnPush(xk.d, "memberships")
-       }
- ... (108 more removed lines; see GitHub link above)
+     var kV = FV(9704),
+       iV = FV(786),
+       lV = FV(1565),
+       fV = FV(4260),
+       KV = FV(1878),
+       yV = FV(1444);
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L1650-L1663` → after: `L978-L982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L978-L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L978-L982) · [Before (L1650-L1663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/173.js#L1650-L1663)

```diff
-       return (0, Qk.useMemo)((() => null === kk ? [] : (0, Jk.c)(kk)), [kk])
-     }
- 
-     function Mk(kk) {
-       let {
-         subscription: mk,
-         reload: Gk
-       } = kk;
-       const Qk = jk(Zk(mk) ? mk.actions.changeTo : null);
-       return xk.memberCoreUpgradesOffered && null !== mk && 0 !== Qk.length ? {
-         subscription: mk,
-         levels: Qk,
-         reload: Gk
-       } : null
+       const GV = (0, kV.b)(VV);
+       return 0 === GV ? (0, iV.I)(Math.round(VV)) : VV.toLocaleString(void 0, {
+         minimumFractionDigits: GV,
+         maximumFractionDigits: GV
+       })
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L1668` → after: `L994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L994) · [Before (L1668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/173.js#L1668)

```diff
-         subscription: mk
+         earnings: GV
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L1766-L1786` → after: `L997-L1024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L997-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L997-L1024) · [Before (L1766-L1786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/173.js#L1766-L1786)

```diff
-         userContext: hk
-       } = (0, Hk.b)(), lk = (0, dk.usePurchasesAllowed)(), pk = mk && lk, qk = null !== (Gk = null === kk || void 0 === kk ? void 0 : kk.placementId) && void 0 !== Gk ? Gk : null, Ck = (0, Qk.useRef)(kk);
-       Ck.current = kk;
-       const [Rk, Pk] = (0, Qk.useState)(null), [Lk, ik] = (0, Qk.useState)(!1), [Ik, Tk] = (0, Qk.useState)(!1), [vk, Sk] = (0, Qk.useState)(null), [uk, Dk] = (0, Qk.useState)(0);
-       (0, Qk.useEffect)((() => {
-         if (!pk) return;
-         let kk = !1;
-         const mk = () => {
-           (async function(kk) {
-             var mk, Gk;
-             const [Qk, hk] = await Promise.all([(0, Xk.getBillingClient)().getSubscriptions(), null === kk ? [] : (0, ek.i)(kk.placementId)]), ck = void 0 === (null === kk || void 0 === kk ? void 0 : kk.renewalPlacementIdOf) ? void 0 : Uk(Qk, kk.entitlementId), xk = void 0 === ck … [truncated]
-             return [Qk, null === xk ? hk : await (0, ek.i)(xk)]
-           })(Ck.current).then((mk => {
-             let [Gk, Qk] = mk;
-             kk || (Pk({
-               for: hk,
- ... (5 more removed lines; see GitHub link above)
+         t: FV
+       } = (0, lV.D)();
+       return null === GV ? (0, yV.jsx)("td", {
+         children: "-"
+       }) : (0, yV.jsxs)("td", {
+         className: "StudioLeaderboardEarnings",
+         children: [(0, yV.jsx)("div", {
+           className: "StudioLeaderboardEarningsTotal",
+           children: IV(GV.total)
+         }), (0, yV.jsx)("div", {
+           className: "StudioLeaderboardEarningsParts",
+           children: dV.map((VV => {
+             let {
+               id: kV,
+               icon: iV
+             } = VV;
+ ... (12 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L1788-L2130` → after: `L1026-L1027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR1026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L1026-L1027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/173.js#L1026-L1027) · [Before (L1788-L2130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/173.js#L1788-L2130)

```diff
-         };
-         mk();
-         const Gk = Jk.d.addRefetchListener("billing", mk);
-         return () => {
-           kk = !0, Gk()
-         }
-       }), [pk, hk, qk, uk]);
-       const ak = pk && null !== kk && null !== Rk && Rk.for === hk,
-         wk = ak ? function(kk, mk, Gk, Qk) {
-           var hk, Hk;
-           const Jk = (0, nk.b)(kk.customerInfo, mk, Qk),
-             Zk = null === Jk ? void 0 : Uk(kk, mk);
-           if (null === Jk || void 0 === Zk) return null;
-           const [Mk, ek] = Zk, Xk = (0, dk.getBillingStore)(), lk = (0, dk.getBillingSurface)(), pk = gk(ek), qk = ek.store === Xk && null !== (hk = Gk.find((kk => kk.productId === pk))) && void 0 !== hk ? hk : null;
-           return {
-             key: Mk,
- ... (327 more removed lines; see GitHub link above)
+         })]
+       })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/174.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/174.js` (40 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390)

#### 1. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/174.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/174.js#L4)

```diff
-   43293: (kk, mk, Gk) => {
+   54804: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L6-L8` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/174.js#L6) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/174.js#L6-L8)

```diff
-       emptyColumnHeight: () => pk,
-       loadHeatmapSchematic: () => qk,
-       readSchematicBlocks: () => Ck
+       onCreatorPurchaseGameMessage: () => PG
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L10` → after: `L8-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L8-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/174.js#L8-L21) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/174.js#L10)

```diff
-     var Qk = Gk(3436),
+     var kV = FV(2645),
+       iV = FV(42162),
+       lV = FV(1863),
+       fV = FV(1996),
+       KV = FV(4964),
+       yV = FV(3249),
+       IV = FV(5679);
+     FV(4759);
+     var dV = FV(2727),
+       XV = FV(1565),
+       MV = FV(4713),
+       LV = FV(4260),
+       jV = FV(76),
+       RV = FV(1414),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L12-L19` → after: `L23-L1013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L23-L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/174.js#L23-L1013) · [Before (L12-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/174.js#L12-L19)

```diff
-       ck = Gk(3398),
-       xk = Gk(43300),
-       Hk = Gk(906),
-       Jk = Gk(9761),
-       dk = Gk(43317);
-     const Zk = [{
-         name: "x",
-         type: "int"
+       gV = FV(1979);
+     class YV {
+       constructor(VV, GV) {
+         this.delayMs = VV, this.now = GV, this.readyAt = null, this.pressStartedAt = null
+       }
+       open() {
+         this.readyAt = this.now() + this.delayMs
+       }
+       isReady() {
+         return null !== this.readyAt && this.now() >= this.readyAt
+       }
+       pressStarted() {
+         this.pressStartedAt = this.now()
+       }
+       takeClick() {
+         const VV = this.pressStartedAt;
+ ... (975 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L21-L22` → after: `L1015-L1020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1015-L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/174.js#L1015-L1020) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/174.js#L21-L22)

```diff
-         name: "y",
-         type: "int"
+         angle: 180,
+         reach: 1.1,
+         delayMs: 0,
+         colour: 1,
+         size: 1.2,
+         spin: -540
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L24-L29` → after: `L1022-L1027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1022-L1027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/174.js#L1022-L1027) · [Before (L24-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/174.js#L24-L29)

```diff
-         name: "z",
-         type: "int"
-       }],
-       jk = [{
-         name: "name",
-         type: "string"
+         angle: -15,
+         reach: .8,
+         delayMs: 30,
+         colour: 2,
+         size: .8,
+         spin: -360
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L31-L35` → after: `L1029-L1034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1029-L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/174.js#L1029-L1034) · [Before (L31-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/174.js#L31-L35)

```diff
-         name: "startOffset",
-         type: {
-           type: "record",
-           fields: Zk
-         }
+         angle: -165,
+         reach: .8,
+         delayMs: 30,
+         colour: 3,
+         size: .8,
+         spin: 360
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L37-L41` → after: `L1036-L1076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1036-L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/174.js#L1036-L1076) · [Before (L37-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/174.js#L37-L41)

```diff
-         name: "dimensions",
-         type: {
-           type: "record",
-           fields: Zk
-         }
+         angle: 15,
+         reach: .95,
+         delayMs: 60,
+         colour: 4,
+         size: 1,
+         spin: 450
+       }, {
+         angle: 165,
+         reach: .95,
+         delayMs: 60,
+         colour: 0,
+         size: 1,
+         spin: -450
+       }, {
+         angle: -30,
+         reach: 1,
+ ... (25 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L43-L51` → after: `L1078-L1240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1078-L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/174.js#L1078-L1240) · [Before (L43-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/174.js#L43-L51)

```diff
-         name: "chunkData",
-         type: {
-           type: "array",
-           items: {
-             type: "record",
-             fields: [...Zk, {
-               name: "rle",
-               type: "bytes"
-             }]
+         angle: -60,
+         reach: .6,
+         delayMs: 50,
+         colour: 0,
+         size: .9,
+         spin: 420
+       }, {
+         angle: -120,
+         reach: .6,
+         delayMs: 50,
+         colour: 1,
+         size: .9,
+         spin: -420
+       }, {
+         angle: 55,
+         reach: .6,
+ ... (147 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L54-L70` → after: `L1243-L1266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1243-L1266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/174.js#L1243-L1266) · [Before (L54-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/174.js#L54-L70)

```diff
-       }],
-       Mk = hk().Type.forSchema({
-         type: "record",
-         fields: jk
-       }),
-       nk = hk().Type.forSchema({
-         type: "record",
-         fields: [...jk, {
-           name: "blockData",
-           type: {
-             type: "array",
-             items: {
-               type: "record",
-               fields: [...Zk, {
-                 name: "data",
-                 type: "bytes"
- ... (1 more removed lines; see GitHub link above)
+       }
+       const jV = lV.NotificationProvider.showCustomPopup({
+         body: GV => {
+           iV = GV;
+           const FV = () => {
+             GV(), (0, KV.c)()
+           };
+           return "membership" === VV.kind ? (0, oV.jsx)(pG, {
+             prompt: VV.prompt,
+             buy: LV(VV.buy),
+             onOpenMemberCores: () => {
+               GV(), (0, IV.c)(VV.prompt)
+             },
+             onLogIn: FV,
+             onClose: GV
+           }) : (0, oV.jsx)(bV, {
+ ... (8 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L72-L89` → after: `L1268-L1274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1268-L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/174.js#L1268-L1274) · [Before (L72-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/174.js#L72-L89)

```diff
-           }
-         }, {
-           name: "pasteOffset",
-           type: {
-             type: "record",
-             fields: Zk
-           }
-         }]
-       }),
-       ek = 2,
-       Xk = 6,
-       Uk = 16,
-       gk = 4096,
-       lk = Hk.f.Nj,
-       pk = -2147483648;
-     async function qk(kk) {
- ... (2 more removed lines; see GitHub link above)
+           })
+         },
+         middleScreenPopupClassName: "PremiumCurrencyPurchasePopup",
+         dismiss: MV,
+         onExitButton: MV,
+         unlockPointerKey: "CreatorPurchase"
+       });
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L91-L92` → after: `L1276-L1284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1276-L1284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/174.js#L1276-L1284) · [Before (L91-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/174.js#L91-L92)

```diff
-         surface: Gk.surface,
-         topDown: Pk(Gk.columnTops)
+         result: jV.getResult().then((() => (FV || GV.isHeld || (0, fV.reportAnalyticsClick)({
+           id: "creator_purchase.decline",
+           value: GV.sku
+         }), FV ? "purchased" : "declined"))),
+         showSuccess: XV,
+         close: () => {
+           var VV;
+           jV.tearDownNotification(), null === (VV = dV) || void 0 === VV || VV()
+         }
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L95-L106` → after: `L1287-L1328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1287-L1328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/174.js#L1287-L1328) · [Before (L95-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/174.js#L95-L106)

```diff
-     async function Ck(kk, mk) {
-       var Gk;
-       if (kk.byteLength < 4) throw new Error("The file is too short to be a schematic.");
-       const Qk = new DataView(kk.buffer, kk.byteOffset, kk.byteLength).getUint32(0, !0);
-       if (Qk > Xk) throw new Error("The file isn't a schematic this version of Bloxd can read.");
-       const hk = (Qk >= ek ? nk : Mk).decode(ck.Tj.from(kk.subarray(4)), 0).value;
-       if (!hk) throw new Error("The file isn't a schematic.");
-       if (0 === hk.chunkData.length) throw new Error("The schematic has no blocks in it.");
-       const Hk = null !== (Gk = hk.pasteOffset) && void 0 !== Gk ? Gk : {
-           x: 0,
-           y: 0,
-           z: 0
+     const JG = 24e4;
+     let EG = null;
+ 
+     function uG(VV, GV) {
+       const FV = VV.waitingBuy;
+       VV.waitingBuy = null, null === FV || void 0 === FV || FV.settle(GV)
+     }
+ 
+     function rG(VV, GV) {
+       kV.gameBridge.send("answerCreatorPurchase", {
+         xK: VV,
+         accepted: !0,
+         sK: GV
+       })
+     }
+ 
+ ... (26 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L108-L118` → after: `L1330-L1350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1330-L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/174.js#L1330-L1350) · [Before (L108-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/174.js#L108-L118)

```diff
-         Jk = [Hk.x, Hk.y, Hk.z].map((kk => Math.floor(kk / lk))),
-         dk = hk.chunkData.map((kk => ({
-           x: kk.x + Jk[0],
-           y: kk.y + Jk[1],
-           z: kk.z + Jk[2],
-           rle: kk.rle
-         }))),
-         Zk = new Map;
-       for (const [ck, Mk] of dk.entries()) {
-         const kk = new Uint16Array(lk ** 3);
-         xk.decode(Mk.rle, kk), Zk.set(`${Mk.x},${Mk.y},${Mk.z}`, kk), ck % Uk === Uk - 1 && await Lk()
+         kV = VV => FV => function(VV, GV, FV) {
+           return new Promise((kV => {
+             const iV = setTimeout((() => {
+               console.warn(`Creator purchase: no answer to Buy on prompt ${VV.xK}`), uG(VV, "failed")
+             }), JG);
+             VV.waitingBuy = {
+               sK: GV,
+               settle: VV => {
+                 clearTimeout(iV), kV(FV(VV))
+               }
+             }, rG(VV.xK, GV)
+           }))
+         }(GV, FV, VV);
+       return "product" === VV.cpProductKind ? {
+         kind: "product",
+         prompt: FV,
+ ... (5 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L120-L129` → after: `L1352-L1400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1352-L1400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/174.js#L1352-L1400) · [Before (L120-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/174.js#L120-L129)

```diff
-       const jk = (kk, mk, Gk) => kk * lk * lk + mk * lk + Gk,
-         gk = (kk, mk, Gk) => {
-           var Qk, hk;
-           const ck = Math.floor(kk / lk),
-             xk = Math.floor(mk / lk),
-             Hk = Math.floor(Gk / lk);
-           return null !== (Qk = null === (hk = Zk.get(`${ck},${xk},${Hk}`)) || void 0 === hk ? void 0 : hk[jk(kk - ck * lk, mk - xk * lk, Gk - Hk * lk)]) && void 0 !== Qk ? Qk : 0
-         },
-         qk = new Map,
-         Ck = [],
+     }
+ 
+     function PG(VV) {
+       const GV = VV;
+       "prompt" === GV.cpMsg ? function(VV) {
+         var GV;
+         if ((null === (GV = EG) || void 0 === GV ? void 0 : GV.xK) === VV.cpPromptId) return void(EG.declined ? ZG(EG.xK) : null !== EG.waitingBuy && rG(EG.xK, EG.waitingBuy.sK));
+         const FV = {
+             xK: VV.cpPromptId,
+             close: () => {},
+             showSuccess: () => {},
+             ended: !1,
+             declined: !1,
+             waitingBuy: null
+           },
+           kV = UG(SG(VV, FV));
+ ... (33 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L132-L157` → after: `L1419-L1420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1419-L1420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/174.js#L1419-L1420) · [Before (L132-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/174.js#L132-L157)

```diff
-         const kk = Zk.get(`${xk.x},${xk.y},${xk.z}`),
-           Gk = [xk.x * lk, xk.y * lk, xk.z * lk],
-           Qk = (mk, Qk, hk) => mk < 0 || Qk < 0 || hk < 0 || mk >= lk || Qk >= lk || hk >= lk ? gk(Gk[0] + mk, Gk[1] + Qk, Gk[2] + hk) : kk[jk(mk, Qk, hk)],
-           hk = `${xk.x},${xk.z}`;
-         let Hk = qk.get(hk);
-         void 0 === Hk && (Hk = {
-           chunkX: xk.x,
-           chunkZ: xk.z,
-           heights: new Int32Array(lk * lk).fill(pk),
-           colours: new Uint8Array(lk * lk * 3)
-         }, qk.set(hk, Hk));
-         for (let ck = 0; ck < lk; ck++)
-           for (let hk = 0; hk < lk; hk++)
-             for (let xk = 0; xk < lk; xk++) {
-               const Jk = kk[jk(ck, hk, xk)];
-               if (0 === Jk) continue;
- ... (10 more removed lines; see GitHub link above)
+         if (MV >= fV) break;
+         XV.push(eV), MV += eV.cores, LV = kV
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L159-L167` → after: `L1422-L1429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1422-L1429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/174.js#L1422-L1429) · [Before (L159-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/174.js#L159-L167)

```diff
-       if (0 === Ck.length) throw new Error("The schematic has no blocks in it.");
-       return {
-         name: hk.name,
-         surface: {
-           positions: Int32Array.from(Ck),
-           colours: Uint8Array.from(Pk),
-           count: Ck.length / 3
-         },
-         columnTops: [...qk.values()]
+       const jV = XV[XV.length - 1],
+         RV = yV.findLast(((VV, GV) => GV > LV && MV - jV.cores + VV.cores >= fV));
+       return void 0 !== RV && (XV[XV.length - 1] = RV), {
+         shortBy: iV,
+         kind: "locked",
+         until: dV,
+         toEnd: XV,
+         upgradeTo: lV
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L172-L174` → after: `L1438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/174.js#L1438) · [Before (L172-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/174.js#L172-L174)

```diff
-       if (0 === kk) return !0;
-       const mk = Jk.g[kk];
-       return void 0 === mk || mk.CM || mk.transTex || !1 === mk.solid
+       return "ownTooFew" === VV.kind && 0 === VV.owned && VV.delegated > 0
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L178-L208` → after: `L1456-L1488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1456-L1488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/174.js#L1456-L1488) · [Before (L178-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/174.js#L178-L208)

```diff
-       let mk = 1 / 0,
-         Gk = -1 / 0,
-         Qk = 1 / 0,
-         hk = -1 / 0;
-       for (const {
-           chunkX: ek,
-           chunkZ: Xk,
-           heights: Uk
-         }
-         of kk) Uk.forEach(((kk, ck) => {
-         if (kk === pk) return;
-         const xk = ek * lk + ck % lk,
-           Hk = Xk * lk + Math.floor(ck / lk);
-         mk = Math.min(mk, xk), Gk = Math.max(Gk, xk), Qk = Math.min(Qk, Hk), hk = Math.max(hk, Hk)
-       }));
-       const ck = Gk - mk + 1,
- ... (15 more removed lines; see GitHub link above)
+       let {
+         waiting: GV,
+         store: FV,
+         data: fV,
+         arrived: KV,
+         onArrived: yV,
+         onGaveUp: IV
+       } = VV;
+       const dV = (0, kV.useRef)({
+         arrived: KV,
+         onArrived: yV,
+         onGaveUp: IV
+       });
+       dV.current = {
+         arrived: KV,
+         onArrived: yV,
+ ... (17 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L210-L222` → after: `L1490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/174.js#L1490) · [Before (L210-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/174.js#L210-L222)

```diff
-         of kk) Uk.forEach(((kk, mk) => {
-         const hk = ek * lk + mk % lk,
-           ck = Xk * lk + Math.floor(mk / lk),
-           xk = Math.floor((ck - Qk) / Hk) * Jk + Math.floor((Gk - hk) / Hk);
-         kk === pk || kk <= nk[xk] || (nk[xk] = kk, Mk.data.set(gk.subarray(3 * mk, 3 * mk + 3), 4 * xk), Mk.data[4 * xk + 3] = 255)
-       }));
-       return jk.putImageData(Mk, 0, 0), {
-         maxX: Gk,
-         minZ: Qk,
-         width: Jk * Hk,
-         depth: dk * Hk,
-         canvas: Zk
-       }
+       }), [GV, FV])
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L225-L228` → after: `L1499-L1505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1499-L1505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/174.js#L1499-L1505) · [Before (L225-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/174.js#L225-L228)

```diff
-     function Lk() {
-       return new Promise((kk => {
-         setTimeout(kk, 0)
-       }))
+     function iV(VV, GV, FV) {
+       return (0, kV.i)(VV, GV, function(VV) {
+         return 6e4 * Math.ceil(VV / 6e4)
+       }(FV), {
+         month: "short",
+         day: "numeric"
+       })
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L231` → after: `L1508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/174.js#L1508) · [Before (L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/174.js#L231)

```diff
-   43317: (kk, mk, Gk) => {
+   10120: (VV, GV, FV) => {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L233` → after: `L1510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/174.js#L1510) · [Before (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/174.js#L233)

```diff
-       b: () => hk
+       e: () => iV
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L235-L240` → after: `L1512-L1528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1512-L1528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/174.js#L1512-L1528) · [Before (L235-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/174.js#L235-L240)

```diff
-     var Qk = Gk(43323);
-     async function hk() {
-       const {
-         averageColors: kk
-       } = await Gk.e(9).then((() => Gk(39389)));
-       return new Qk.c(kk)
+     var kV = FV(1565);
+ 
+     function iV(VV, GV, FV) {
+       const iV = (0, kV.p)(VV, GV),
+         lV = FV.map((VV => {
+           let {
+             membershipName: GV,
+             game: FV
+           } = VV;
+           return null === FV ? GV : (0, kV.A)(iV, "memberCores:membershipInGame", {
+             membership: GV,
+             game: FV.name
+           })
+         }));
+       return new Intl.ListFormat(iV, {
+         type: "conjunction"
+ ... (1 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L243` → after: `L1531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/174.js#L1531) · [Before (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/174.js#L243)

```diff
-   43323: (kk, mk, Gk) => {
+   10066: (VV, GV, FV) => {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L245-L246` → after: `L1533-L1535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1533-L1535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/174.js#L1533-L1535) · [Before (L245-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/174.js#L245-L246)

```diff
-       c: () => Hk,
-       f: () => xk
+       b: () => dV,
+       f: () => MV,
+       j: () => XV
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L248-L257` → after: `L1537-L1548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1537-L1548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/174.js#L1537-L1548) · [Before (L248-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/174.js#L248-L257)

```diff
-     var Qk = Gk(9761);
-     const hk = {
-         Water: [63, 118, 228],
-         Lava: [232, 110, 30]
-       },
-       ck = [150, 150, 150],
-       xk = -2147483648;
-     class Hk {
-       constructor(kk) {
-         this.averages = kk, this.byId = new Map
+     var kV = FV(76),
+       iV = FV(4722),
+       lV = FV(2019),
+       fV = FV(2223),
+       KV = FV(1472),
+       yV = FV(1475);
+     class IV extends iV.d {
+       constructor() {
+         super("MemberCore delegations", ((VV, GV) => lV.e.makeSocialApiRequest("/social/membercores/mine", VV, {}, {
+           retries: GV ? 0 : 1,
+           minTimeout: 3e3
+         })))
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L259-L267` → after: `L1550-L1551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1550-L1551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/174.js#L1550-L1551) · [Before (L259-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/174.js#L259-L267)

```diff
-       get(kk) {
-         var mk, Gk, xk, Hk, Jk;
-         const dk = this.byId.get(kk);
-         if (void 0 !== dk) return dk;
-         const Zk = null !== (mk = null === (Gk = Qk.g[kk]) || void 0 === Gk ? void 0 : Gk.name) && void 0 !== mk ? mk : "",
-           jk = Zk.split("|")[0],
-           Mk = null !== (xk = this.averages[Zk]) && void 0 !== xk ? xk : this.averages[jk],
-           nk = null !== (Hk = null !== (Jk = null === Mk || void 0 === Mk ? void 0 : Mk[0]) && void 0 !== Jk ? Jk : hk[jk]) && void 0 !== Hk ? Hk : 0 === (null === Mk || void 0 === Mk ? void 0 : Mk.length) ? null : ck;
-         return this.byId.set(kk, nk), nk
+       refetchWhileShown() {
+         return this.watchAccount(), this.refreshOnPush(fV.c, "memberships")
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L269-L272` → after: `L1553-L1564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1553-L1564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/174.js#L1553-L1564) · [Before (L269-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/174.js#L269-L272)

```diff
-       getDrawnIds() {
-         const kk = new Uint8Array(65536);
-         for (let mk = 1; mk < 65536; mk++) void 0 !== Qk.g[mk] && null !== this.get(mk) && (kk[mk] = 1);
-         return kk
+       async end(VV) {
+         const GV = {
+             delegationId: VV
+           },
+           FV = await this.send("/social/membercores/end", GV);
+         return "ended" === FV.outcome && this.refresh(), FV
+       }
+       async endLockNow(VV) {
+         const GV = {
+           delegationId: VV
+         };
+         await this.send("/social/membercores/end-lock-now", GV), this.refresh()
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L274-L280` → after: `L1566-L1570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1566-L1570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/174.js#L1566-L1570) · [Before (L274-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/174.js#L274-L280)

```diff
-       drawPixel(kk, mk, Gk, Qk, hk, ck) {
-         const Hk = function(kk, mk, Gk) {
-             const Qk = kk - mk + (kk - Gk);
-             return Math.max(.65, Math.min(1.2, .97 + .055 * Qk))
-           }(Qk, hk === xk ? Qk : hk, ck === xk ? Qk : ck),
-           Jk = this.get(Gk);
-         kk[mk] = Jk[0] * Hk, kk[mk + 1] = Jk[1] * Hk, kk[mk + 2] = Jk[2] * Hk, kk[mk + 3] = 255
+       async send(VV, GV) {
+         return await lV.e.makeSocialApiRequest(VV, await yV.userContextManager.getCurrentUserContext(), GV, {
+           retries: 0,
+           minTimeout: 3e3
+         })
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L284` → after: `L1591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/174.js#L1591) · [Before (L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/174.js#L284)

```diff
-   9886: (kk, mk, Gk) => {
+   10068: (VV, GV, FV) => {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L287` → after: `L1594-L1598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1594-L1598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/174.js#L1594-L1598) · [Before (L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/174.js#L287)

```diff
-       d: () => ck
+       d: () => IV,
+       e: () => fV,
+       h: () => dV,
+       i: () => KV,
+       k: () => lV
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L289-L291` → after: `L1600-L1642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1600-L1642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/174.js#L1600-L1642) · [Before (L289-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/174.js#L289-L291)

```diff
-     var Qk = Gk(9799);
-     const hk = "Air",
-       ck = Object.freeze(new Qk.d(hk, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
+     var kV = FV(2762),
+       iV = FV(10071);
+ 
+     function lV(VV, GV) {
+       var FV;
+       return null !== (FV = VV.find((VV => VV.cores >= GV))) && void 0 !== FV ? FV : null
+     }
+ 
+     function fV(VV) {
+       return VV.flatMap((VV => {
+         const GV = (0, kV.I)(VV.productId);
+         return null === GV ? (console.warn(`Billing: the MemberCores placement sells ${VV.productId}, which is no MemberCore plan`), []) : [{
+           cores: GV,
+           pkg: VV
+         }]
+       })).sort(((VV, GV) => VV.cores - GV.cores))
+ ... (27 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L293-L294` → after: `L1644-L1656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1644-L1656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/174.js#L1644-L1656) · [Before (L293-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/174.js#L293-L294)

```diff
-   43300: (kk, mk, Gk) => {
-     var Qk = Gk(43308);
+   10076: (VV, GV, FV) => {
+     FV.d(GV, {
+       e: () => RV,
+       g: () => LV,
+       k: () => MV
+     });
+     var kV = FV(76),
+       iV = FV(2762),
+       lV = FV(5104),
+       fV = FV(2727),
+       KV = FV(10066),
+       yV = FV(10068),
+       IV = FV(5334);
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L297-L299` → after: `L1659-L1675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1659-L1675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/174.js#L1659-L1675) · [Before (L297-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/174.js#L297-L299)

```diff
-       for (var mk, Gk, hk = 0, ck = kk.length, xk = 0; xk < kk.length;) {
-         for (mk = kk[xk], Gk = 0; xk < ck && kk[xk] === mk;) ++xk, ++Gk;
-         hk += Qk.log2(Gk) / 7 | 0, hk += Qk.log2(mk >>> 0) / 7 | 0, hk += 2
+       return null !== VV && VV.info.store === (0, fV.getBillingStore)()
+     }
+ 
+     function XV(VV) {
+       return (0, kV.useMemo)((() => null === VV ? [] : (0, yV.b)(VV)), [VV])
+     }
+ 
+     function MV(VV) {
+       let {
+         subscription: GV,
+         reload: FV
+       } = VV;
+       const kV = XV(dV(GV) ? GV.actions.changeTo : null);
+       return null === GV || 0 === kV.length ? null : {
+         subscription: GV,
+         levels: kV,
+ ... (1 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L303-L311` → after: `L1678-L1690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1678-L1690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/174.js#L1678-L1690) · [Before (L303-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/174.js#L303-L311)

```diff
-     mk.size = hk, mk.encode = function(kk, mk) {
-       mk || (mk = new Uint8Array(hk(kk)));
-       for (var Gk, Qk, ck = 0, xk = mk.length, Hk = 0; Hk < kk.length;) {
-         for (Gk = kk[Hk], Qk = 0; Hk < kk.length && kk[Hk] === Gk;) ++Hk, ++Qk;
-         for (; ck < xk && Qk >= 128;) mk[ck++] = 128 + (127 & Qk), Qk >>>= 7;
-         if (ck >= xk) throw new Error("RLE buffer overflow");
-         for (mk[ck++] = Qk, Gk >>>= 0; ck < xk && Gk >= 128;) mk[ck++] = 128 + (127 & Gk), Gk >>>= 7;
-         if (ck >= xk) throw new Error("RLE buffer overflow");
-         mk[ck++] = Gk
+ 
+     function LV(VV) {
+       let {
+         subscription: GV
+       } = VV;
+       const FV = dV(GV),
+         kV = XV(FV ? GV.actions.changeAtRenewalTo : null),
+         lV = FV ? GV.info.pendingProductId : null,
+         fV = null === lV ? null : (0, iV.I)(lV);
+       return null === GV || 0 === kV.length && null === fV ? null : {
+         subscription: GV,
+         levels: kV,
+         movingTo: fV
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L313-L321` → after: `L1692-L1885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1692-L1885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/174.js#L1692-L1885) · [Before (L313-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/174.js#L313-L321)

```diff
-       return mk
-     }, mk.decode = function(kk, mk) {
-       for (var Gk, Qk, hk, ck, xk = mk.length, Hk = kk.length, Jk = 0, dk = 0; dk < Hk;) {
-         for (Gk = 0, Qk = 0; dk < Hk && kk[dk] >= 128;) Gk += (127 & kk[dk++]) << Qk, Qk += 7;
-         if (Gk += kk[dk++] << Qk, dk >= Hk) throw new Error("RLE buffer underrun");
-         if (Jk + Gk > xk) throw new Error("Chunk buffer overflow");
-         for (hk = 0, Qk = 0; dk < Hk && kk[dk] >= 128;) hk += (127 & kk[dk++]) << Qk, Qk += 7;
-         if (dk >= Hk) throw new Error("RLE buffer underrun");
-         for (hk += kk[dk++] << Qk, ck = 0; ck < Gk; ++ck) mk[Jk++] = hk
+     }
+     const jV = {
+       placementId: iV.J,
+       plan: {
+         item: iV.J
+       },
+       loadPreview: null
+     };
+ 
+     function RV(VV) {
+       let {
+         inPopup: GV = !1
+       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       const FV = (0, fV.useMemberCorePlansSold)(),
+         {
+           offer: dV,
+ ... (178 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L326-L342` → after: `L1919-L2122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1919-L2122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/174.js#L1919-L2122) · [Before (L326-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/174.js#L326-L342)

```diff
-   43308: (kk, mk) => {
-     function Gk(kk) {
-       var mk = 32;
-       return (kk &= -kk) && mk--, 65535 & kk && (mk -= 16), 16711935 & kk && (mk -= 8), 252645135 & kk && (mk -= 4), 858993459 & kk && (mk -= 2), 1431655765 & kk && (mk -= 1), mk
-     }
-     mk.INT_BITS = 32, mk.INT_MAX = 2147483647, mk.INT_MIN = -1 << 31, mk.sign = function(kk) {
-       return (kk > 0) - (kk < 0)
-     }, mk.abs = function(kk) {
-       var mk = kk >> 31;
-       return (kk ^ mk) - mk
-     }, mk.min = function(kk, mk) {
-       return mk ^ (kk ^ mk) & -(kk < mk)
-     }, mk.max = function(kk, mk) {
-       return kk ^ (kk ^ mk) & -(kk < mk)
-     }, mk.isPow2 = function(kk) {
-       return !(kk & kk - 1) && !!kk
- ... (1 more removed lines; see GitHub link above)
+   9951: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => kV
+     });
+     const kV = {
+       "skyblock:forged:astral-astral-astral": {
+         name: "Heart of the Cosmos",
+         lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
+         damageMultiplier: 1.8,
+         cooldownMultiplier: .8,
+         ability: "starfall"
+       },
+       "skyblock:forged:astral-moonstone-sanguine": {
+         name: "Eclipse Edge",
+         lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
+         damageMultiplier: 1.7,
+ ... (188 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L344-L363` → after: `L2124-L2141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R2124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L2124-L2141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/174.js#L2124-L2141) · [Before (L344-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/174.js#L344-L363)

```diff
-       return mk = (kk > 65535) << 4, mk |= Gk = ((kk >>>= mk) > 255) << 3, mk |= Gk = ((kk >>>= Gk) > 15) << 2, (mk |= Gk = ((kk >>>= Gk) > 3) << 1) | (kk >>>= Gk) >> 1
-     }, mk.log10 = function(kk) {
-       return kk >= 1e9 ? 9 : kk >= 1e8 ? 8 : kk >= 1e7 ? 7 : kk >= 1e6 ? 6 : kk >= 1e5 ? 5 : kk >= 1e4 ? 4 : kk >= 1e3 ? 3 : kk >= 100 ? 2 : kk >= 10 ? 1 : 0
-     }, mk.popCount = function(kk) {
-       return 16843009 * ((kk = (858993459 & (kk -= kk >>> 1 & 1431655765)) + (kk >>> 2 & 858993459)) + (kk >>> 4) & 252645135) >>> 24
-     }, mk.countTrailingZeros = Gk, mk.nextPow2 = function(kk) {
-       return kk += 0 === kk, --kk, kk |= kk >>> 1, kk |= kk >>> 2, kk |= kk >>> 4, kk |= kk >>> 8, (kk |= kk >>> 16) + 1
-     }, mk.prevPow2 = function(kk) {
-       return kk |= kk >>> 1, kk |= kk >>> 2, kk |= kk >>> 4, kk |= kk >>> 8, (kk |= kk >>> 16) - (kk >>> 1)
-     }, mk.parity = function(kk) {
-       return kk ^= kk >>> 16, kk ^= kk >>> 8, kk ^= kk >>> 4, 27030 >>> (kk &= 15) & 1
-     };
-     var Qk = new Array(256);
-     ! function(kk) {
-       for (var mk = 0; mk < 256; ++mk) {
-         var Gk = mk,
- ... (4 more removed lines; see GitHub link above)
+       return ("GrayscaleArmour" === (null === (GV = (0, fV.d)(iV.m, VV)) || void 0 === GV ? void 0 : GV.type) || Object.hasOwn(lV.b, VV)) && null !== (FV = (0, lV.d)(VV)) && void 0 !== FV ? FV : null
+     }
+   },
+   10071: (VV, GV, FV) => {
+     function kV(VV, GV) {
+       let FV = function(VV) {
+         let GV = 0;
+         for (const {
+             cores: FV
+           }
+           of VV) GV += FV;
+         return GV
+       }(VV);
+       const kV = [],
+         iV = [...VV].sort(((VV, GV) => GV.startedAt - VV.startedAt));
+       for (const lV of iV) {
+ ... (2 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L365-L377` → after: `L2143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R2143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L2143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/174.js#L2143) · [Before (L365-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/174.js#L365-L377)

```diff
-     }(Qk), mk.reverse = function(kk) {
-       return Qk[255 & kk] << 24 | Qk[kk >>> 8 & 255] << 16 | Qk[kk >>> 16 & 255] << 8 | Qk[kk >>> 24 & 255]
-     }, mk.interleave2 = function(kk, mk) {
-       return (kk = 1431655765 & ((kk = 858993459 & ((kk = 252645135 & ((kk = 16711935 & ((kk &= 65535) | kk << 8)) | kk << 4)) | kk << 2)) | kk << 1)) | (mk = 1431655765 & ((mk = 858993459 & ((mk = 252645135 & ((mk = 16711935 & ((mk &= 65535) | mk << 8)) | mk << 4)) | mk << 2)) | … [truncated]
-     }, mk.deinterleave2 = function(kk, mk) {
-       return (kk = 65535 & ((kk = 16711935 & ((kk = 252645135 & ((kk = 858993459 & ((kk = kk >>> mk & 1431655765) | kk >>> 1)) | kk >>> 2)) | kk >>> 4)) | kk >>> 16)) << 16 >> 16
-     }, mk.interleave3 = function(kk, mk, Gk) {
-       return kk = 1227133513 & ((kk = 3272356035 & ((kk = 251719695 & ((kk = 4278190335 & ((kk &= 1023) | kk << 16)) | kk << 8)) | kk << 4)) | kk << 2), (kk |= (mk = 1227133513 & ((mk = 3272356035 & ((mk = 251719695 & ((mk = 4278190335 & ((mk &= 1023) | mk << 16)) | mk << 8)) | m … [truncated]
-     }, mk.deinterleave3 = function(kk, mk) {
-       return (kk = 1023 & ((kk = 4278190335 & ((kk = 251719695 & ((kk = 3272356035 & ((kk = kk >>> mk & 1227133513) | kk >>> 2)) | kk >>> 4)) | kk >>> 8)) | kk >>> 16)) << 22 >> 22
-     }, mk.nextCombination = function(kk) {
-       var mk = kk | kk - 1;
-       return mk + 1 | (~mk & -~mk) - 1 >>> Gk(kk) + 1
+       return kV
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/175.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/175.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff)

#### 1. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/175.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/175.js#L4)

```diff
-   43909: (kk, mk, Gk) => {
+   43260: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L6-L8` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/175.js#L6-L8) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/175.js#L6-L8)

```diff
-       FORMER_BLOCK_IMAGE_NAMES: () => Qk,
-       textureAnimationData: () => hk.m,
-       textureNameToIndex: () => hk.o
+       emptyColumnHeight: () => wV,
+       loadHeatmapSchematic: () => oV,
+       readSchematicBlocks: () => OV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L10-L13` → after: `L10-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L10-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/175.js#L10-L231) · [Before (L10-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/175.js#L10-L13)

```diff
-     const Qk = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((kk => [kk, `${kk}_block`])));
-     var hk = Gk(9761)
-   },
-   9886: (kk, mk, Gk) => {
+     var kV = FV(3449),
+       iV = FV.n(kV),
+       lV = FV(3408),
+       fV = FV(43267),
+       KV = FV(948),
+       yV = FV(9799),
+       IV = FV(43285);
+     const dV = [{
+         name: "x",
+         type: "int"
+       }, {
+         name: "y",
+         type: "int"
+       }, {
+         name: "z",
+         type: "int"
+ ... (206 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L15-L16` → after: `L233-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L233-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/175.js#L233-L246) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/175.js#L15-L16)

```diff
-       b: () => hk,
-       d: () => ck
+       e: () => iV
+     });
+     var kV = FV(43292);
+     async function iV() {
+       const {
+         averageColors: VV
+       } = await FV.e(9).then((() => FV(39539)));
+       return new kV.d(VV)
+     }
+   },
+   43292: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => KV,
+       f: () => fV
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L20` → after: `L291-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L291-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/175.js#L291-L378) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/175.js#L20)

```diff
-       ck = Object.freeze(new Qk.d(hk, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
+       lV = Object.freeze(new kV.g(iV, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
+   },
+   43267: (VV, GV, FV) => {
+     var kV = FV(43276);
+ 
+     function iV(VV) {
+       for (var GV, FV, iV = 0, lV = VV.length, fV = 0; fV < VV.length;) {
+         for (GV = VV[fV], FV = 0; fV < lV && VV[fV] === GV;) ++fV, ++FV;
+         iV += kV.log2(FV) / 7 | 0, iV += kV.log2(GV >>> 0) / 7 | 0, iV += 2
+       }
+       return iV
+     }
+     GV.size = iV, GV.encode = function(VV, GV) {
+       GV || (GV = new Uint8Array(iV(VV)));
+       for (var FV, kV, lV = 0, fV = GV.length, KV = 0; KV < VV.length;) {
+         for (FV = VV[KV], kV = 0; KV < VV.length && VV[KV] === FV;) ++KV, ++kV;
+ ... (72 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/176.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/176.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/176.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/176.js#L4)

```diff
-   43021: (kk, mk, Gk) => {
+   43867: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L6-L11` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/176.js#L6-L8) · [Before (L6-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/176.js#L6-L11)

```diff
-       getBlockFaces: () => Mk,
-       getBlockTextureUrl: () => nk,
-       getIngameIconUrl: () => Uk,
-       getItemIconUrl: () => Xk,
-       getItemTextureUrl: () => ek,
-       getParticleTextureUrl: () => gk
+       FORMER_BLOCK_IMAGE_NAMES: () => kV,
+       textureAnimationData: () => iV.v,
+       textureNameToIndex: () => iV.z
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L13-L81` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/176.js#L10-L11) · [Before (L13-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/176.js#L13-L81)

```diff
-     var Qk = Gk(9852),
-       hk = Gk(9752),
-       ck = Gk(13507),
-       xk = Gk(6147);
-     const Hk = new Set,
-       Jk = new Set;
-     let dk = null;
- 
-     function Zk(kk) {
-       Hk.has(kk) || (Hk.add(kk), Jk.add(kk), dk ??= setTimeout((() => {
-         console.warn(`Default textures: no default texture for ${Jk.size} names`, [...Jk]), Jk.clear(), dk = null
-       }), 1e3))
-     }
- 
-     function jk(kk, mk) {
-       try {
- ... (53 more removed lines; see GitHub link above)
+     const kV = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((VV => [VV, `${VV}_block`])));
+     var iV = FV(9799)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L83` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/176.js#L13) · [Before (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/176.js#L83)

```diff
-   9903: (kk, mk, Gk) => {
+   9924: (VV, GV, FV) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L85` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/176.js#L15-L16) · [Before (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/176.js#L85)

```diff
-       b: () => Qk
+       d: () => iV,
+       e: () => lV
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L87-L245` → after: `L18-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/176.js#L18-L20) · [Before (L87-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/176.js#L87-L245)

```diff
-     const Qk = {
-       "skyblock:forged:astral-astral-astral": {
-         name: "Heart of the Cosmos",
-         lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
-         damageMultiplier: 1.8,
-         cooldownMultiplier: .8,
-         ability: "starfall"
-       },
-       "skyblock:forged:astral-moonstone-sanguine": {
-         name: "Eclipse Edge",
-         lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
-         damageMultiplier: 1.7,
-         cooldownMultiplier: .81,
-         ability: "eclipseField"
-       },
-       "skyblock:forged:astral-diamond-moonstone": {
- ... (143 more removed lines; see GitHub link above)
+     var kV = FV(9845);
+     const iV = "Air",
+       lV = Object.freeze(new kV.g(iV, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/177.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/177.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703)

#### 1. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L4` → after: `L4-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L4-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/177.js#L4-L83) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/177.js#L4)

```diff
-   65786: (kk, mk, Gk) => {
+   42988: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       getBlockFaces: () => MV,
+       getBlockTextureUrl: () => LV,
+       getIngameIconUrl: () => eV,
+       getItemIconUrl: () => RV,
+       getItemTextureUrl: () => jV,
+       getParticleTextureUrl: () => gV
+     });
+     var kV = FV(9874),
+       iV = FV(9791),
+       lV = FV(13530),
+       fV = FV(6152);
+     const KV = new Set,
+       yV = new Set;
+     let IV = null;
+ ... (64 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L6-L71` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/177.js#L85) · [Before (L6-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/177.js#L6-L71)

```diff
-       c: () => xk
-     });
-     var Qk = Gk(65791),
-       hk = Gk(1322);
-     const ck = 1.5;
- 
-     function xk(kk) {
-       let {
-         zoom: mk,
-         zoomInLabel: Gk,
-         zoomOutLabel: xk
-       } = kk;
-       return (0, hk.jsxs)("div", {
-         className: "ClientGameMapZoomControls",
-         children: [(0, hk.jsx)("button", {
-           type: "button",
- ... (50 more removed lines; see GitHub link above)
+       d: () => kV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L74-L98` → after: `L88-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L88-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/177.js#L88-L243) · [Before (L74-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/177.js#L74-L98)

```diff
-         zoom: 1,
-         x: 0,
-         y: 0
-       },
-       hk = 12,
-       ck = {
-         x0: 0,
-         y0: 0,
-         x1: 1,
-         y1: 1
-       },
-       xk = .45;
- 
-     function Hk(kk, mk, Gk) {
-       return Math.min(Gk, Math.max(mk, kk))
-     }
- ... (9 more removed lines; see GitHub link above)
+       "skyblock:forged:astral-astral-astral": {
+         name: "Heart of the Cosmos",
+         lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
+         damageMultiplier: 1.8,
+         cooldownMultiplier: .8,
+         ability: "starfall"
+       },
+       "skyblock:forged:astral-moonstone-sanguine": {
+         name: "Eclipse Edge",
+         lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
+         damageMultiplier: 1.7,
+         cooldownMultiplier: .81,
+         ability: "eclipseField"
+       },
+       "skyblock:forged:astral-diamond-moonstone": {
+         name: "Starcutter",
+ ... (140 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/178.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/178.js` (35 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/178.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/178.js#L4)

```diff
-   9988: (kk, mk, Gk) => {
+   42367: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L6-L7` → after: `L6-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/178.js#L6-L12) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/178.js#L6-L7)

```diff
-       b: () => Hk,
-       f: () => Jk
+       e: () => eV,
+       f: () => YV,
+       i: () => LV,
+       m: () => oV,
+       o: () => MV,
+       q: () => wV,
+       t: () => gV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L9-L12` → after: `L14-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L14-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/178.js#L14-L29) · [Before (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/178.js#L9-L12)

```diff
-     var Qk = Gk(4999),
-       hk = Gk(3999),
-       ck = Gk(5236),
-       xk = Gk(1322);
+     var kV = FV(39246),
+       iV = FV(4327),
+       lV = FV(4334),
+       fV = FV(12809),
+       KV = FV(1966),
+       yV = FV(6679),
+       IV = FV(76),
+       dV = FV(89),
+       XV = FV(1444);
+ 
+     function MV() {
+       var VV;
+       return (0, KV.f)(iV.d, (0, iV.A)()), (0, XV.jsx)(XV.Fragment, {
+         children: null === (VV = (0, iV.A)()) || void 0 === VV ? void 0 : VV.content
+       })
+     }
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L16` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/178.js#L34) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/178.js#L16)

```diff
-         item: mk
+         show: FV
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L18-L42` → after: `L36-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L36-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/178.js#L36-L44) · [Before (L18-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/178.js#L18-L42)

```diff
-       if ("giftVoucher" === mk.kind) {
-         const kk = (0, Qk.b)(mk.pack);
-         return null === kk ? null : (0, xk.jsx)("img", {
-           className: "MetaInventoryItemArtPicture",
-           src: kk,
-           alt: "",
-           draggable: !1
-         })
-       }
-       const Gk = function(kk) {
-         switch (kk.kind) {
-           case "xpBoost":
-             return {
-               kind: "xpBoost", multiplier: kk.multiplier
-             };
-           case "gameGold":
- ... (9 more removed lines; see GitHub link above)
+       (0, KV.f)(iV.d, (0, iV.A)());
+       const yV = null === (GV = (0, iV.A)()) || void 0 === GV ? void 0 : GV.menu;
+       return (0, IV.useEffect)((() => {
+         var VV;
+         FV || (null === yV || void 0 === yV || null === (VV = yV.onClose) || void 0 === VV || VV.call(yV), (0, lV.p)())
+       }), [FV, yV]), (0, IV.useEffect)((() => FV ? (0, fV.h)(lV.w, lV.i) : void 0), [FV]), (0, XV.jsx)(kV.b, {
+         showing: FV,
+         globallyUniqueKey: "clientGameMenu",
+         children: null === yV || void 0 === yV ? void 0 : yV.content
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L46-L66` → after: `L49-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L49-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/178.js#L49-L51) · [Before (L46-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/178.js#L46-L66)

```diff
-     function Jk(kk, mk) {
-       switch (kk.kind) {
-         case "giftVoucher":
-           return {
-             title: (0, hk.h)(kk.pack), detail: mk("metaInventory:voucherDetail")
-           };
-         case "xpBoost":
-           return {
-             title: mk("metaInventory:xpBoostTitle", {
-               multiplier: kk.multiplier
-             }), detail: mk("metaInventory:xpBoostDetail", {
-               minutes: kk.minutes
-             })
-           };
-         case "gameGold":
-           return {
- ... (5 more removed lines; see GitHub link above)
+     function RV(VV) {
+       let GV = jV.get(VV);
+       return GV || (GV = new yV.b, jV.set(VV, GV)), GV
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L100-L101` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/178.js#L56) · [Before (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/178.js#L100-L101)

```diff
-         item: mk,
-         close: Gk
+         placement: GV = "bottom"
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L103-L228` → after: `L58-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L58-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/178.js#L58-L64) · [Before (L103-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/178.js#L103-L228)

```diff
-       const {
-         t: hk
-       } = (0, xk.F)(), {
-         userContext: ck
-       } = (0, nk.b)(), {
-         friends: dk
-       } = (0, Uk.k)(), Zk = (0, Qk.useMemo)((() => (0, Uk.f)(dk).slice(0, 5)), [dk]), [Mk, ek] = (0, Qk.useState)(""), [gk, Ik] = (0, Qk.useState)(null), [Tk, vk] = (0, Qk.useState)(null), Sk = (0, Qk.useRef)(null), uk = (0, Rk.i)(), {
-         suggestions: Dk,
-         loaded: ak
-       } = (0, Rk.k)({
-         selfName: ck.getPlayerName(),
-         max: uk ? void 0 : 0
-       }), [wk, Ek] = (0, Qk.useState)(null), {
-         showPicker: Yk,
-         showChooseFriendLink: Ok,
-         typeNameInstead: Kk,
- ... (110 more removed lines; see GitHub link above)
+       const FV = (0, IV.useRef)(null);
+       return (0, IV.useLayoutEffect)((() => RV(GV).claim(FV.current)), [GV]), (0, XV.jsx)("div", {
+         ref: FV,
+         id: `clientGameHud-${GV}`,
+         style: {
+           display: "contents"
+         }
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L233-L240` → after: `L68-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L68-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/178.js#L68-L91) · [Before (L233-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/178.js#L233-L240)

```diff
-     function vk(kk, mk, Gk) {
-       if (null === kk.expiresAt) return mk("metaInventory:noExpiry");
-       if (kk.expiresAt <= Gk) return mk("metaInventory:expired");
-       const Qk = (0, Tk.e)(Math.ceil((kk.expiresAt - Gk) / 6e4));
-       return "blockPass" === kk.source ? mk("metaInventory:expiresWithSeason", {
-         time: Qk
-       }) : mk("metaInventory:expiresIn", {
-         time: Qk
+     function gV(VV) {
+       return (0, yV.f)(RV(VV))
+     }
+ 
+     function YV(VV) {
+       let {
+         children: GV,
+         placement: FV = "bottom"
+       } = VV;
+       const kV = gV(FV);
+       return kV ? (0, dV.createPortal)(GV, kV) : null
+     }
+     const wV = new yV.b;
+ 
+     function oV() {
+       const VV = (0, yV.f)(wV);
+ ... (8 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L243` → after: `L94-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L94-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/178.js#L94-L100) · [Before (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/178.js#L243)

```diff
-     var Sk = Gk(9994);
+   },
+   39246: (VV, GV, FV) => {
+     FV.d(GV, {
+       b: () => lV
+     });
+     var kV = FV(7025),
+       iV = FV(7008);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L247-L249` → after: `L104-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L104-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/178.js#L104-L109) · [Before (L247-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/178.js#L247-L249)

```diff
-         item: mk,
-         busy: Gk,
-         onAct: Qk
+         children: GV,
+         showing: FV,
+         globallyUniqueKey: lV,
+         alwaysMountChildren: fV = !1,
+         doGameplayStartStopOnShow: KV = !0,
+         keepsMovement: yV = !1
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L251-L272` → after: `L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/178.js#L111) · [Before (L251-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/178.js#L251-L272)

```diff
-       const {
-         t: hk
-       } = (0, xk.F)(), ck = () => {
-         Qk(mk)
-       };
-       switch (mk.kind) {
-         case "xpBoost":
-           return (0, ik.jsx)(jk.k, {
-             className: "MetaInventoryItemAction",
-             disabled: Gk,
-             onClick: ck,
-             children: hk("metaInventory:use")
-           });
-         case "giftVoucher":
-         case "gameGold":
-           return (0, ik.jsx)(jk.d, {
- ... (6 more removed lines; see GitHub link above)
+       return (0, iV.e)(!0, FV, lV, yV), (0, kV.d)(KV, FV), FV || fV ? GV : null
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L274` → after: `L113-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L113-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/178.js#L113-L140) · [Before (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/178.js#L274)

```diff
-     const Dk = new Set;
+   },
+   12809: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => lV,
+       h: () => iV
+     });
+     let kV = null;
+     const iV = function(VV) {
+         const GV = {
+           cycle: VV,
+           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
+         };
+         return kV = GV, () => {
+           kV === GV && (kV = null)
+         }
+       },
+ ... (12 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L278-L281` → after: `L144-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L144-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/178.js#L144-L146) · [Before (L278-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/178.js#L278-L281)

```diff
-         stack: mk,
-         busy: Gk,
-         newIds: hk,
-         onAct: ck
+         zoom: GV,
+         zoomInLabel: FV,
+         zoomOutLabel: fV
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L292-L311` → after: `L149-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L149-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/178.js#L149-L155) · [Before (L292-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/178.js#L292-L311)

```diff
-         className: "MetaInventoryItem",
-         onClick: Xk,
-         children: [Mk && (0, ik.jsx)("span", {
-           className: "MetaInventoryItemNew",
-           children: Hk("metaInventory:new")
-         }), (0, ik.jsxs)("div", {
-           className: "MetaInventoryItemArt",
-           children: [(0, ik.jsx)(Pk.b, {
-             item: Zk
-           }), mk.items.length > 1 && (0, ik.jsxs)("span", {
-             className: "MetaInventoryItemCount SmallTextBold",
-             children: ["\xd7", mk.items.length]
-           })]
-         }), (0, ik.jsxs)("div", {
-           ...(0, jk.pb)(),
-           "data-pad-focusable": !0,
- ... (4 more removed lines; see GitHub link above)
+         className: "ClientGameMapZoomControls",
+         children: [(0, iV.jsx)("button", {
+           type: "button",
+           "aria-label": FV,
+           disabled: GV.view.zoom >= kV.b,
+           onClick: () => {
+             GV.zoomBy(lV)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L313-L326` → after: `L157-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L157-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/178.js#L157-L163) · [Before (L313-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/178.js#L313-L326)

```diff
-           children: [(0, ik.jsx)("div", {
-             className: "MetaInventoryItemTitle",
-             children: nk
-           }), (0, ik.jsx)("div", {
-             className: "MetaInventoryItemDetail",
-             children: ek
-           }), Jk && (0, ik.jsx)("div", {
-             className: "MetaInventoryItemDetail",
-             children: vk(Zk, Hk, Date.now())
-           })]
-         }), (0, ik.jsx)("div", {
-           className: "MetaInventoryItemActionSlot",
-           onClick: kk => {
-             kk.stopPropagation()
+           children: "+"
+         }), (0, iV.jsx)("button", {
+           type: "button",
+           "aria-label": fV,
+           disabled: GV.view.zoom <= 1,
+           onClick: () => {
+             GV.zoomBy(1 / lV)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L328-L332` → after: `L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/178.js#L165) · [Before (L328-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/178.js#L328-L332)

```diff
-           children: (0, ik.jsx)(uk, {
-             item: Zk,
-             busy: Gk,
-             onAct: ck
-           })
+           children: "\u2212"
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L339` → after: `L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/178.js#L278) · [Before (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/178.js#L339)

```diff
-         boost: mk
+         icon: GV
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L341-L343` → after: `L280-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L280-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/178.js#L280-L282) · [Before (L341-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/178.js#L341-L343)

```diff
-       const {
-         t: Gk
-       } = (0, xk.F)();
+       const FV = (0, kV.useCallback)((VV => {
+         null === VV || void 0 === VV || VV.replaceChildren((0, iV.b)(GV))
+       }), [GV]);
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L345-L349` → after: `L284-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L284-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/178.js#L284-L285) · [Before (L345-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/178.js#L345-L349)

```diff
-         className: "MetaInventorySectionNote",
-         children: Gk("metaInventory:running", {
-           multiplier: mk.multiplier,
-           minutes: Math.max(1, Math.ceil(mk.endsInMs / 6e4))
-         })
+         className: "SkyblockMapIconSlot",
+         ref: FV
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L354-L376` → after: `L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/178.js#L406) · [Before (L354-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/178.js#L354-L376)

```diff
-       let {
-         title: mk,
-         stacks: Gk,
-         busy: Qk,
-         newIds: hk,
-         onAct: ck,
-         note: xk
-       } = kk;
-       return 0 === Gk.length ? null : (0, ik.jsxs)("section", {
-         className: "MetaInventorySection",
-         children: [(0, ik.jsxs)("h2", {
-           className: "MetaInventorySectionTitle SmallTextBold",
-           children: [mk, xk]
-         }), (0, ik.jsx)("div", {
-           className: "MetaInventoryGrid",
-           children: Gk.map((kk => (0, ik.jsx)(ak, {
- ... (7 more removed lines; see GitHub link above)
+       return Object.hasOwn(oV, VV) || VV.startsWith("npc_")
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L379` → after: `L409-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L409-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/178.js#L409-L426) · [Before (L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/178.js#L379)

```diff
-     function Yk() {
+     function qV(VV) {
+       var GV;
+       const FV = null !== (GV = oV[VV]) && void 0 !== GV ? GV : VV.startsWith("npc_") ? fV : jV;
+       if ("portal" !== VV) return OV(FV, "SkyblockMapIcon");
+       const kV = document.createElement("span");
+       kV.className = "SkyblockMapIcon Portal";
+       const iV = document.createElement("span");
+       return iV.className = "SkyblockMapIconTint", iV.style.maskImage = iV.style.webkitMaskImage = `url("${XV}")`, kV.append(OV(FV, "SkyblockMapIconLayer"), iV, OV(XV, "SkyblockMapIconLayer SkyblockMapIconShade")), kV
+     }
+   },
+   65719: (VV, GV, FV) => {
+     FV.d(GV, {
+       e: () => lV
+     });
+     var kV = FV(5743),
+       iV = FV(1565);
+ ... (2 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L382-L512` → after: `L429-L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L429-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/178.js#L429-L436) · [Before (L382-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/178.js#L382-L512)

```diff
-       } = (0, xk.F)(), mk = (0, Zk.useNavigatePreserveSearch)(), {
-         userContext: Gk,
-         isUserContextUpdating: Xk
-       } = (0, nk.b)(), Uk = (0, Lk.G)(Gk), lk = (0, Lk.r)(), [pk, qk] = (0, Qk.useState)(!1), Ck = (0, Mk.e)(), Rk = (0, Lk.z)();
-       (0, Qk.useEffect)((() => {
-         Rk && mk((0, hk.d)({
-           name: Gk.getPlayerName()
-         }), {
-           replace: !0
-         })
-       }), [Rk, mk, Gk]);
-       const [Pk, Tk] = (0, Qk.useState)(null);
-       (0, Qk.useEffect)((() => {
-         Tk(null)
-       }), [Gk]), (0, Qk.useEffect)((() => {
-         if (null === Uk || null !== Pk) return;
- ... (115 more removed lines; see GitHub link above)
+       } = (0, iV.D)();
+       (0, kV.e)(15e3, FV);
+       const fV = Math.ceil((GV - Date.now()) / 6e4);
+       return fV <= 0 ? lV(VV.rotatesSoon) : fV < 60 ? lV(VV.rotatesMinutes, {
+         minutes: String(fV)
+       }) : lV(VV.rotatesHours, {
+         hours: String(Math.floor(fV / 60)),
+         minutes: String(fV % 60)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L516-L526` → after: `L440-L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L440-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/178.js#L440-L444) · [Before (L516-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/178.js#L516-L526)

```diff
-   9994: (kk, mk, Gk) => {
-     function Qk(kk) {
-       switch (kk.kind) {
-         case "giftVoucher":
-           return `voucher:${kk.pack}`;
-         case "xpBoost":
-           return `boost:${kk.multiplier}:${kk.minutes}`;
-         case "gameGold":
-           return `gold:${kk.currency}:${kk.amount}`
-       }
-     }
+   65648: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => iV
+     });
+     var kV = FV(13507);
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L528-L544` → after: `L446-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L446-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/178.js#L446-L447) · [Before (L528-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/178.js#L528-L544)

```diff
-     function hk(kk) {
-       const mk = new Map;
-       for (const hk of kk) {
-         var Gk;
-         const kk = Qk(hk);
-         mk.set(kk, [...null !== (Gk = mk.get(kk)) && void 0 !== Gk ? Gk : [], hk])
-       }
-       return [...mk.entries()].map((kk => {
-         let [mk, Gk] = kk;
-         return {
-           key: mk,
-           items: [...Gk].sort(((kk, mk) => {
-             var Gk, Qk;
-             return (null !== (Gk = kk.expiresAt) && void 0 !== Gk ? Gk : 1 / 0) - (null !== (Qk = mk.expiresAt) && void 0 !== Qk ? Qk : 1 / 0) || kk.createdAt - mk.createdAt
-           }))
-         }
- ... (1 more removed lines; see GitHub link above)
+     function iV(VV, GV) {
+       VV.playSound(GV, (0, kV.h)("rpgHandleSmallLeather"), 1, 1), VV.playSound(GV, "chestOpen", .6, 1)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L550` → after: `L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/178.js#L450) · [Before (L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/178.js#L550)

```diff
-   9981: (kk, mk, Gk) => {
+   65673: (VV, GV, FV) => {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L552` → after: `L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/178.js#L452) · [Before (L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/178.js#L552)

```diff
-       b: () => Hk
+       c: () => KV
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L554-L557` → after: `L454-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L454-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/178.js#L454-L457) · [Before (L554-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/178.js#L554-L557)

```diff
-     var Qk = Gk(68),
-       hk = Gk(1991),
-       ck = Gk(2579),
-       xk = Gk(1298);
+     var kV = FV(76),
+       iV = FV(65667);
+     const lV = 4,
+       fV = .0015;
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L559-L560` → after: `L459-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L459-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/178.js#L459-L460) · [Before (L559-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/178.js#L559-L560)

```diff
-     function Hk() {
-       const kk = (0, hk.n)();
+     function KV(VV, GV, FV, KV) {
+       const [yV, IV] = (0, kV.useState)(iV.c);
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L562-L567` → after: `L462-L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L462-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/178.js#L462-L527) · [Before (L562-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/178.js#L562-L567)

```diff
-         ck.gameBridge.send("leaveGame", {
-           reloadPath: null
-         }), xk.f.close({
-           gameState: "landingPage"
-         })
-       }), [kk.key])
+         IV(iV.c)
+       }), [FV]), (0, kV.useEffect)((() => {
+         const FV = VV.current;
+         if (!GV || !FV) return;
+         const kV = () => (0, iV.e)(FV.clientWidth, FV.clientHeight, KV),
+           yV = VV => {
+             const GV = FV.getBoundingClientRect();
+             return {
+               x: (VV.clientX - GV.left) / GV.width,
+               y: (VV.clientY - GV.top) / GV.height
+             }
+           },
+           dV = new Map;
+         let XV = {
+             x: 0,
+             y: 0
+ ... (50 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L570` → after: `L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/178.js#L530) · [Before (L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/178.js#L570)

```diff
-   9976: (kk, mk, Gk) => {
+   9974: (VV, GV, FV) => {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L572` → after: `L532-L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L532-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/178.js#L532-L533) · [Before (L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/178.js#L572)

```diff
-       e: () => Jk
+       b: () => iV,
+       f: () => fV
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L574-L578` → after: `L535-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L535-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/178.js#L535-L715) · [Before (L574-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/178.js#L574-L578)

```diff
-     var Qk = Gk(763),
-       hk = Gk(1976),
-       ck = Gk(6983),
-       xk = Gk(9981),
-       Hk = Gk(1355);
+     const kV = [{
+       threshold: 10n ** 180n,
+       suffix: "NoQig"
+     }, {
+       threshold: 10n ** 177n,
+       suffix: "OcQig"
+     }, {
+       threshold: 10n ** 174n,
+       suffix: "SpQig"
+     }, {
+       threshold: 10n ** 171n,
+       suffix: "SQig"
+     }, {
+       threshold: 10n ** 168n,
+       suffix: "QiQig"
+     }, {
+ ... (165 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L580-L593` → after: `L717-L775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L717-L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/178.js#L717-L775) · [Before (L580-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/178.js#L580-L593)

```diff
-     function Jk() {
-       let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
-       const mk = (0, hk.useNavigatePreserveSearch)(),
-         {
-           userContext: Gk
-         } = (0, Hk.b)();
-       (0, xk.b)();
-       const Jk = () => {
-         const ck = (0, hk.getPreviousLocation)();
-         null !== kk ? mk(ck === kk ? -1 : kk) : null === ck || ck.startsWith("/play") ? mk((0, Qk.d)({
-           name: Gk.getPlayerName()
-         })) : mk(-1)
-       };
-       return (0, ck.c)(Jk), Jk
+     function iV(VV) {
+       let GV, FV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
+       if ("number" === typeof VV) {
+         if (!Number.isFinite(VV)) return "0";
+         if (Math.abs(VV) < 100) {
+           const GV = VV < 0 ? "-" : "",
+             FV = Math.abs(VV);
+           return FV >= 10 ? `${GV}${FV.toFixed(1).replace(/\.0$/,"")}` : `${GV}${FV.toFixed(2).replace(/\.?0+$/,"")}`
+         }
+         GV = BigInt(Math.floor(VV))
+       } else GV = VV;
+       const iV = GV < 0n ? -GV : GV,
+         lV = GV < 0n ? "-" : "",
+         fV = iV.toString();
+       if (fV.length <= FV) return `${lV}${fV}`;
+       const KV = 3 * Math.floor((fV.length - 1) / 3);
+ ... (43 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L596` → after: `L778-L807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L778-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/178.js#L778-L807) · [Before (L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/178.js#L596)

```diff
-   9968: () => {}
+   22470: VV => {
+     VV.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAFT2lUWHRYTUw6Y29tLmFkb2JlLnhtcAAAAAAAPD94cGFja2V0IGJlZ2luPSLvu78iIGlkPSJXNU0wTXBDZWhpSHpyZVN6TlRjemtjOWQiPz4KPHg6eG1wbWV0YSB4bWxuczp4PSJhZG9iZTpuczptZXRhLyIgeDp4bXB0az0iWE1QIENvcmUgNS41LjAiPgog … [truncated]
+   },
+   24564: VV => {
+     VV.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAABgWlDQ1BzUkdCIElFQzYxOTY2LTIuMQAAKJF1kc8rRFEUxz9miMYIsbCweGlYDflREymLmRgKizHKYPPmmTejZsbrvZFkq2wVJTZ+LfgL2CprpYiUbFkTG/ScZ6Zmkjm3c8/nfu89p3vPBVc0rWWsym7IZHNmJBxUZmKzSvUzNbTSyCAeVbOMiamRKGXt444K … [truncated]
+   },
+   27047: VV => {
+     VV.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGtJREFUGJVjYKAC+A/FDAwMDAxMuBR9fr6D4esduAasCv9/fr6D4cX7yyiC6Ar/f36+g4GBgYFBQlAXp0K4InTTGBgYGBjRrYOZxPTVg4FbBUUNROHXO6iYgYHhv3eYEHafImMXfz6siggCADC+M1RlDaxOAAAAAElFTkSuQmCC"
+   },
+   28798: VV => {
+     VV.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAE9JREFUGJVjYCASMKLx/+OSR1b4/z9PMqqqL3OxGcbwHxl3MXj9/8+T/B+LLQgNNVHm/6E24FT4f2qRG9xUXAqRFTHgUoiuCNnNWD1COQAAFWcvZJ927BwAAAAASUVORK5CYII="
+   },
+   30511: VV => {
+     VV.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAH1JREFUGJVjYKAC+A/FDAwMDAxMuBSdyDdkWLzBGKYBq8L/J+wNGR4se4IiiK7w/wl7QwYGBgYGBS0ZnArhih5cQzUNWeH/E/mGcAUKWjIMtwuZGGIDzjIwMDAwwgkGBob/UIfDQWzAWQbvMCHGraveYXoCGbv482HxJxEAAJssJtLE … [truncated]
+   },
+   30524: VV => {
+ ... (14 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/179.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/179.js` (58 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/179.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/179.js#L4)

```diff
-   9988: (kk, mk, Gk) => {
+   10047: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/179.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/179.js#L6-L7)

```diff
-       b: () => Hk,
-       f: () => Jk
+       c: () => KV,
+       d: () => yV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L9-L12` → after: `L9-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/179.js#L9-L12) · [Before (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/179.js#L9-L12)

```diff
-     var Qk = Gk(4999),
-       hk = Gk(3999),
-       ck = Gk(5236),
-       xk = Gk(1322);
+     var kV = FV(5029),
+       iV = FV(4052),
+       lV = FV(5232),
+       fV = FV(1444);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/179.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/179.js#L19)

```diff
-         const kk = (0, Qk.b)(mk.pack);
+         const VV = (0, kV.d)(GV.pack);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L41` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/179.js#L41) · [Before (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/179.js#L41)

```diff
-       return null === Gk ? null : (0, xk.jsx)(ck.b, {
+       return null === FV ? null : (0, fV.jsx)(lV.e, {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L50` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/179.js#L50) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/179.js#L50)

```diff
-             title: (0, hk.h)(kk.pack), detail: mk("metaInventory:voucherDetail")
+             title: (0, iV.d)(VV.pack), detail: GV("metaInventory:voucherDetail")
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L62` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/179.js#L62) · [Before (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/179.js#L62)

```diff
-             title: mk(`metaInventory:goldTitle_${kk.currency}`, {
+             title: GV(`metaInventory:goldTitle_${VV.currency}`, {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L64` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/179.js#L64) · [Before (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/179.js#L64)

```diff
-             }), detail: mk(`metaInventory:goldArrives_${kk.currency}`)
+             }), detail: GV(`metaInventory:goldArrives_${VV.currency}`)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L69-L105` → after: `L69-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L69-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/179.js#L69-L71) · [Before (L69-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/179.js#L69-L105)

```diff
-   9994: (kk, mk, Gk) => {
-     function Qk(kk) {
-       switch (kk.kind) {
-         case "giftVoucher":
-           return `voucher:${kk.pack}`;
-         case "xpBoost":
-           return `boost:${kk.multiplier}:${kk.minutes}`;
-         case "gameGold":
-           return `gold:${kk.currency}:${kk.amount}`
-       }
-     }
- 
-     function hk(kk) {
-       const mk = new Map;
-       for (const hk of kk) {
-         var Gk;
- ... (21 more removed lines; see GitHub link above)
+   10020: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       default: () => EV
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L107-L116` → after: `L73-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L73-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/179.js#L73-L96) · [Before (L107-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/179.js#L107-L116)

```diff
-     var Qk = Gk(68),
-       hk = Gk(1494),
-       ck = Gk(1424),
-       xk = Gk(110),
-       Hk = Gk(38807),
-       Jk = Gk(1355),
-       dk = Gk(1913),
-       Zk = Gk(2214),
-       jk = Gk(1807),
-       Mk = Gk(1322);
+     FV(10029);
+     var kV = FV(76),
+       iV = FV(797),
+       lV = FV(7623),
+       fV = FV(1565),
+       KV = FV(2235),
+       yV = FV(1897),
+       IV = FV(1988),
+       dV = FV(2043),
+       XV = FV(1979),
+       MV = FV(10036),
+       LV = FV(1472),
+       jV = FV(6681),
+       RV = FV(1634),
+       eV = FV(2223),
+       gV = FV(1863),
+ ... (8 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L121-L123` → after: `L100-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/179.js#L100-L101) · [Before (L121-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/179.js#L121-L123)

```diff
-         onRenamed: Gk,
-         passEscape: nk = !1,
-         autoFocus: ek = !1
+         item: GV,
+         close: FV
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L127` → after: `L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/179.js#L105) · [Before (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/179.js#L127)

```diff
-       } = (0, ck.F)(), {
+       } = (0, fV.D)(), {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L129-L144` → after: `L107-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L107-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/179.js#L107-L141) · [Before (L129-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/179.js#L129-L144)

```diff
-       } = (0, Jk.b)(), [gk, lk] = (0, Qk.useState)(null !== (mk = Uk.getPlayerName()) && void 0 !== mk ? mk : ""), [pk, qk] = (0, Qk.useState)(null), [Ck, Rk] = (0, Qk.useState)(!1), Pk = (0, Qk.useRef)(null), Lk = (0, Qk.useRef)(Gk);
-       Lk.current = Gk;
-       const ik = (0, Qk.useRef)(!0);
- 
-       function Ik(kk) {
-         kk !== gk && ((0, hk.j)(kk) ? (kk = (0, hk.l)(kk), qk(Xk("homePage:nameCharacters"))) : qk(null), Pk.current && (Pk.current.value = kk), lk(kk))
-       }
-       return (0, Qk.useEffect)((() => (ik.current = !0, () => {
-         ik.current = !1
-       })), []), (0, Qk.useEffect)((() => {
-         var kk;
-         lk(null !== (kk = Uk.getPlayerName()) && void 0 !== kk ? kk : "")
-       }), [Uk]), (0, Qk.useEffect)((() => {
-         const kk = Pk.current;
-         ek && kk && (kk.focus(), kk.setSelectionRange(kk.value.length, kk.value.length))
-       }), []), (0, Mk.jsxs)(Mk.Fragment, {
+       } = (0, LV.e)(), {
+         friends: IV
+       } = (0, eV.j)(), dV = (0, kV.useMemo)((() => (0, eV.g)(IV).slice(0, 5)), [IV]), [MV, jV] = (0, kV.useState)(""), [gV, cV] = (0, kV.useState)(null), [pV, aV] = (0, kV.useState)(null), BV = (0, kV.useRef)(null), mV = (0, tV.f)(), {
+         suggestions: DV,
+         loaded: CV
+       } = (0, tV.g)({
+         selfName: lV.getPlayerName(),
+         max: mV ? void 0 : 0
+       }), [UV, JV] = (0, kV.useState)(null), {
+         showPicker: EV,
+         showChooseFriendLink: uV,
+         typeNameInstead: rV,
+         chooseFriendInstead: ZV
+       } = (0, tV.c)({
+         pickerOn: mV,
+         suggestions: DV,
+ ... (19 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L146-L169` → after: `L143-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L143-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/179.js#L143-L153) · [Before (L146-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/179.js#L146-L169)

```diff
-           className: "EnterAccNameDivWrapper",
-           "data-pad-initial-area": !0,
-           children: [(0, Mk.jsxs)("div", {
-             className: "EnterAccNameInputRow",
-             children: [xk.featureFlags.canChangeName && (0, Mk.jsx)(Zk.d, {
-               className: "EnterName",
-               placeholderText: Xk("homePage:enterName"),
-               maxLength: hk.h,
-               defaultValue: gk,
-               onValueChange: kk => {
-                 Ik(kk)
-               },
-               forcedText: Ck || !xk.featureFlags.canChangeName ? gk : null,
-               blurOnEnter: !0,
-               passEscape: nk,
-               domRef: Pk
- ... (8 more removed lines; see GitHub link above)
+           className: "MetaInventoryGiftPopupHead",
+           children: [(0, TV.jsx)("div", {
+             className: "MetaInventoryItemArt",
+             children: (0, TV.jsx)(qV.c, {
+               item: GV
+             })
+           }), (0, TV.jsxs)("div", {
+             children: [(0, TV.jsx)("div", {
+               className: "PromptGenericPopupTitle SmallTextBold",
+               children: iV("metaInventory:giftTitle", {
+                 name: (0, YV.d)(GV.pack)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L171-L173` → after: `L155-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L155-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/179.js#L155-L157) · [Before (L171-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/179.js#L171-L173)

```diff
-             }), !xk.featureFlags.canChangeName && (0, Mk.jsx)("div", {
-               className: "EnterName NoInput",
-               children: (0, hk.c)(gk, !xk.featureFlags.canSeeRealPlayerNames)
+             }), (0, TV.jsx)("div", {
+               className: "MetaInventoryItemDetail",
+               children: iV("metaInventory:giftFree")
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L176-L177` → after: `L175-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L175-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/179.js#L175-L176) · [Before (L176-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/179.js#L176-L177)

```diff
-             className: "ChooseNameButton",
-             disabled: Ck || gk === Uk.getPlayerName(),
+             disabled: null !== gV || null === UV,
+             loading: null !== gV && gV === UV,
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L179-L187` → after: `L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/179.js#L178) · [Before (L179-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/179.js#L179-L187)

```diff
-               gk.length < hk.i ? qk(Xk("homePage:changeNameMinLengthError", {
-                 length: hk.i
-               })) : gk.length > hk.h ? qk(Xk("homePage:changeNameMaxLengthError", {
-                 length: hk.h
-               })) : (Rk(!0), qk(null), (0, Hk.h)(Uk, gk).then((kk => {
-                 var mk;
-                 "changed" === kk.outcome && (null === (mk = Lk.current) || void 0 === mk || mk.call(Lk, kk.name));
-                 ik.current && (Rk(!1), "taken" === kk.outcome ? qk(Xk("homePage:nameTaken")) : "refused" === kk.outcome ? qk(kk.message) : "failed" === kk.outcome && qk(Xk((0, Hk.g)(kk.failure))))
-               })))
+               null !== UV && WV(UV)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L189` → after: `L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/179.js#L180) · [Before (L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/179.js#L189)

```diff
-             children: Xk("general:choose")
+             children: iV("metaInventory:gift")
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L191-L288` → after: `L182-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L182-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/179.js#L182-L227) · [Before (L191-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/179.js#L191-L288)

```diff
-         }), pk && (0, Mk.jsx)("div", {
-           className: "ChooseAccNameError",
-           children: pk
-         })]
-       })
-     }
-   },
-   38811: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       c: () => jk,
-       d: () => Zk
-     });
-     var Qk = Gk(1424),
-       hk = Gk(110),
-       ck = Gk(7216),
-       xk = Gk(1355),
- ... (82 more removed lines; see GitHub link above)
+         }), !mV && dV.map((VV => VV.isError ? null : (0, TV.jsx)(wV.g, {
+           playerSocialPreview: VV,
+           isFriend: !0,
+           hideFriendBadge: !0,
+           opensProfileCard: !1,
+           children: (0, TV.jsx)(XV.d, {
+             disabled: null !== gV,
+             loading: gV === VV.name,
+             onClick: () => {
+               WV(VV.name)
+             },
+             children: iV("metaInventory:gift")
+           })
+         }, VV.name))), !EV && (0, TV.jsxs)("div", {
+           className: "MetaInventoryGiftPopupName",
+           children: [(0, TV.jsx)(oV.c, {
+ ... (30 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L292-L295` → after: `L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/179.js#L231) · [Before (L292-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/179.js#L292-L295)

```diff
-     var vk = Gk(10216),
-       Sk = Gk(6967),
-       uk = Gk(1958),
-       Dk = Gk(10101);
+     var pV = FV(5171);
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L298-L344` → after: `L234-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L234-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/179.js#L234-L240) · [Before (L298-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/179.js#L298-L344)

```diff
-       return uk.b.setProfileVisibility(kk, mk, Gk)
-     }
-     var wk = Gk(10094),
-       Ek = Gk(2620),
-       Yk = Gk(6546),
-       Ok = Gk(110),
-       Kk = Gk(6983),
-       bk = Gk(38802);
- 
-     function tk(kk) {
-       let {
-         player: mk,
-         isEditing: Gk,
-         onEdit: Qk,
-         onClose: hk,
-         onRenamed: ck
- ... (31 more removed lines; see GitHub link above)
+       if (null === VV.expiresAt) return GV("metaInventory:noExpiry");
+       if (VV.expiresAt <= FV) return GV("metaInventory:expired");
+       const kV = (0, pV.c)(Math.ceil((VV.expiresAt - FV) / 6e4));
+       return "blockPass" === VV.source ? GV("metaInventory:expiresWithSeason", {
+         time: kV
+       }) : GV("metaInventory:expiresIn", {
+         time: kV
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L347-L350` → after: `L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/179.js#L243) · [Before (L347-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/179.js#L347-L350)

```diff
-     var Bk = Gk(1298),
-       Nk = Gk(4101),
-       Wk = Gk(38809),
-       Vk = Gk(2132);
+     var BV = FV(10054);
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L354-L355` → after: `L247-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L247-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/179.js#L247-L249) · [Before (L354-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/179.js#L354-L355)

```diff
-         previewRef: mk,
-         onClosed: Gk
+         item: GV,
+         busy: FV,
+         onAct: kV
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L359-L367` → after: `L253-L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L253-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/179.js#L253-L270) · [Before (L359-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/179.js#L359-L367)

```diff
-       } = (0, Pk.F)(), {
-         userContext: ck
-       } = (0, nk.b)(), xk = (0, Bk.i)(), Hk = (0, Qk.useRef)(null);
-       return (0, Qk.useEffect)((() => {
-         var kk;
-         const Qk = Hk.current;
-         !xk && Qk && (Hk.current = null, null !== (kk = mk.current) && void 0 !== kk && kk.isReady() && mk.current.setAllCosmetics(ck.getPlayerCosmetics()), Qk.whenSaved().then((kk => {
-           "saved" === kk ? Gk() : "failed" === kk && Vk.i.showMessage({
-             translationKey: "homePage:saveOutfitFailed"
+       } = (0, fV.D)(), lV = () => {
+         kV(GV)
+       };
+       switch (GV.kind) {
+         case "xpBoost":
+           return (0, TV.jsx)(XV.h, {
+             className: "MetaInventoryItemAction",
+             disabled: FV,
+             onClick: lV,
+             children: iV("metaInventory:use")
+           });
+         case "giftVoucher":
+         case "gameGold":
+           return (0, TV.jsx)(XV.d, {
+             className: "MetaInventoryItemAction",
+             disabled: FV,
+ ... (2 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L369-L378` → after: `L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/179.js#L272) · [Before (L369-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/179.js#L369-L378)

```diff
-         })))
-       }), [xk]), (0, Ik.jsxs)(ik.d, {
-         className: "PlayerProfileCustomise",
-         onClick: () => {
-           Hk.current = (0, Wk.d)(), (0, Nk.c)("profile")
-         },
-         children: [(0, Ik.jsx)(Lk.c, {
-           name: "shirt"
-         }), hk("general:customize")]
-       })
+       }
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L380-L383` → after: `L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/179.js#L274) · [Before (L380-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/179.js#L380-L383)

```diff
-     var Ak = Gk(2810),
-       yk = Gk(2940),
-       Fk = Gk(38811),
-       fk = Gk(1500);
+     const DV = new Set;
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L387` → after: `L278-L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L278-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/179.js#L278-L281) · [Before (L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/179.js#L387)

```diff
-         mode: mk
+         stack: GV,
+         busy: FV,
+         newIds: iV,
+         onAct: lV
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L391-L398` → after: `L285-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L285-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/179.js#L285-L298) · [Before (L391-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/179.js#L391-L398)

```diff
-       } = (0, Pk.F)(), [hk, ck] = (0, Qk.useState)(!1);
-       return "prominent" === mk ? (0, Ik.jsxs)(fk.c, {
-         level: 3,
-         size: "medium",
-         surface: "panel",
-         className: "PlayerProfileLogin PlayerProfileLoginProminent",
-         children: [(0, Ik.jsxs)("div", {
-           className: "PlayerProfileLoginHeadline",
+       } = (0, fV.D)(), [yV, IV] = (0, kV.useState)(!1), [dV] = GV.items, MV = GV.items.some((VV => iV.has(VV.id))), {
+         title: LV,
+         detail: jV
+       } = (0, qV.d)(dV, KV), RV = () => {
+         IV((VV => !VV))
+       };
+       return (0, TV.jsxs)("div", {
+         className: "MetaInventoryItem",
+         onClick: RV,
+         children: [MV && (0, TV.jsx)("span", {
+           className: "MetaInventoryItemNew",
+           children: KV("metaInventory:new")
+         }), (0, TV.jsxs)("div", {
+           className: "MetaInventoryItemArt",
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L400-L512` → after: `L300-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L300-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/179.js#L300-L303) · [Before (L400-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/179.js#L400-L512)

```diff
-             name: "triangle-exclamation",
-             className: "PlayerProfileLoginHeadlineIcon"
-           }), Gk("socialBar:logInToSaveProgress")]
-         }), (0, Ik.jsx)("div", {
-           className: "PlayerProfileLoginBody SmallTextLight",
-           children: Gk("savePrompt:popupBodyNoMinutes")
-         }), (0, Ik.jsx)(yk.d, {
-           showProgressUpdateMessage: !0
-         }), (0, Ik.jsx)(Fk.c, {
-           className: "PlayerProfileLoginSignOut"
-         })]
-       }) : (0, Ik.jsxs)("div", {
-         className: "PlayerProfileLogin PlayerProfileLoginQuiet",
-         children: [(0, Ik.jsxs)(fk.c, {
-           as: "button",
-           level: 3,
- ... (97 more removed lines; see GitHub link above)
+             item: dV
+           }), GV.items.length > 1 && (0, TV.jsxs)("span", {
+             className: "MetaInventoryItemCount SmallTextBold",
+             children: ["\xd7", GV.items.length]
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L532` → after: `L306-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L306-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/179.js#L306-L312) · [Before (L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/179.js#L532)

```diff
-           className: "PlayerProfileStatText",
+           ...(0, XV.ib)(),
+           "data-pad-focusable": !0,
+           "aria-expanded": yV,
+           className: "MetaInventoryItemText",
+           onClick: VV => {
+             VV.stopPropagation(), RV()
+           },
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L534` → after: `L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/179.js#L314) · [Before (L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/179.js#L534)

```diff
-             className: "PlayerProfileStatLabel SmallTextLight",
+             className: "MetaInventoryItemTitle",
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L537` → after: `L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/179.js#L317) · [Before (L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/179.js#L537)

```diff
-             className: "PlayerProfileStatValue",
+             className: "MetaInventoryItemDetail",
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L548` → after: `L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/179.js#L339) · [Before (L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/179.js#L548)

```diff
-         profile: Gk
+         boost: GV
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L551-L558` → after: `L342-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L342-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/179.js#L342-L348) · [Before (L551-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/179.js#L551-L558)

```diff
-         t: Qk,
-         selectedLanguage: hk
-       } = (0, Pk.F)();
-       let ck = Qk("homePage:profileUnknown");
-       if (Gk.lastOnline) {
-         const kk = (0, Pk.o)(hk.code, "homePage:profileTimeAgo");
-         ck = Qk("homePage:profileTimeAgo", {
-           time: (0, km.V)(kk, Gk.lastOnline, Date.now())
+         t: FV
+       } = (0, fV.D)();
+       return (0, TV.jsx)("span", {
+         className: "MetaInventorySectionNote",
+         children: FV("metaInventory:running", {
+           multiplier: GV.multiplier,
+           minutes: Math.max(1, Math.ceil(GV.endsInMs / 6e4))
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L597` → after: `L355-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L355-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/179.js#L355-L360) · [Before (L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/179.js#L597)

```diff
-         releasedGames: mk
+         title: GV,
+         stacks: FV,
+         busy: kV,
+         newIds: iV,
+         onAct: lV,
+         note: fV
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L599-L621` → after: `L362-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L362-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/179.js#L362-L374) · [Before (L599-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/179.js#L599-L621)

```diff
-       const {
-         t: Gk
-       } = (0, Pk.F)();
-       return (0, Ik.jsxs)("div", {
-         className: "PlayerProfileGames",
-         children: [(0, Ik.jsx)("div", {
-           className: "PlayerProfileSectionTitle SmallTextBold",
-           children: Gk("homePage:profileReleasedGames")
-         }), 0 === mk.length && (0, Ik.jsx)("div", {
-           className: "PlayerProfileNoGames",
-           children: Gk("homePage:profileNoReleasedGames")
-         }), mk.length > 0 && (0, Ik.jsx)("div", {
-           className: "PlayerProfileGamesGrid",
-           children: mk.map((kk => (0, Ik.jsx)(em.c, {
-             source: {
-               type: "preview",
- ... (7 more removed lines; see GitHub link above)
+       return 0 === FV.length ? null : (0, TV.jsxs)("section", {
+         className: "MetaInventorySection",
+         children: [(0, TV.jsxs)("h2", {
+           className: "MetaInventorySectionTitle SmallTextBold",
+           children: [GV, fV]
+         }), (0, TV.jsx)("div", {
+           className: "MetaInventoryGrid",
+           children: FV.map((VV => (0, TV.jsx)(CV, {
+             stack: VV,
+             busy: kV,
+             newIds: iV,
+             onAct: lV
+           }, VV.key)))
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L632-L642` → after: `L379-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L379-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/179.js#L379-L390) · [Before (L632-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/179.js#L632-L642)

```diff
-     function om(kk, mk, Gk) {
-       const Qk = [];
-       for (let hk = Gk - (0, gm.v)(Gk); hk + gm.b > mk; hk -= gm.b) {
-         const ck = [];
-         for (let Qk = hk; Qk < hk + gm.b; Qk++) ck.push(Qk < mk || Qk > Gk ? null : {
-           day: Qk,
-           played: kk.has(Qk)
-         });
-         Qk.push({
-           start: hk,
-           days: ck
+     function EV() {
+       const {
+         t: VV
+       } = (0, fV.D)(), GV = (0, dV.useNavigatePreserveSearch)(), {
+         userContext: FV,
+         isUserContextUpdating: RV
+       } = (0, LV.e)(), eV = (0, AV.E)(FV), YV = (0, AV.m)(), [wV, oV] = (0, kV.useState)(!1), OV = (0, MV.e)(), tV = (0, AV.w)();
+       (0, kV.useEffect)((() => {
+         tV && GV((0, iV.h)({
+           name: FV.getPlayerName()
+         }), {
+           replace: !0
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L644-L708` → after: `L392-L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L392-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/179.js#L392-L422) · [Before (L644-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/179.js#L644-L708)

```diff
-       }
-       return Qk
-     }
-     const Rm = {
-       anyone: "homePage:profileVisibilityAnyone",
-       friends: "homePage:profileVisibilityFriends",
-       self: "homePage:profileVisibilitySelf"
-     };
- 
-     function Pm(kk) {
-       return kk instanceof HTMLElement && void 0 !== kk.dataset.day ? {
-         element: kk,
-         day: Number(kk.dataset.day)
-       } : null
-     }
-     const Lm = (0, Qk.memo)((function(kk) {
- ... (49 more removed lines; see GitHub link above)
+       }), [tV, GV, FV]);
+       const [qV, pV] = (0, kV.useState)(null);
+       (0, kV.useEffect)((() => {
+         pV(null)
+       }), [FV]), (0, kV.useEffect)((() => {
+         if (null === eV || null !== qV) return;
+         const VV = eV.items.filter((VV => VV.isNew));
+         pV(VV.length < eV.items.length ? new Set(VV.map((VV => VV.id))) : DV), (0, AV.l)(FV, !0)
+       }), [eV, qV, FV]);
+       const aV = async VV => {
+         if ("giftVoucher" !== VV.kind) {
+           if (oV(!0), "xpBoost" === VV.kind) {
+             const GV = await (0, AV.s)(FV, VV.id);
+             KV.i.showMessage("used" === GV ? {
+               translationKey: "metaInventory:boostOn",
+               params: {
+ ... (15 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L710-L714` → after: `L424-L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L424-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/179.js#L424-L429) · [Before (L710-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/179.js#L710-L714)

```diff
-         }), [tk, Ok, Xk]);
-         const Bk = (0, Qk.useCallback)(((kk, mk) => {
-             ik(null === kk ? null : {
-               refusal: kk,
-               day: mk
+           oV(!1)
+         } else ! function(VV) {
+           gV.NotificationProvider.showCustomPopup({
+             body: GV => (0, TV.jsx)(cV, {
+               item: VV,
+               close: GV
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L716-L734` → after: `L431-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L431-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/179.js#L431-L446) · [Before (L716-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/179.js#L716-L734)

```diff
-           }), []),
-           [Nk, Wk] = (0, Qk.useState)(null),
-           Vk = null === Lk || null === Yk || Lk.day !== Yk && "dayChanged" !== Lk.refusal || "inGame" === Lk.refusal && null === tk ? null : Lk.refusal,
-           zk = (0, gm.y)(vk),
-           {
-             weeks: Ak,
-             daysPlayed: yk,
-             streak: Fk
-           } = (0, Qk.useMemo)((() => {
-             const {
-               first: kk,
-               last: mk
-             } = (0, gm.m)(lk, vk);
-             let Gk = 0;
-             for (const Qk of Tk) Qk >= kk && Qk <= mk && !Dk.has(Qk) && Gk++;
-             return {
- ... (3 more removed lines; see GitHub link above)
+           })
+         }(VV)
+       }, mV = VV => {
+         aV(VV)
+       }, CV = null === eV ? [] : (0, BV.d)(eV.items), EV = function() {
+         for (var VV = arguments.length, GV = new Array(VV), FV = 0; FV < VV; FV++) GV[FV] = arguments[FV];
+         return CV.filter((VV => GV.includes(VV.items[0].kind)))
+       }, uV = null === eV && (!YV || RV), rV = null !== qV && void 0 !== qV ? qV : DV;
+       return (0, TV.jsxs)("div", {
+         className: "MetaInventoryPage",
+         children: [(0, TV.jsx)("div", {
+           className: "MetaInventoryPageBackground",
+           children: (0, TV.jsx)("div", {
+             className: "MetaInventoryPageBackgroundTexture",
+             style: {
+               backgroundImage: `url(${lV})`
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L736-L777` → after: `L448-L466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L448-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/179.js#L448-L466) · [Before (L736-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/179.js#L736-L777)

```diff
-           }), [Tk, vk, lk, Dk]),
-           rk = (0, Qk.useMemo)((() => {
-             const kk = [{
-               value: "last12Months",
-               label: Uk("homePage:profileDaysPlayedLast12Months")
-             }];
-             for (let mk = zk; mk >= gm.f; mk--) kk.push({
-               value: String(mk),
-               label: String(mk)
-             });
-             return kk
-           }), [zk, Uk]),
-           sk = (0, Qk.useMemo)((() => new Intl.DateTimeFormat(gk.code, {
-             month: "short",
-             timeZone: "UTC"
-           })), [gk.code]),
- ... (26 more removed lines; see GitHub link above)
+           })
+         }), (0, TV.jsx)("div", {
+           className: "MetaInventoryPageHeader",
+           children: (0, TV.jsx)(XV.c, {
+             onClick: OV,
+             children: VV("general:back")
+           })
+         }), (0, TV.jsxs)("div", {
+           className: "MetaInventoryPageBody",
+           children: [(0, TV.jsxs)("h1", {
+             className: "MetaInventoryPageTitle FullyFancyText",
+             children: [(0, TV.jsx)(jV.c, {}), VV("metaInventory:title")]
+           }), uV && (0, TV.jsx)("div", {
+             className: "MetaInventoryPageMessage",
+             children: (0, TV.jsx)(IV.c, {})
+           }), null === eV && !uV && (0, TV.jsxs)("div", {
+ ... (3 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L779-L780` → after: `L468-L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L468-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/179.js#L468-L474) · [Before (L779-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/179.js#L779-L780)

```diff
-               className: "PlayerProfilePlayGraphHidden",
-               children: Uk("homePage:profileDaysPlayedHidden")
+               className: "MetaInventoryPageMessageText",
+               children: VV("metaInventory:loadFailed")
+             }), (0, TV.jsx)(XV.d, {
+               onClick: () => {
+                 (0, AV.q)(FV)
+               },
+               children: VV("general:tryAgain")
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L782-L834` → after: `L476-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L476-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/179.js#L476-L479) · [Before (L782-L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/179.js#L782-L834)

```diff
-           }), !Hk && (0, Ik.jsxs)(Ik.Fragment, {
-             children: [(0, Ik.jsxs)("div", {
-               className: "PlayerProfilePlayGraphHeader",
-               children: [(0, Ik.jsx)("div", {
-                 className: "PlayerProfilePlayGraphTitle SmallTextBold",
-                 children: 1 === yk ? Uk("homePage:profileDaysPlayedCountOne") : Uk("homePage:profileDaysPlayedCount", {
-                   count: yk.toLocaleString(gk.code)
-                 })
-               }), Fk > 0 && (0, Ik.jsx)("div", {
-                 className: "PlayerProfilePlayGraphStreak SmallTextLight",
-                 children: Uk("homePage:profileDaysPlayedStreak", {
-                   count: Fk.toLocaleString(gk.code)
-                 })
-               }), (null !== ak || null !== wk) && (0, Ik.jsxs)("div", {
-                 className: "PlayerProfilePlayGraphStreakActions",
-                 children: [null !== Yk && null !== ak && (0, Ik.jsx)(Cm.c, {
- ... (37 more removed lines; see GitHub link above)
+           }), null !== eV && 0 === CV.length && (0, TV.jsxs)("div", {
+             className: "MetaInventoryPageMessage",
+             children: [(0, TV.jsx)(jV.c, {
+               className: "MetaInventoryPageEmptyIcon"
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L836-L881` → after: `L481-L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L481-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/179.js#L481-L510) · [Before (L836-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/179.js#L836-L881)

```diff
-               className: "PlayerProfilePlayGraphWeeks",
-               onPointerOver: Gm,
-               onPointerLeave: Qm,
-               onClick: hm,
-               children: Ak.map((kk => {
-                 let {
-                   start: mk,
-                   days: Gk
-                 } = kk;
-                 const Qk = function(kk) {
-                   for (const mk of kk)
-                     if (null !== mk && 1 === new Date(mk.day * km.h).getUTCDate()) return mk.day;
-                   return null
-                 }(Gk);
-                 return (0, Ik.jsxs)("div", {
-                   className: "PlayerProfilePlayGraphWeek",
- ... (30 more removed lines; see GitHub link above)
+               className: "MetaInventoryPageMessageText",
+               children: VV("metaInventory:empty")
+             }), (0, TV.jsx)("div", {
+               className: "MetaInventoryPageMessageNote",
+               children: VV("metaInventory:emptyDetail")
+             })]
+           }), null !== eV && (0, TV.jsxs)("div", {
+             className: "MetaInventorySections",
+             children: [(0, TV.jsx)(JV, {
+               title: VV("metaInventory:boosts"),
+               stacks: EV("xpBoost"),
+               busy: wV,
+               newIds: rV,
+               onAct: mV,
+               note: null !== eV.runningBoost && (0, TV.jsx)(UV, {
+                 boost: eV.runningBoost
+ ... (14 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L883-L939` → after: `L512-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L512-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/179.js#L512-L513) · [Before (L883-L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/179.js#L883-L939)

```diff
-         })
-       })),
-       im = {
-         teamRaceChampion: {
-           nameKey: "homePage:profileTagTeamRaceChampion",
-           descriptionKey: "homePage:profileTagTeamRaceChampionDescription",
-           grantedBy: "event",
-           rarity: "legendary",
-           maxHolders: 10
-         },
-         teamRaceTop10: {
-           nameKey: "homePage:profileTagTeamRaceTop10",
-           descriptionKey: "homePage:profileTagTeamRaceTop10Description",
-           grantedBy: "event",
-           rarity: "epic",
-           maxHolders: 10
- ... (41 more removed lines; see GitHub link above)
+         })]
+       })
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L941` → after: `L515-L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L515-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/179.js#L515-L516) · [Before (L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/179.js#L941)

```diff
- 
+   },
+   10054: (VV, GV, FV) => {
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L943` → after: `L518-L525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L518-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/179.js#L518-L525) · [Before (L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/179.js#L943)

```diff
-       return im[Tm(kk).family]
+       switch (VV.kind) {
+         case "giftVoucher":
+           return `voucher:${VV.pack}`;
+         case "xpBoost":
+           return `boost:${VV.multiplier}:${VV.minutes}`;
+         case "gameGold":
+           return `gold:${VV.currency}:${VV.amount}`
+       }
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L947-L948` → after: `L529-L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L529-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/179.js#L529-L544) · [Before (L947-L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/179.js#L947-L948)

```diff
-       const [mk, Gk] = kk.split("-").map(Number);
-       return Date.UTC(mk, Gk - 1, 1)
+       const GV = new Map;
+       for (const iV of VV) {
+         var FV;
+         const VV = kV(iV);
+         GV.set(VV, [...null !== (FV = GV.get(VV)) && void 0 !== FV ? FV : [], iV])
+       }
+       return [...GV.entries()].map((VV => {
+         let [GV, FV] = VV;
+         return {
+           key: GV,
+           items: [...FV].sort(((VV, GV) => {
+             var FV, kV;
+             return (null !== (FV = VV.expiresAt) && void 0 !== FV ? FV : 1 / 0) - (null !== (kV = GV.expiresAt) && void 0 !== kV ? kV : 1 / 0) || VV.createdAt - GV.createdAt
+           }))
+         }
+       }))
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L950-L956` → after: `L546-L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L546-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/179.js#L546-L557) · [Before (L950-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/179.js#L950-L956)

```diff
-     var am = Gk(1757),
-       wm = Gk(4980);
-     const Em = {
-       rare: "PlayerProfileTagRare",
-       epic: "PlayerProfileTagEpic",
-       legendary: "PlayerProfileTagLegendary"
-     };
+     FV.d(GV, {
+       d: () => iV
+     })
+   },
+   10038: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => KV
+     });
+     var kV = FV(76),
+       iV = FV(2054),
+       lV = FV(2645),
+       fV = FV(1422);
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L959-L972` → after: `L560-L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L560-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/179.js#L560-L565) · [Before (L959-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/179.js#L959-L972)

```diff
-       const {
-         t: kk,
-         selectedLanguage: mk
-       } = (0, Pk.F)(), Gk = (0, Qk.useMemo)((() => new Intl.DateTimeFormat(mk.code, {
-         month: "short",
-         year: "numeric",
-         timeZone: "UTC"
-       })), [mk.code]);
-       return mk => {
-         const {
-           month: Qk
-         } = Tm(mk);
-         return kk(um(mk).nameKey, {
-           month: Gk.format(Dm(Qk))
+       const VV = (0, iV.o)();
+       (0, kV.useEffect)((() => {
+         lV.gameBridge.send("leaveGame", {
+           reloadPath: null
+         }), fV.f.close({
+           gameState: "landingPage"
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L974-L2094` → after: `L567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/179.js#L567) · [Before (L974-L2094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/179.js#L974-L2094)

```diff
-       }
-     }
- 
-     function Om(kk) {
-       var mk;
-       let {
-         profileTags: Gk
-       } = kk;
-       const {
-         t: Qk
-       } = (0, Pk.F)(), hk = Ym(), ck = null !== (mk = null === Gk || void 0 === Gk ? void 0 : Gk.tags.filter(Sm)) && void 0 !== mk ? mk : [];
-       return Gk && 0 !== ck.length ? (0, Ik.jsxs)("div", {
-         className: "PlayerProfileTags",
-         children: [(0, Ik.jsx)("div", {
-           className: "PlayerProfileTagsTitle SmallTextBold",
-           children: Qk("homePage:profileTagsTitle")
- ... (1105 more removed lines; see GitHub link above)
+       }), [VV.key])
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L2097` → after: `L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/179.js#L570) · [Before (L2097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/179.js#L2097)

```diff
-   10094: (kk, mk, Gk) => {
+   10036: (VV, GV, FV) => {
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L2099-L2101` → after: `L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/179.js#L572) · [Before (L2099-L2101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/179.js#L2099-L2101)

```diff
-       d: () => xk,
-       g: () => Hk,
-       h: () => dk
+       e: () => yV
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L2103-L2105` → after: `L574-L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L574-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/179.js#L574-L578) · [Before (L2103-L2105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/179.js#L2103-L2105)

```diff
-     var Qk = Gk(68),
-       hk = Gk(1958),
-       ck = Gk(10101);
+     var kV = FV(797),
+       iV = FV(2043),
+       lV = FV(7053),
+       fV = FV(10038),
+       KV = FV(1472);
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L2108-L2154` → after: `L581-L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L581-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/179.js#L581-L582) · [Before (L2108-L2154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/179.js#L2108-L2154)

```diff
-       return Gk.e(184).then((() => Gk(43899)))
-     }
-     const Hk = "own";
- 
-     function Jk(kk, mk, Gk) {
-       return hk.b.setFriendsFeedPrivacy(kk, mk, Gk)
-     }
- 
-     function dk(kk, mk) {
-       var Gk;
-       const [dk, Zk] = (0, Qk.useState)(null), [jk, Mk] = (0, Qk.useState)(null), nk = (0, Qk.useRef)({
-         userContext: kk,
-         target: mk
-       });
-       nk.current = {
-         userContext: kk,
- ... (31 more removed lines; see GitHub link above)
+       let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+       const GV = (0, iV.useNavigatePreserveSearch)(),
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L2156-L2186` → after: `L584-L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L584-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/179.js#L584-L591) · [Before (L2156-L2186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/179.js#L2156-L2186)

```diff
-           picks: lk,
-           setPick: pk
-         } = (0, ck.b)(kk, mk, Jk, gk, "Failed to set friends feed privacy");
-       (0, Qk.useEffect)((() => {
-         if (null !== mk) return xk(), Xk(kk, mk), Uk
-       }), [kk, mk, Xk, Uk]);
-       const qk = (null === dk || void 0 === dk ? void 0 : dk.target) === mk && dk.userContext === kk ? dk : null,
-         Ck = (0, Qk.useMemo)((() => null !== qk && void 0 !== qk && qk.privacy ? {
-           ...qk.privacy,
-           ...lk
-         } : null), [qk, lk]);
-       let Rk = "waiting";
-       return qk ? Rk = "answered" : (null === jk || void 0 === jk ? void 0 : jk.target) === mk && jk.userContext === kk && (Rk = "failed"), {
-         feed: null !== (Gk = null === qk || void 0 === qk ? void 0 : qk.feed) && void 0 !== Gk ? Gk : null,
-         privacy: Ck,
-         answer: Rk,
- ... (15 more removed lines; see GitHub link above)
+           userContext: FV
+         } = (0, KV.e)();
+       (0, fV.d)();
+       const yV = () => {
+         const lV = (0, iV.getPreviousLocation)();
+         null !== VV ? GV(lV === VV ? -1 : VV) : null === lV || lV.startsWith("/play") ? GV((0, kV.h)({
+           name: FV.getPlayerName()
+         })) : GV(-1)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L2188-L2398` → after: `L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/179.js#L593) · [Before (L2188-L2398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/179.js#L2188-L2398)

```diff
-       return Qk[mk] = Gk, Qk
-     }
- 
-     function xk(kk, mk, Gk, xk, Hk) {
-       const [Jk, dk] = (0, Qk.useState)(null), [Zk, jk] = (0, Qk.useState)(mk);
-       Zk !== mk && (jk(mk), dk(null));
-       const Mk = (0, Qk.useRef)({}),
-         nk = (0, Qk.useRef)(0),
-         ek = (0, Qk.useRef)(null),
-         Xk = (0, Qk.useRef)({}),
-         Uk = (0, Qk.useRef)(!0);
-       (0, Qk.useEffect)((() => (Uk.current = !0, () => {
-         Uk.current = !1
-       })), []);
-       const gk = (0, Qk.useCallback)(((kk, mk, Gk) => {
-           dk((Qk => {
- ... (195 more removed lines; see GitHub link above)
+       return (0, lV.e)(yV), yV
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L2460` → after: `L596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/179.js#L596) · [Before (L2460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/179.js#L2460)

```diff
-   9968: () => {}
+   10029: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/180.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/180.js` (52 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca)

#### 1. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L4` → after: `L4-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L4-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/180.js#L4-L239) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/180.js#L4)

```diff
-   38888: (kk, mk, Gk) => {
+   10047: (VV, GV, FV) => {
+     FV.d(GV, {
+       c: () => KV,
+       d: () => yV
+     });
+     var kV = FV(5029),
+       iV = FV(4052),
+       lV = FV(5232),
+       fV = FV(1444);
+ 
+     function KV(VV) {
+       let {
+         item: GV
+       } = VV;
+       if ("giftVoucher" === GV.kind) {
+         const VV = (0, kV.d)(GV.pack);
+ ... (220 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L6` → after: `L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/180.js#L241) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/180.js#L6)

```diff
-       MetaInventoryTutorial: () => ak
+       default: () => dF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L8-L24` → after: `L243-L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L243-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/180.js#L243-L471) · [Before (L8-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/180.js#L8-L24)

```diff
-     Gk(9968);
-     var Qk = Gk(68),
-       hk = Gk(87),
-       ck = Gk(1991),
-       xk = Gk(19),
-       Hk = Gk(12776),
-       Jk = Gk(1424),
-       dk = Gk(1913),
-       Zk = Gk(1770),
-       jk = Gk(38892),
-       Mk = Gk(1355),
-       nk = Gk(6624),
-       ek = Gk(439),
-       Xk = Gk(1298),
-       Uk = Gk(1307),
-       gk = Gk(1757),
- ... (1 more removed lines; see GitHub link above)
+     var kV = FV(76),
+       iV = FV(2054),
+       lV = FV(797),
+       fV = FV(2168),
+       KV = FV(4603),
+       yV = FV(4541),
+       IV = FV(1463),
+       dV = FV(2159),
+       XV = FV(4618),
+       MV = FV(10038),
+       LV = FV(1472),
+       jV = FV(2605),
+       RV = FV(786),
+       eV = FV(1988),
+       gV = FV(4544),
+       YV = FV(4987),
+ ... (213 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L27-L40` → after: `L474-L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L474-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/180.js#L474-L645) · [Before (L27-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/180.js#L27-L40)

```diff
-       const kk = (0, Xk.j)();
-       if (function() {
-           const [kk, mk] = (0, Qk.useState)((() => gk.NotificationProvider.hasPopup()));
-           return (0, Qk.useEffect)((() => {
-             const kk = () => {
-               mk(gk.NotificationProvider.hasPopup())
-             };
-             return kk(), gk.NotificationProvider.subscribePopupChanges(kk)
-           }), []), kk
-         }()) return "other";
-       if (0 === kk.length) return null;
-       if ((0, Uk.l)(kk)) return "hub";
-       const mk = (0, Uk.t)(kk);
-       return mk === ek.p.SETTINGS ? "settings" : mk === ek.p.SEASON_PASS && (0, lk.K)() ? "blockPass" : "other"
+       const {
+         t: VV
+       } = (0, qV.D)(), {
+         userContext: GV
+       } = (0, LV.e)(), FV = (0, KG.E)(GV);
+       if (null === FV || 0 === FV.items.length) return null;
+       const kV = (0, lG.d)(FV.items),
+         iV = function(VV) {
+           return VV.items.filter((VV => VV.isNew)).length
+         }(FV) > 0;
+       return (0, cV.jsxs)("section", {
+         className: "MetaInventoryProfileRow",
+         children: [(0, cV.jsxs)("h2", {
+           className: "MetaInventoryProfileRowTitle SmallTextBold",
+           children: [(0, cV.jsx)(kG.c, {}), VV("metaInventory:title")]
+         }), (0, cV.jsxs)(FG.LinkPreserveSearch, {
+ ... (156 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L45-L47` → after: `L648-L919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L648-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/180.js#L648-L919) · [Before (L45-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/180.js#L45-L47)

```diff
-         giftVoucher: "metaInventory:tutorialVoucher",
-         xpBoost: "metaInventory:tutorialBoost",
-         gameGold: "metaInventory:tutorialGold"
+       anyone: "homePage:profileVisibilityAnyone",
+       friends: "homePage:profileVisibilityFriends",
+       self: "homePage:profileVisibilitySelf"
+     };
+ 
+     function qG(VV) {
+       return VV instanceof HTMLElement && void 0 !== VV.dataset.day ? {
+         element: VV,
+         day: Number(VV.dataset.day)
+       } : null
+     }
+     const AG = (0, kV.memo)((function(VV) {
+         var GV, FV, iV, lV;
+         let {
+           playDays: fV,
+           hidden: KV,
+ ... (256 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L49-L67` → after: `L921-L934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L921-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/180.js#L921-L934) · [Before (L49-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/180.js#L49-L67)

```diff
-       Pk = ".OwnProfilePreviewCard, .HomeHeaderTopPortrait .MinimalAccountButton, .HomeHeaderAccountIdentity .PlayerNamePreview",
-       Lk = ".PauseMenuHub .PauseMenuSettings",
-       ik = ".EverythingMenuCloseButton",
-       Ik = ".AccountSettingsViewProfile",
-       Tk = '[data-menu-tab="account"]',
-       vk = ".MenuBarTabsDropdown",
-       Sk = "[data-meta-inventory-row]";
-     let uk = !1;
- 
-     function Dk(kk) {
-       let mk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-       for (const Gk of document.querySelectorAll(kk)) {
-         const kk = Gk.getBoundingClientRect(),
-           Qk = kk.width > 0 && kk.height > 0 && (mk || kk.bottom > 0 && kk.right > 0 && kk.top < window.innerHeight && kk.left < window.innerWidth),
-           hk = "function" !== typeof Gk.checkVisibility || Gk.checkVisibility({
-             opacityProperty: !0,
- ... (3 more removed lines; see GitHub link above)
+       cG = (Object.keys(TG), /^(20[2-9]\d)-(0[1-9]|1[0-2])$/);
+ 
+     function pG(VV) {
+       if ("string" !== typeof VV) return null;
+       const GV = VV.indexOf(":"),
+         FV = VV.slice(0, GV),
+         kV = VV.slice(GV + 1);
+       return GV <= 0 || ! function(VV) {
+         return "string" === typeof VV && Object.prototype.hasOwnProperty.call(TG, VV)
+       }(FV) || ! function(VV) {
+         return "string" === typeof VV && cG.test(VV)
+       }(kV) ? null : {
+         family: FV,
+         month: kV
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L76-L92` → after: `L984-L1237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L984-L1237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/180.js#L984-L1237) · [Before (L76-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/180.js#L76-L92)

```diff
-       } = (0, Jk.F)(), {
-         userContext: Gk
-       } = (0, Mk.b)(), ek = (0, lk.G)(Gk), {
-         pathname: Xk
-       } = (0, ck.n)(), {
-         gameState: Uk
-       } = (0, xk.o)(["gameState"]), gk = pk(), [ak, wk] = (0, Qk.useState)(null), [Ek, Yk] = (0, Qk.useState)(!1), Ok = (0, Qk.useRef)(null), [Kk, bk] = (0, Qk.useState)(uk), tk = null !== (kk = null === ek || void 0 === ek ? void 0 : ek.items[ek.items.length - 1]) && void 0 !==  … [truncated]
-       (0, Qk.useEffect)((() => {
-         if (wk(null), Yk(!1), !Bk) return;
-         let kk = 0;
-         const mk = () => {
-           const mk = function(kk) {
-             if ("blockPass" === kk) {
-               const kk = Dk(ik, !0);
-               return kk && {
-                 element: kk,
- ... (1 more removed lines; see GitHub link above)
+       } = (0, qV.D)(), iV = JG(), lV = null !== (GV = null === FV || void 0 === FV ? void 0 : FV.tags.filter(aG)) && void 0 !== GV ? GV : [];
+       return FV && 0 !== lV.length ? (0, cV.jsxs)("div", {
+         className: "PlayerProfileTags",
+         children: [(0, cV.jsx)("div", {
+           className: "PlayerProfileTagsTitle SmallTextBold",
+           children: kV("homePage:profileTagsTitle")
+         }), (0, cV.jsx)("div", {
+           className: "PlayerProfileTagsList",
+           children: lV.map((VV => {
+             const GV = iV(VV);
+             return (0, cV.jsx)("button", {
+               type: "button",
+               className: tV()("PlayerProfileTag", UG[BG(VV).rarity]),
+               onClick: () => {
+                 var GV;
+                 DG.NotificationProvider.showCustomPopup({
+ ... (238 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L94-L99` → after: `L1239-L1287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR1239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L1239-L1287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/180.js#L1239-L1287) · [Before (L94-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/180.js#L94-L99)

```diff
-             }
-             if ("hub" === kk) {
-               const kk = Dk(Lk, !0);
-               return kk && {
-                 element: kk,
-                 step: "hubSettings"
+             }, VV)
+           })), yV && (0, cV.jsx)(iF, {
+             privacy: yV,
+             setPrivacy: iV
+           })]
+         })]
+       })
+     }
+ 
+     function fF(VV) {
+       let {
+         privacy: GV,
+         setVisibility: FV,
+         feedPrivacy: iV,
+         setFeedPrivacy: lV
+       } = VV;
+ ... (33 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L102` → after: `L1472-L1588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR1472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L1472-L1588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/180.js#L1472-L1588) · [Before (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/180.js#L102)

```diff
-             if ("settings" === kk) {
+           }), [GV, lV, yV]);
+         return {
+           isOwnPath: fV,
+           ownNamePlayer: IV,
+           ownAchievementsPlayer: KV
+         }
+       }(ZV, PV, HV);
+       (0, kV.useEffect)((() => {
+         var VV, GV;
+         if (HV) return;
+         if (!ZV) return void iG({
+           status: "notFound",
+           playerKey: vV
+         });
+         const FV = "urlId" in ZV && (null === (VV = NV.current) || void 0 === VV ? void 0 : VV.urlId) === ZV.urlId && zV.current === PV;
+         if (FV && bV.current) return;
+ ... (101 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L104-L118` → after: `L1590-L1660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR1590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L1590-L1660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/180.js#L1590-L1660) · [Before (L104-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/180.js#L104-L118)

```diff
-               const kk = Dk(Ik, !0);
-               if (kk) return {
-                 element: kk,
-                 step: "viewProfile"
-               };
-               const Gk = null !== (mk = Dk(Tk, !0)) && void 0 !== mk ? mk : Dk(vk, !0);
-               return Gk && {
-                 element: Gk,
-                 step: "accountTab"
-               }
-             }
-             const Gk = Dk(Sk, !0);
-             if (Gk) return {
-               element: Gk,
-               step: "row"
+               const KV = IV.current;
+               IV.current = null;
+               const dV = null !== KV && (null === (kV = GV.current) || void 0 === kV ? void 0 : kV.player.name) === KV.player.name && GV.current.urlId === KV.urlId;
+               (0, IF.unstable_batchedUpdates)((() => {
+                 yV(!1), dV && KV.urlId && FV((GV => "loaded" !== GV.status || GV.profile.urlId !== KV.urlId ? GV : {
+                   ...GV,
+                   profile: {
+                     ...GV.profile,
+                     player: {
+                       ...GV.profile.player,
+                       name: VV
+                     }
+                   }
+                 }))
+               })), dV && (KV.urlId ? iV() : fV((0, lV.h)({
+                 name: VV
+ ... (55 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L120-L123` → after: `L1662-L1663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR1662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L1662-L1663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/180.js#L1662-L1663) · [Before (L120-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/180.js#L120-L123)

```diff
-             const Qk = Dk(Pk);
-             return Qk && {
-               element: Qk,
-               step: "opener"
+             return kV(), () => {
+               FV = !0, clearTimeout(GV)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L125-L157` → after: `L1665-L1682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR1665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L1665-L1682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/180.js#L1665-L1682) · [Before (L125-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/180.js#L125-L157)

```diff
-           }(gk);
-           wk((kk => null !== kk && null !== mk && kk.element === mk.element && kk.step === mk.step ? kk : mk)), kk++, null === mk && kk >= 6 && Yk(!0)
-         };
-         mk();
-         const Gk = setInterval(mk, 500);
-         return () => {
-           clearInterval(Gk)
-         }
-       }), [Bk, gk, Xk]);
-       const Nk = Bk && null !== tk && (null !== ak || null === ak && Ek && null === gk),
-         Wk = null === ak || "row" === ak.step,
-         Vk = Wk ? () => {
-           (0, lk.n)(Gk, !0)
-         } : () => {
-           uk = !0, bk(!0)
-         },
- ... (17 more removed lines; see GitHub link above)
+           }), [VV, lV]), lV
+         }(MG, NV, sV, EG),
+         ZG = (0, kV.useMemo)((() => ZV && !HV ? (0, PG.b)(PV, ZV, eG) : null), [vV, PV, HV, eG]);
+       return (0, cV.jsxs)("div", {
+         className: tV()("PlayerProfile", {
+           PlayerProfilePortrait: qV,
+           PlayerProfileContinued: KG
+         }),
+         children: [LG && (0, cV.jsx)(fV.e, {
+           meta: LG
+         }), (0, cV.jsx)(wV.e, {
+           effect: RG && (0, cV.jsx)(RG, {}),
+           children: MG && !HV && !eG && uV.featureFlags.useSocialFeatures && (0, cV.jsx)("div", {
+             className: "PlayerProfileExclusionActions",
+             children: (0, cV.jsx)(EV.b, {
+               playerName: MG.player.name,
+ ... (2 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L179` → after: `L1745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR1745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L1745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/180.js#L1745) · [Before (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/180.js#L179)

```diff
-   38892: (kk, mk, Gk) => {
+   10290: (VV, GV, FV) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L181-L184` → after: `L1747-L1749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR1747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L1747-L1749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/180.js#L1747-L1749) · [Before (L181-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/180.js#L181-L184)

```diff
-       b: () => Lk,
-       c: () => Rk,
-       e: () => Pk,
-       i: () => ek
+       d: () => LV,
+       g: () => RV,
+       h: () => jV
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L186-L207` → after: `L1751-L1761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR1751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L1751-L1761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/180.js#L1751-L1761) · [Before (L186-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/180.js#L186-L207)

```diff
-     var Qk = Gk(1291),
-       hk = Gk.n(Qk),
-       ck = Gk(68),
-       xk = Gk(87),
-       Hk = Gk(1778),
-       Jk = Gk(1913),
-       dk = Gk(1770),
-       Zk = Gk(1513),
-       jk = Gk(1424),
-       Mk = Gk(38899),
-       nk = Gk(1322);
- 
-     function ek(kk) {
-       const [mk, Gk] = (0, ck.useState)((() => (0, Mk.o)(kk)));
-       return (0, ck.useEffect)((() => (Gk((0, Mk.o)(kk)), (0, Mk.K)((() => {
-         Gk((0, Mk.o)(kk))
- ... (6 more removed lines; see GitHub link above)
+     FV(10176);
+     var kV = FV(76),
+       iV = FV(10263),
+       lV = FV(1565),
+       fV = FV(1863),
+       KV = FV(1996),
+       yV = FV(1979),
+       IV = FV(1897),
+       dV = FV(10242),
+       XV = FV(10237),
+       MV = FV(1444);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L211-L213` → after: `L1765-L1768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR1765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L1765-L1768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/180.js#L1765-L1768) · [Before (L211-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/180.js#L211-L213)

```diff
-         tutorial: mk,
-         step: Gk,
-         enabled: Qk = !0
+         clips: GV,
+         saver: FV,
+         goTo: fV,
+         openFullList: yV
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L215-L222` → after: `L1770-L1795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR1770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L1770-L1795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/180.js#L1770-L1795) · [Before (L215-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/180.js#L215-L222)

```diff
-       const hk = ek(mk);
-       return Qk && hk === Gk
-     }
- 
-     function gk(kk, mk) {
-       const Gk = (0, Mk.p)(kk),
-         Qk = Gk.indexOf(mk);
-       return !Gk.slice(Qk + 1).some((mk => (0, Mk.w)(kk, mk)))
+       const {
+         t: IV
+       } = (0, lV.D)(), [dV, XV] = (0, kV.useState)(!1), LV = jV(GV);
+       if (0 === LV.length) return null;
+       const eV = LV.length > iV.g && !dV;
+       return (0, MV.jsxs)("div", {
+         className: "ProfileMatchList PlayerProfileSavedMatches",
+         children: [(0, MV.jsx)("div", {
+           className: "ProfileMatchListTitle SmallTextBold",
+           children: IV("matchHistory:savedMatches")
+         }), (0, MV.jsx)(RV, {
+           clips: eV ? LV.slice(0, iV.g) : LV,
+           saver: FV,
+           goTo: fV
+         }), eV && (0, MV.jsx)("button", {
+           type: "button",
+ ... (10 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L225-L240` → after: `L1798-L1802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR1798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L1798-L1802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/180.js#L1798-L1802) · [Before (L225-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/180.js#L225-L240)

```diff
-     function lk(kk, mk, Gk, Qk) {
-       let {
-         tutorial: hk,
-         step: ck,
-         waitForClick: xk = !1,
-         onPrevious: Hk
-       } = kk;
-       const Jk = mk && (0, Mk.u)(hk, ck),
-         dk = mk && !gk(hk, ck),
-         jk = xk ? Qk : Gk;
-       let nk = null;
-       Jk ? nk = () => {
-         null === Hk || void 0 === Hk || Hk(), (0, Mk.s)(hk, ck)
-       } : dk && (nk = () => {
-         (0, Mk.m)(hk)
-       }), (0, Zk.w)("popup", null !== jk && void 0 !== jk ? jk : Gk, nk, mk && null !== jk, null, Jk ? void 0 : "controller:menusSkipTutorial")
+     function jV(VV) {
+       const {
+         removed: GV
+       } = (0, dV.n)();
+       return VV.filter((VV => !GV.has(VV.key)))
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L245-L249` → after: `L1807-L1809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR1807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L1807-L1809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/180.js#L1807-L1809) · [Before (L245-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/180.js#L245-L249)

```diff
-         tutorial: mk,
-         step: Gk,
-         text: Qk,
-         waitForClick: hk = !1,
-         onPrevious: ck
+         clips: GV,
+         saver: FV,
+         goTo: iV
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L252-L280` → after: `L1812-L1886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR1812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L1812-L1886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/180.js#L1812-L1886) · [Before (L252-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/180.js#L252-L280)

```diff
-         t: xk
-       } = (0, jk.F)(), Hk = gk(mk, Gk);
-       return (0, nk.jsxs)(nk.Fragment, {
-         children: [(0, nk.jsx)("div", {
-           className: "TutorialStepText",
-           children: Qk
-         }), (0, nk.jsxs)("div", {
-           className: "TutorialStepButtons",
-           children: [(0, Mk.u)(mk, Gk) && (0, nk.jsx)(Jk.f, {
-             className: "TutorialStepButton",
-             onClick: () => {
-               null === ck || void 0 === ck || ck(), (0, Mk.s)(mk, Gk)
-             },
-             children: xk("tutorial:back")
-           }), !hk && (0, nk.jsx)(Jk.d, {
-             className: "TutorialStepButton",
- ... (13 more removed lines; see GitHub link above)
+         t: LV,
+         selectedLanguage: jV
+       } = (0, lV.D)(), [RV, eV] = (0, kV.useState)(new Set), [gV] = (0, kV.useState)(Date.now), YV = (0, lV.p)(jV.code, "homePage:profileTimeAgo");
+       return (0, MV.jsx)("div", {
+         className: "MatchHistoryRows",
+         children: GV.map((VV => {
+           const GV = (0, XV.y)(VV.game);
+           return (0, MV.jsxs)("div", {
+             className: "SavedMatchRow",
+             children: [(0, MV.jsxs)("button", {
+               type: "button",
+               className: "MatchHistoryRow Result-none",
+               onClick: () => {
+                 iV((0, XV.F)(VV.key, VV.game))
+               },
+               ...(0, KV.getAnalyticsClickAttributes)({
+ ... (59 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L283` → after: `L1889-L1931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR1889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L1889-L1931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/180.js#L1889-L1931) · [Before (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/180.js#L283)

```diff
-     const qk = 6;
+   },
+   38950: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => gV
+     });
+     var kV = FV(1414),
+       iV = FV.n(kV),
+       lV = FV(7134),
+       fV = FV(1565),
+       KV = FV(1897),
+       yV = FV(1979),
+       IV = FV(2019),
+       dV = FV(1863),
+       XV = FV(4480),
+       MV = FV(1649),
+       LV = FV(1444);
+ ... (27 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L287-L288` → after: `L1935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR1935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L1935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/180.js#L1935) · [Before (L287-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/180.js#L287-L288)

```diff
-         rect: mk,
-         margin: Gk
+         platform: GV
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L290-L326` → after: `L1937-L1946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR1937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L1937-L1946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/180.js#L1937-L1946) · [Before (L290-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/180.js#L290-L326)

```diff
-       const Qk = Math.max(0, mk.top - Gk),
-         hk = mk.bottom + Gk,
-         ck = Math.max(0, mk.left - Gk),
-         xk = mk.right + Gk;
-       return (0, nk.jsxs)(nk.Fragment, {
-         children: [(0, nk.jsx)("div", {
-           className: "TutorialSpotlightBackdrop",
-           style: {
-             top: 0,
-             left: 0,
-             right: 0,
-             height: Qk
-           }
-         }), (0, nk.jsx)("div", {
-           className: "TutorialSpotlightBackdrop",
-           style: {
- ... (21 more removed lines; see GitHub link above)
+       const FV = "youtube" === GV;
+       return (0, LV.jsxs)("span", {
+         className: iV()("PlayerProfileSocialLinkIcon", {
+           PlayerProfileSocialLinkIconYoutube: FV
+         }),
+         children: [FV && (0, LV.jsx)(XV.c, {
+           variant: "white"
+         }), !FV && (0, LV.jsx)(KV.e, {
+           name: jV[GV].icon,
+           kit: "brands"
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L333-L339` → after: `L1953-L1957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR1953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L1953-L1957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/180.js#L1953-L1957) · [Before (L333-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/180.js#L333-L339)

```diff
-         target: mk,
-         placement: Gk,
-         boxRef: Qk,
-         className: Jk,
-         spotlight: Zk = !0,
-         spotlightMargin: jk = qk,
-         children: Mk
+         platform: GV,
+         link: FV,
+         editable: kV,
+         userContext: iV,
+         onLinksUpdated: XV
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L342-L369` → after: `L1960-L1987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR1960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L1960-L1987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/180.js#L1960-L1987) · [Before (L342-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/180.js#L342-L369)

```diff
-         getArrowProps: ek,
-         getTooltipProps: Xk,
-         setTooltipRef: Uk,
-         setTriggerRef: gk,
-         update: lk
-       } = (0, Hk.e)({
-         placement: Gk,
-         trigger: null,
-         visible: !0,
-         interactive: !0,
-         closeOnOutsideClick: !1,
-         offset: [0, jk]
-       });
-       (0, ck.useLayoutEffect)((() => {
-         gk(mk)
-       }), [mk, gk]);
- ... (12 more removed lines; see GitHub link above)
+         t: eV
+       } = (0, fV.D)(), gV = jV[GV];
+       if (!FV && !kV) return null;
+ 
+       function YV() {
+         var VV;
+         if (!iV || !XV) return;
+         dV.NotificationProvider.showInputPopup({
+           title: "homePage:profileSocialLinkEditTitle",
+           textOpts: {
+             title: {
+               platform: gV.name
+             }
+           },
+           prefixText: lV.n[GV],
+           placeholderText: "playBloxd",
+ ... (12 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L388-L403` → after: `L1990-L2032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR1990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L1990-L2032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/180.js#L1990-L2032) · [Before (L388-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/180.js#L388-L403)

```diff
-       }), [mk, Zk]);
-       const Rk = (0, ck.useCallback)((kk => {
-         Uk(kk), Qk && (Qk.current = kk)
-       }), [Uk, Qk]);
-       return (0, xk.createPortal)((0, nk.jsxs)(nk.Fragment, {
-         children: [pk && (0, nk.jsx)(Ck, {
-           rect: pk,
-           margin: jk
-         }), (0, nk.jsxs)("div", {
-           ref: Rk,
-           ...Xk({
-             className: hk()("tooltip-container SmallTextLight TutorialStep", Jk)
-           }),
-           children: [Mk, (0, nk.jsx)("div", {
-             ...ek({
-               className: "tooltip-arrow"
+       }
+       if (FV) {
+         const VV = `@${FV.handle}`;
+         return (0, LV.jsxs)(MV.e, {
+           as: "a",
+           level: 3,
+           interactive: !0,
+           className: "PlayerProfileSocialLink",
+           style: {
+             "--boxBackground": gV.color
+           },
+           href: FV.profileUrl,
+           target: "_blank",
+           rel: "noopener noreferrer",
+           children: [(0, LV.jsxs)("div", {
+             className: "PlayerProfileSocialLinkMain",
+ ... (27 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L406-L430` → after: `L2035-L2066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR2035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L2035-L2066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/180.js#L2035-L2066) · [Before (L406-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/180.js#L406-L430)

```diff
-         })]
-       }), (0, dk.o)())
-     }
-     const Pk = (0, ck.forwardRef)((function(kk, mk) {
-       let {
-         placement: Gk = "right",
-         children: Qk,
-         ...hk
-       } = kk;
-       const xk = Uk(hk),
-         Hk = (0, ck.useRef)(null),
-         Jk = (0, ck.useRef)(null);
-       lk(hk, xk, Hk, Jk);
-       const [dk, Zk] = (0, ck.useState)(null), jk = Qk.ref, Mk = (0, ck.useCallback)((kk => {
-         Jk.current = kk, Zk(kk), Xk(mk, kk), Xk(jk, kk)
-       }), [mk, jk]);
- ... (9 more removed lines; see GitHub link above)
+         })
+       }
+       return (0, LV.jsxs)(MV.e, {
+         as: "button",
+         level: 3,
+         interactive: !0,
+         type: "button",
+         className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
+         style: {
+           "--boxBackground": gV.color
+         },
+         ...(0, yV.ib)(),
+         onClick: () => {
+           YV()
+         },
+         children: [(0, LV.jsx)(RV, {
+ ... (16 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L434` → after: `L2070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR2070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L2070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/180.js#L2070) · [Before (L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/180.js#L434)

```diff
-     }));
+     }
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L437-L440` → after: `L2073-L2083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR2073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L2073-L2083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/180.js#L2073-L2083) · [Before (L437-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/180.js#L437-L440)

```diff
-       const mk = Uk(kk),
-         Gk = (0, ck.useRef)(null);
-       return lk(kk, mk, Gk, null), mk ? (0, xk.createPortal)((0, nk.jsx)("div", {
-         className: "TutorialCentreBackdrop",
+       let {
+         socialLinks: GV,
+         editable: FV = !1,
+         userContext: kV,
+         onLinksUpdated: iV
+       } = VV;
+       if (!FV && 0 === GV.length) return null;
+       const fV = new Map(GV.map((VV => [VV.platform, VV]))),
+         KV = FV ? lV.l : GV.map((VV => VV.platform));
+       return (0, LV.jsx)("div", {
+         className: "PlayerProfileSocialLinks",
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L442-L446` → after: `L2085-L2092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR2085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L2085-L2092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/180.js#L2085-L2092) · [Before (L442-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/180.js#L442-L446)

```diff
-           ref: Gk,
-           className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
-           children: (0, nk.jsx)(pk, {
-             ...kk
-           })
+           className: "PlayerProfileSocialLinksList",
+           children: KV.map((VV => (0, LV.jsx)(eV, {
+             platform: VV,
+             link: fV.get(VV),
+             editable: FV,
+             userContext: kV,
+             onLinksUpdated: iV
+           }, VV)))
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L448` → after: `L2094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR2094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L2094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/180.js#L2094) · [Before (L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/180.js#L448)

```diff
-       }), (0, dk.o)()) : null
+       })
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L451` → after: `L2097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR2097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L2097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/180.js#L2097) · [Before (L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/180.js#L451)

```diff
-   12776: (kk, mk, Gk) => {
+   10151: (VV, GV, FV) => {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L455-L538` → after: `L2101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR2101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L2101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/180.js#L2101) · [Before (L455-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/180.js#L455-L538)

```diff
-       e: () => hk.n,
-       i: () => hk.p,
-       l: () => hk.t,
-       p: () => hk.w
-     });
-     var Qk = Gk(3167),
-       hk = Gk(1513);
-     const ck = kk => {
-         const mk = [];
-         let Gk = kk;
-         for (; Gk && Gk !== document.body;) {
-           const kk = getComputedStyle(Gk).zIndex;
-           "auto" !== kk && mk.push(Number(kk) || 0), Gk = Gk.parentElement
-         }
-         return mk.reverse()
-       },
- ... (68 more removed lines; see GitHub link above)
+       e: () => IV
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L540-L565` → after: `L2103-L2105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR2103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L2103-L2105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/180.js#L2103-L2105) · [Before (L540-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/180.js#L540-L565)

```diff
-     var Qk = Gk(39);
-     const hk = {
-         codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
-         worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
-       },
-       ck = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
-       xk = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
-       Hk = ck.filter((kk => "docsButton" !== kk)),
-       Jk = xk.filter((kk => "aiHelperButton" !== kk)),
-       dk = "codeEditorTutorials",
-       Zk = {
-         codeBlockIntro: "codeBlockIntroShown",
-         worldCodeIntro: "worldCodeIntroShown"
-       },
-       jk = {
-         welcome: "welcomeComplete",
- ... (10 more removed lines; see GitHub link above)
+     var kV = FV(76),
+       iV = FV(2019),
+       lV = FV(10158);
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L568-L570` → after: `L2108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR2108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L2108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/180.js#L2108) · [Before (L568-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/180.js#L568-L570)

```diff
-       lk.forEach((kk => {
-         kk()
-       }))
+       return FV.e(185).then((() => FV(43859)))
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L573-L585` → after: `L2112-L2113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR2112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L2112-L2113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/180.js#L2112-L2113) · [Before (L573-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/180.js#L573-L585)

```diff
-     function qk() {
-       if (!Mk) {
-         const kk = Qk.j.getItem(dk);
-         Mk = {
-           codeBlockIntroShown: !1,
-           worldCodeIntroShown: !1,
-           welcomeComplete: !1,
-           docsOverviewComplete: !1,
-           aiHelperOverviewComplete: !1,
-           ..."object" === typeof kk && null !== kk ? kk : {}
-         }
-       }
-       return Mk
+     function yV(VV, GV, FV) {
+       return iV.e.setFriendsFeedPrivacy(VV, GV, FV)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L588-L593` → after: `L2116-L2174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR2116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L2116-L2174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/180.js#L2116-L2174) · [Before (L588-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/180.js#L588-L593)

```diff
-     function Ck(kk) {
-       const mk = qk();
-       mk[kk] || (Mk = {
-         ...mk,
-         [kk]: !0
-       }, Qk.j.setItem(dk, Mk))
+     function IV(VV, GV) {
+       var FV;
+       const [IV, dV] = (0, kV.useState)(null), [XV, MV] = (0, kV.useState)(null), LV = (0, kV.useRef)({
+         userContext: VV,
+         target: GV
+       });
+       LV.current = {
+         userContext: VV,
+         target: GV
+       };
+       const jV = (0, kV.useRef)(0),
+         RV = (0, kV.useCallback)(((VV, GV) => {
+           const FV = () => LV.current.userContext === VV && LV.current.target === GV;
+           if (!FV()) return Promise.resolve(!1);
+           const kV = ++jV.current;
+           return MV(null), iV.e.getFriendsFeed(VV, GV === KV ? null : GV).then((iV => {
+ ... (43 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L596-L597` → after: `L2184-L2188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR2184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L2184-L2188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/180.js#L2184-L2188) · [Before (L596-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/180.js#L596-L597)

```diff
-     function Rk(kk) {
-       return "docsOverview" === kk ? ck : "aiHelperOverview" === kk ? xk : nk ? hk[nk] : []
+     function lV(VV, GV, FV) {
+       const kV = {
+         ...VV
+       };
+       return kV[GV] = FV, kV
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L600-L601` → after: `L2191-L2253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR2191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L2191-L2253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/180.js#L2191-L2253) · [Before (L600-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/180.js#L600-L601)

```diff
-     function Pk(kk) {
-       return ("worldCodeButton" !== kk || !qk().worldCodeIntroShown) && !gk.has(kk)
+     function fV(VV, GV, FV, fV, KV) {
+       const [yV, IV] = (0, kV.useState)(null), [dV, XV] = (0, kV.useState)(GV);
+       dV !== GV && (XV(GV), IV(null));
+       const MV = (0, kV.useRef)({}),
+         LV = (0, kV.useRef)(0),
+         jV = (0, kV.useRef)(null),
+         RV = (0, kV.useRef)({}),
+         eV = (0, kV.useRef)(!0);
+       (0, kV.useEffect)((() => (eV.current = !0, () => {
+         eV.current = !1
+       })), []);
+       const gV = (0, kV.useCallback)(((VV, GV, FV) => {
+           IV((kV => {
+             const iV = (null === kV || void 0 === kV ? void 0 : kV.userContext) === VV ? kV.bySection : {};
+             return {
+               userContext: VV,
+ ... (47 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L604-L606` → after: `L2265-L2273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR2265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L2265-L2273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/180.js#L2265-L2273) · [Before (L604-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/180.js#L604-L606)

```diff
-     function Lk(kk) {
-       var mk;
-       return (null === (mk = Uk) || void 0 === mk ? void 0 : mk.name) === kk ? Uk.stepsDone : ek
+     function KV() {
+       const VV = (0, iV.o)();
+       (0, kV.useEffect)((() => {
+         lV.gameBridge.send("leaveGame", {
+           reloadPath: null
+         }), fV.f.close({
+           gameState: "landingPage"
+         })
+       }), [VV.key])
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L609-L615` → after: `L2345-L2352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR2345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L2345-L2352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/180.js#L2345-L2352) · [Before (L609-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/180.js#L609-L615)

```diff
-     function ik(kk, mk) {
-       if (! function(kk) {
-           return Uk ? Uk.name === kk : "welcome" === kk
-         }(kk) || !Pk(mk) || Lk(kk).has(mk)) return !1;
-       if (Uk) return !0;
-       const Gk = Zk[mk];
-       return Gk ? !qk()[Gk] || Xk.has(mk) : !qk()[jk[kk]]
+     function fV() {
+       const VV = lV.sendCount;
+       return {
+         whenSaved: async () => {
+           const GV = await lV.whenSaved();
+           return lV.failedSince(VV) ? "failed" : GV ? "saved" : "unsaved"
+         }
+       }
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L618-L620` → after: `L2355-L2362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR2355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L2355-L2362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/180.js#L2355-L2362) · [Before (L618-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/180.js#L618-L620)

```diff
-     function Ik(kk) {
-       var mk;
-       return null !== (mk = Rk(kk).find((mk => ik(kk, mk)))) && void 0 !== mk ? mk : null
+     function KV(VV, GV) {
+       for (const [FV, kV] of GV) VV.setPlayerCosmetics(FV, kV);
+       if (null === kV.gameBridge.latest("connectedGame").websocketUrl) lV.save(VV, GV);
+       else
+         for (const [FV, iV] of GV) kV.gameBridge.send("updateMyCosmetic", {
+           Ii: FV,
+           di: iV
+         })
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L624-L625` → after: `L2385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR2385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L2385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/180.js#L2385) · [Before (L624-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/180.js#L624-L625)

```diff
-       var mk;
-       Ck(jk[kk]), (null === (mk = Uk) || void 0 === mk ? void 0 : mk.name) === kk && (Uk = null)
+       return yV[VV]
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L629-L645` → after: `L2389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR2389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L2389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/180.js#L2389) · [Before (L629-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/180.js#L629-L645)

```diff
-       const mk = (Uk ? [Uk.name] : ["welcome", "docsOverview"]).find((mk => Ik(mk) === kk));
-       if (!mk) return;
-       Lk(mk).add(kk);
-       const Gk = Zk[kk];
-       Gk && (Ck(Gk), Uk || Xk.add(kk)), null === Ik(mk) && Tk(mk), pk()
-     }
- 
-     function Sk(kk, mk) {
-       const Gk = Rk(kk),
-         Qk = Lk(kk);
-       for (let hk = Gk.indexOf(mk) - 1; hk >= 0; hk--)
-         if (Qk.has(Gk[hk]) && Pk(Gk[hk])) return Gk[hk];
-       return null
-     }
- 
-     function uk(kk, mk) {
- ... (1 more removed lines; see GitHub link above)
+       return (0, KV.e)(VV) ? "outdated" : VV instanceof kV.e ? 429 === VV.httpCode ? "busy" : "server" : "offline"
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L648-L650` → after: `L2392-L2398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR2392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L2392-L2398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/180.js#L2392-L2398) · [Before (L648-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/180.js#L648-L650)

```diff
-     function Dk(kk, mk) {
-       const Gk = Sk(kk, mk);
-       Gk && (Lk(kk).delete(Gk), pk())
+     function XV(VV, GV, FV) {
+       return (0, fV.postJsonWithMetricsCookiesAndJsonResponse)(`${lV.clientSideServerUrls.indexUrl}${GV}`, FV, {
+         retries: 3
+       }, VV.getMetricsCookies()).catch((VV => (console.error("Bad response from the server when trying to change name:", GV, VV), {
+         outcome: "failed",
+         failure: dV(VV)
+       })))
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L654-L657` → after: `L2402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR2402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L2402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/180.js#L2402) · [Before (L654-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/180.js#L654-L657)

```diff
-       Tk(kk), "welcome" === kk && Rk("welcome").forEach((kk => {
-         const mk = Zk[kk];
-         mk && Ck(mk)
-       })), pk()
+       return "outcome" in VV && "failed" === VV.outcome
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L661-L664` → after: `L2406-L2409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR2406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L2406-L2409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/180.js#L2406-L2409) · [Before (L661-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/180.js#L661-L664)

```diff
-       Uk = {
-         name: kk,
-         stepsDone: new Set
-       }, pk()
+       return console.error("Error when trying to get with new name from DB", VV), {
+         outcome: "refused",
+         message: VV
+       }
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L666-L668` → after: `L2411-L2416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR2411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L2411-L2416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/180.js#L2411-L2416) · [Before (L666-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/180.js#L666-L668)

```diff
- 
-     function Ek() {
-       (Uk || 0 !== ek.size || 0 !== Xk.size) && (Uk = null, ek.clear(), Xk.clear(), pk())
+     async function jV(VV) {
+       const GV = await XV(VV, "/index/name/random", {});
+       return MV(GV) ? GV : "err" in GV ? LV(GV.err) : (VV.setPlayerName(GV.name), {
+         outcome: "changed",
+         name: GV.name
+       })
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L670-L673` → after: `L2418-L2427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR2418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L2418-L2427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/180.js#L2418-L2427) · [Before (L670-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/180.js#L670-L673)

```diff
- 
-     function Yk(kk, mk) {
-       const Gk = mk ? kk : nk === kk ? null : nk;
-       Gk !== nk && (nk = Gk, pk())
+     async function RV(VV, GV) {
+       const FV = await XV(VV, "/index/name/update", {
+         name: GV
+       });
+       return MV(FV) ? FV : "err" in FV ? LV(FV.err) : FV.nameExists ? {
+         outcome: "taken"
+       } : (VV.setPlayerName(GV), {
+         outcome: "changed",
+         name: GV
+       })
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L677` → after: `L2431-L2434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR2431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L2431-L2434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/180.js#L2431-L2434) · [Before (L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/180.js#L677)

```diff
-       gk.has(kk) === mk && (mk ? gk.delete(kk) : gk.add(kk), pk())
+       let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
+       const kV = 1 === GV ? 1 : 10 ** (GV - 1),
+         lV = String(kV + Math.floor(FV() * (10 ** GV - kV)));
+       return `${VV.slice(0,iV.k-GV)}${lV}`
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L679-L682` → after: `L2436-L2446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR2436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L2436-L2446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/180.js#L2436-L2446) · [Before (L679-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/180.js#L679-L682)

```diff
- 
-     function Kk(kk) {
-       return lk.add(kk), () => {
-         lk.delete(kk)
+     const gV = [1, 2, 3, 4];
+     async function YV(VV, GV) {
+       const FV = await RV(VV, GV);
+       if ("taken" !== FV.outcome) return FV;
+       for (const kV of gV) {
+         const FV = eV(GV, kV),
+           iV = await RV(VV, FV);
+         if ("taken" !== iV.outcome) return iV
+       }
+       return {
+         outcome: "taken"
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L686` → after: `L2450-L2460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR2450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L2450-L2460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/180.js#L2450-L2460) · [Before (L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/180.js#L686)

```diff
-   9968: () => {}
+   10145: (VV, GV, FV) => {
+     FV.d(GV, {
+       e: () => kV,
+       i: () => iV,
+       m: () => lV
+     });
+     const kV = 50,
+       iV = ["gameAndTime", "gameOnly", "hidden"],
+       lV = ["shown", "hidden"]
+   },
+   10029: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/181.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/181.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8)

#### 1. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L4-L34` → after: `L4-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L4-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/181.js#L4-L67) · [Before (L4-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/181.js#L4-L34)

```diff
-   10041: (kk, mk, Gk) => {
-     function Qk(kk, mk) {
-       return kk.active.reduce(((kk, mk) => kk + mk.cores), mk)
-     }
- 
-     function hk(kk, mk, Gk) {
-       const hk = mk - kk.freeCores;
-       if (hk <= 0) return null;
-       const ck = Qk(kk, mk);
-       if (kk.ownedCores < mk) return {
-         shortBy: hk,
-         kind: "ownTooFew",
-         owned: kk.ownedCores,
-         delegated: ck - mk,
-         upgradeTo: ck
-       };
- ... (15 more removed lines; see GitHub link above)
+   39018: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       MetaInventoryTutorial: () => CV
+     });
+     FV(10029);
+     var kV = FV(76),
+       iV = FV(89),
+       lV = FV(2054),
+       fV = FV(21),
+       KV = FV(12823),
+       yV = FV(1565),
+       IV = FV(1979),
+       dV = FV(1878),
+       XV = FV(39026),
+       MV = FV(1472),
+       LV = FV(6681),
+ ... (48 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L36-L61` → after: `L69-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L69-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/181.js#L69-L179) · [Before (L36-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/181.js#L36-L61)

```diff
-       Jk.sort(((kk, mk) => mk.cores - kk.cores));
-       const jk = [];
-       let Mk = 0,
-         nk = 0;
-       for (const [Qk, Uk] of Jk.entries()) {
-         if (Mk >= xk) break;
-         jk.push(Uk), Mk += Uk.cores, nk = Qk
-       }
-       const ek = jk[jk.length - 1],
-         Xk = Jk.findLast(((kk, mk) => mk > nk && Mk - ek.cores + kk.cores >= xk));
-       return void 0 !== Xk && (jk[jk.length - 1] = Xk), {
-         shortBy: hk,
-         kind: "locked",
-         until: Zk,
-         toEnd: jk,
-         upgradeTo: ck
- ... (10 more removed lines; see GitHub link above)
+       return null
+     }
+ 
+     function CV() {
+       var VV;
+       const {
+         t: GV
+       } = (0, yV.D)(), {
+         userContext: FV
+       } = (0, MV.e)(), jV = (0, YV.E)(FV), {
+         pathname: RV
+       } = (0, lV.o)(), {
+         gameState: eV
+       } = (0, fV.l)(["gameState"]), gV = wV(), [CV, UV] = (0, kV.useState)(null), [JV, EV] = (0, kV.useState)(!1), uV = (0, kV.useRef)(null), [rV, ZV] = (0, kV.useState)(mV), WV = null !== (VV = null === jV || void 0 === jV ? void 0 : jV.items[jV.items.length - 1]) && void 0 !==  … [truncated]
+       (0, kV.useEffect)((() => {
+         if (UV(null), EV(!1), !vV) return;
+ ... (95 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L64-L65` → after: `L182-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L182-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/181.js#L182-L183) · [Before (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/181.js#L64-L65)

```diff
-       g: () => xk,
-       j: () => Qk,
+       h: () => tV,
+       i: () => qV,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L73-L94` → after: `L186-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L186-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/181.js#L186-L207) · [Before (L73-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/181.js#L73-L94)

```diff
-     var Qk = Gk(68),
-       hk = Gk(10009),
-       ck = Gk(10014),
-       xk = Gk(10021),
-       Hk = Gk(10023),
-       Jk = Gk(7534),
-       dk = Gk(1424),
-       Zk = Gk(1807),
-       jk = Gk(1922),
-       Mk = Gk(10025),
-       nk = Gk(1913),
-       ek = Gk(9976),
-       Xk = Gk(1355),
-       Uk = Gk(4819),
-       gk = Gk(10033),
-       lk = Gk(10041),
- ... (6 more removed lines; see GitHub link above)
+     var kV = FV(1414),
+       iV = FV.n(kV),
+       lV = FV(76),
+       fV = FV(89),
+       KV = FV(1880),
+       yV = FV(1979),
+       IV = FV(1878),
+       dV = FV(1664),
+       XV = FV(1565),
+       MV = FV(39031),
+       LV = FV(1444);
+ 
+     function jV(VV) {
+       const [GV, FV] = (0, lV.useState)((() => (0, MV.r)(VV)));
+       return (0, lV.useEffect)((() => (FV((0, MV.r)(VV)), (0, MV.Q)((() => {
+         FV((0, MV.r)(VV))
+ ... (6 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L98-L100` → after: `L211-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L211-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/181.js#L211-L249) · [Before (L98-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/181.js#L98-L100)

```diff
-         noneSold: mk,
-         startOnCores: Gk,
-         loadingLevels: Qk
+         tutorial: GV,
+         step: FV,
+         enabled: kV = !0
+       } = VV;
+       const iV = jV(GV);
+       return kV && iV === FV
+     }
+ 
+     function gV(VV, GV) {
+       const FV = (0, MV.u)(VV),
+         kV = FV.indexOf(GV);
+       return !FV.slice(kV + 1).some((GV => (0, MV.D)(VV, GV)))
+     }
+ 
+     function YV(VV, GV, FV, kV) {
+       let {
+ ... (23 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L104-L119` → after: `L253-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L253-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/181.js#L253-L254) · [Before (L104-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/181.js#L104-L119)

```diff
-       } = (0, dk.F)(), {
-         plans: ck,
-         loadFailed: Hk,
-         retry: Jk,
-         purchaseUnderWay: Zk,
-         subscribeHeld: Mk,
-         notice: nk,
-         subscribePlan: ek
-       } = (0, xk.d)(Rk.d);
-       return Hk ? (0, Lk.jsx)(Pk.f, {
-         retry: Jk
-       }) : 0 === (null === ck || void 0 === ck ? void 0 : ck.length) ? mk : null === ck && 0 === Qk.length ? null === mk ? null : (0, Lk.jsx)("div", {
-         className: "MemberCoresPageMessage",
-         children: (0, Lk.jsx)(jk.b, {})
-       }) : (0, Lk.jsxs)("section", {
-         className: "MemberCoresSection",
+       } = (0, XV.D)(), KV = gV(GV, FV);
+       return (0, LV.jsxs)(LV.Fragment, {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L121-L138` → after: `L256-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L256-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/181.js#L256-L325) · [Before (L121-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/181.js#L121-L138)

```diff
-           className: "MemberCoresNote",
-           children: hk("memberCores:getNote")
-         }), (0, Lk.jsx)(Pk.d, {
-           plans: ck,
-           loadingLevels: Qk,
-           actionLabel: kk => hk("payments:subscribe", {
-             price: kk
-           }),
-           busy: Zk,
-           paymentPending: Mk,
-           notice: nk,
-           analyticsClick: {
-             id: "store.buy",
-             value: "memberCores"
-           },
-           startOnCores: Gk,
- ... (2 more removed lines; see GitHub link above)
+           className: "TutorialStepText",
+           children: kV
+         }), (0, LV.jsxs)("div", {
+           className: "TutorialStepButtons",
+           children: [(0, MV.z)(GV, FV) && (0, LV.jsx)(yV.e, {
+             className: "TutorialStepButton",
+             onClick: () => {
+               null === lV || void 0 === lV || lV(), (0, MV.w)(GV, FV)
+             },
+             children: fV("tutorial:back")
+           }), !iV && (0, LV.jsx)(yV.d, {
+             className: "TutorialStepButton",
+             onClick: () => {
+               (0, MV.i)(FV)
+             },
+             padDefaultFocus: !0,
+ ... (54 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L153-L156` → after: `L333-L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L333-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/181.js#L333-L339) · [Before (L153-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/181.js#L153-L156)

```diff
-         management: mk,
-         renewalMoves: Gk,
-         ownedCores: hk,
-         delegations: Hk
+         target: GV,
+         placement: FV,
+         boxRef: kV,
+         className: yV,
+         spotlight: dV = !0,
+         spotlightMargin: XV = oV,
+         children: MV
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L159-L195` → after: `L342-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L342-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/181.js#L342-L404) · [Before (L159-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/181.js#L159-L195)

```diff
-         t: Jk,
-         selectedLanguage: Zk
-       } = (0, dk.F)(), [jk, Mk] = (0, Qk.useState)(!1), {
-         plans: nk,
-         loadFailed: ek,
-         retry: Xk
-       } = (0, xk.d)(Rk.d), {
-         subscription: Uk,
-         levels: gk,
-         movingTo: lk
-       } = Gk, {
-         busy: pk,
-         change: qk
-       } = mk, Ck = kk => (0, Dk.c)(Zk.code, kk, Uk.info.currentPeriodEnd), ik = null === nk ? null : (0, ck.g)(nk, gk), wk = gk.every((kk => kk < hk)), Ek = Uk.actions.planChangedToday;
-       return (0, Lk.jsxs)("section", {
-         className: "MemberCoresSection",
- ... (21 more removed lines; see GitHub link above)
+         getArrowProps: jV,
+         getTooltipProps: RV,
+         setTooltipRef: eV,
+         setTriggerRef: gV,
+         update: YV
+       } = (0, KV.c)({
+         placement: FV,
+         trigger: null,
+         visible: !0,
+         interactive: !0,
+         closeOnOutsideClick: !1,
+         offset: [0, XV]
+       });
+       (0, lV.useLayoutEffect)((() => {
+         gV(GV)
+       }), [GV, gV]);
+ ... (47 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L197-L204` → after: `L406-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L406-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/181.js#L406-L430) · [Before (L197-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/181.js#L197-L204)

```diff
-         }), !jk && gk.length > 0 && 0 !== (null === ik || void 0 === ik ? void 0 : ik.length) && (0, Lk.jsx)(uk.b, {
-           className: "MemberCoresRenewalLink",
-           disabled: pk || Ek,
-           onClick: () => {
-             Mk(!0)
-           },
-           children: wk ? Jk("memberCores:moveDown") : Jk("memberCores:changeAtRenewal", {
-             date: Ck("memberCores:changeAtRenewal")
+         })]
+       }), (0, IV.n)())
+     }
+     const qV = (0, lV.forwardRef)((function(VV, GV) {
+       let {
+         placement: FV = "right",
+         children: kV,
+         ...iV
+       } = VV;
+       const fV = eV(iV),
+         KV = (0, lV.useRef)(null),
+         yV = (0, lV.useRef)(null);
+       YV(iV, fV, KV, yV);
+       const [IV, dV] = (0, lV.useState)(null), XV = kV.ref, MV = (0, lV.useCallback)((VV => {
+         yV.current = VV, dV(VV), RV(GV, VV), RV(XV, VV)
+       }), [GV, XV]);
+ ... (9 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L270-L272` → after: `L434-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L434-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/181.js#L434-L602) · [Before (L270-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/181.js#L270-L272)

```diff
-     }
-     var Ek = Gk(10077),
-       Yk = Gk(5684);
+     }));
+ 
+     function AV(VV) {
+       const GV = eV(VV),
+         FV = (0, lV.useRef)(null);
+       return YV(VV, GV, FV, null), GV ? (0, fV.createPortal)((0, LV.jsx)("div", {
+         className: "TutorialCentreBackdrop",
+         children: (0, LV.jsx)("div", {
+           ref: FV,
+           className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
+           children: (0, LV.jsx)(wV, {
+             ...VV
+           })
+         })
+       }), (0, IV.n)()) : null
+     }
+ ... (153 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L276-L297` → after: `L606-L664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L606-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/181.js#L606-L664) · [Before (L276-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/181.js#L276-L297)

```diff
-       let {
-         whereToLook: Gk
-       } = kk;
-       const {
-         t: Qk
-       } = (0, dk.F)(), hk = null !== (mk = (0, pk.e)()) && void 0 !== mk ? mk : [];
-       return 0 !== hk.length || Gk ? (0, Lk.jsxs)("section", {
-         className: "MemberCoresSection",
-         children: [0 === hk.length && (0, Lk.jsx)("div", {
-           className: "MemberCoresNote",
-           children: Qk("memberCores:emptyNote")
-         }), hk.length > 0 && (0, Lk.jsxs)(Lk.Fragment, {
-           children: [(0, Lk.jsx)("h2", {
-             className: "MemberCoresSectionTitle",
-             children: Qk("memberCores:storePitch")
-           }), (0, Lk.jsx)(gk.e, {
- ... (6 more removed lines; see GitHub link above)
+       return (null === (GV = eV) || void 0 === GV ? void 0 : GV.name) === VV ? eV.stepsDone : jV
+     }
+ 
+     function TV(VV, GV) {
+       if (! function(VV) {
+           return eV ? eV.name === VV : "welcome" === VV
+         }(VV) || !qV(GV) || AV(VV).has(GV)) return !1;
+       if (eV) return !0;
+       const FV = dV[GV];
+       return FV ? !oV()[FV] || RV.has(GV) : !oV()[XV[VV]]
+     }
+ 
+     function cV(VV) {
+       var GV;
+       return null !== (GV = tV(VV).find((GV => TV(VV, GV)))) && void 0 !== GV ? GV : null
+     }
+ ... (43 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L301-L429` → after: `L668-L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L668-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/181.js#L668-L683) · [Before (L301-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/181.js#L301-L429)

```diff
-       var kk, mk, Gk, gk, Rk;
-       const {
-         t: Pk
-       } = (0, dk.F)(), {
-         isUserContextUpdating: Ik
-       } = (0, Xk.b)(), {
-         data: Tk,
-         failed: vk
-       } = (0, hk.j)(), Sk = (0, Hk.e)(ck.o, !0), uk = (0, xk.h)(Sk), Dk = (0, xk.e)(Sk), ak = (0, Yk.f)(), Kk = (0, ek.e)(null !== (kk = null === ak || void 0 === ak ? void 0 : ak.gamePath) && void 0 !== kk ? kk : null), [bk, tk] = (0, Qk.useState)(!1), Bk = null !== (mk = null = … [truncated]
-         className: "MemberCoresPageMessage",
-         children: (0, Lk.jsx)("div", {
-           className: "MemberCoresPageMessageText",
-           children: Pk("memberCores:noCores")
-         })
-       });
-       return (0, Lk.jsxs)("div", {
- ... (113 more removed lines; see GitHub link above)
+       (eV || 0 !== jV.size || 0 !== RV.size) && (eV = null, jV.clear(), RV.clear(), wV())
+     }
+ 
+     function EV(VV, GV) {
+       const FV = GV ? VV : LV === VV ? null : LV;
+       FV !== LV && (LV = FV, wV())
+     }
+ 
+     function uV(VV, GV) {
+       gV.has(VV) === GV && (GV ? gV.delete(VV) : gV.add(VV), wV())
+     }
+ 
+     function rV(VV) {
+       return YV.add(VV), () => {
+         YV.delete(VV)
+       }
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L432-L500` → after: `L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/181.js#L686) · [Before (L432-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/181.js#L432-L500)

```diff
-   10072: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       b: () => hk
-     });
-     var Qk = Gk(1424);
- 
-     function hk(kk, mk, Gk) {
-       const hk = (0, Qk.o)(kk, mk),
-         ck = Gk.map((kk => {
-           let {
-             membershipName: mk,
-             game: Gk
-           } = kk;
-           return null === Gk ? mk : (0, Qk.y)(hk, "memberCores:membershipInGame", {
-             membership: mk,
-             game: Gk.name
- ... (53 more removed lines; see GitHub link above)
+   10029: () => {}
```
